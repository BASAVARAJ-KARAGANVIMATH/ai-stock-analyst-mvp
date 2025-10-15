import numpy as np
import pandas as pd
from sklearn.ensemble import RandomForestRegressor, GradientBoostingRegressor
from sklearn.linear_model import LinearRegression
from sklearn.preprocessing import StandardScaler
from sklearn.metrics import mean_squared_error, r2_score
import joblib
import os
from typing import Dict, List, Tuple, Optional
import warnings
warnings.filterwarnings('ignore')

class StockPredictor:
    def __init__(self):
        self.models = {}
        self.scalers = {}
        self.feature_columns = ['open', 'high', 'low', 'close', 'volume']
        
    def create_features(self, df: pd.DataFrame) -> pd.DataFrame:
        """Create technical indicators and features for ML model"""
        df = df.copy()
        
        # Price-based features
        df['price_change'] = df['close'].pct_change()
        df['high_low_ratio'] = df['high'] / df['low']
        df['close_open_ratio'] = df['close'] / df['open']
        
        # Moving averages
        df['sma_5'] = df['close'].rolling(window=5).mean()
        df['sma_10'] = df['close'].rolling(window=10).mean()
        df['sma_20'] = df['close'].rolling(window=20).mean()
        df['sma_50'] = df['close'].rolling(window=50).mean()
        
        # Exponential moving averages
        df['ema_12'] = df['close'].ewm(span=12).mean()
        df['ema_26'] = df['close'].ewm(span=26).mean()
        
        # MACD
        df['macd'] = df['ema_12'] - df['ema_26']
        df['macd_signal'] = df['macd'].ewm(span=9).mean()
        df['macd_histogram'] = df['macd'] - df['macd_signal']
        
        # RSI
        delta = df['close'].diff()
        gain = (delta.where(delta > 0, 0)).rolling(window=14).mean()
        loss = (-delta.where(delta < 0, 0)).rolling(window=14).mean()
        rs = gain / loss
        df['rsi'] = 100 - (100 / (1 + rs))
        
        # Bollinger Bands
        df['bb_middle'] = df['close'].rolling(window=20).mean()
        bb_std = df['close'].rolling(window=20).std()
        df['bb_upper'] = df['bb_middle'] + (bb_std * 2)
        df['bb_lower'] = df['bb_middle'] - (bb_std * 2)
        df['bb_width'] = (df['bb_upper'] - df['bb_lower']) / df['bb_middle']
        df['bb_position'] = (df['close'] - df['bb_lower']) / (df['bb_upper'] - df['bb_lower'])
        
        # Volume indicators
        df['volume_sma'] = df['volume'].rolling(window=20).mean()
        df['volume_ratio'] = df['volume'] / df['volume_sma']
        
        # Volatility
        df['volatility'] = df['close'].rolling(window=20).std()
        
        # Price momentum
        df['momentum_5'] = df['close'] / df['close'].shift(5) - 1
        df['momentum_10'] = df['close'] / df['close'].shift(10) - 1
        
        return df
    
    def prepare_training_data(self, df: pd.DataFrame, target_days: int = 1) -> Tuple[np.ndarray, np.ndarray]:
        """Prepare training data for ML models"""
        df_features = self.create_features(df)
        
        # Create target variable (future price)
        df_features['target'] = df_features['close'].shift(-target_days)
        
        # Select feature columns
        feature_cols = [col for col in df_features.columns if col not in ['target', 'date']]
        
        # Remove rows with NaN values
        df_clean = df_features[feature_cols + ['target']].dropna()
        
        if len(df_clean) < 50:  # Need minimum data points
            return None, None
            
        X = df_clean[feature_cols].values
        y = df_clean['target'].values
        
        return X, y
    
    def train_models(self, df: pd.DataFrame) -> Dict[str, float]:
        """Train multiple ML models and return their scores"""
        X, y = self.prepare_training_data(df)
        
        if X is None or len(X) < 50:
            return {"error": "Insufficient data for training"}
        
        # Split data
        split_idx = int(len(X) * 0.8)
        X_train, X_test = X[:split_idx], X[split_idx:]
        y_train, y_test = y[:split_idx], y[split_idx:]
        
        # Scale features
        scaler = StandardScaler()
        X_train_scaled = scaler.fit_transform(X_train)
        X_test_scaled = scaler.transform(X_test)
        
        # Define models
        models = {
            'random_forest': RandomForestRegressor(n_estimators=100, random_state=42),
            'gradient_boosting': GradientBoostingRegressor(n_estimators=100, random_state=42),
            'linear_regression': LinearRegression()
        }
        
        scores = {}
        
        for name, model in models.items():
            try:
                # Train model
                if name == 'linear_regression':
                    model.fit(X_train_scaled, y_train)
                    y_pred = model.predict(X_test_scaled)
                else:
                    model.fit(X_train, y_train)
                    y_pred = model.predict(X_test)
                
                # Calculate metrics
                mse = mean_squared_error(y_test, y_pred)
                r2 = r2_score(y_test, y_pred)
                
                scores[name] = {
                    'mse': mse,
                    'r2': r2,
                    'rmse': np.sqrt(mse)
                }
                
                # Store the best model
                if name not in self.models or scores[name]['r2'] > scores.get('best_r2', -1):
                    self.models[name] = model
                    self.scalers[name] = scaler
                    scores['best_model'] = name
                    scores['best_r2'] = scores[name]['r2']
                    
            except Exception as e:
                scores[name] = {"error": str(e)}
        
        return scores
    
    def predict_price(self, df: pd.DataFrame, days_ahead: int = 1) -> Dict:
        """Predict future stock price using trained models"""
        if not self.models:
            return {"error": "No trained models available"}
        
        X, _ = self.prepare_training_data(df)
        if X is None:
            return {"error": "Insufficient data for prediction"}
        
        predictions = {}
        
        for name, model in self.models.items():
            try:
                if name == 'linear_regression':
                    X_scaled = self.scalers[name].transform(X)
                    pred = model.predict(X_scaled[-1:])[0]
                else:
                    pred = model.predict(X[-1:])[0]
                
                predictions[name] = float(pred)
            except Exception as e:
                predictions[name] = {"error": str(e)}
        
        # Ensemble prediction (average of all models)
        valid_predictions = [p for p in predictions.values() if isinstance(p, (int, float))]
        if valid_predictions:
            predictions['ensemble'] = float(np.mean(valid_predictions))
        
        return predictions
    
    def get_feature_importance(self, model_name: str = 'random_forest') -> Dict:
        """Get feature importance from the best model"""
        if model_name not in self.models:
            return {"error": "Model not found"}
        
        model = self.models[model_name]
        if hasattr(model, 'feature_importances_'):
            # Get feature names (this is a simplified version)
            feature_names = [f'feature_{i}' for i in range(len(model.feature_importances_))]
            importance_dict = dict(zip(feature_names, model.feature_importances_))
            return importance_dict
        else:
            return {"error": "Model does not support feature importance"}

def create_lstm_model(input_shape: Tuple[int, int]) -> 'tensorflow.keras.Model':
    """Create LSTM model for time series prediction"""
    try:
        import tensorflow as tf
        from tensorflow.keras.models import Sequential
        from tensorflow.keras.layers import LSTM, Dense, Dropout
        
        model = Sequential([
            LSTM(50, return_sequences=True, input_shape=input_shape),
            Dropout(0.2),
            LSTM(50, return_sequences=False),
            Dropout(0.2),
            Dense(25),
            Dense(1)
        ])
        
        model.compile(optimizer='adam', loss='mean_squared_error')
        return model
    except ImportError:
        return None

class LSTMPredictor:
    def __init__(self, sequence_length: int = 60):
        self.sequence_length = sequence_length
        self.model = None
        self.scaler = StandardScaler()
        
    def prepare_sequences(self, data: np.ndarray) -> Tuple[np.ndarray, np.ndarray]:
        """Prepare sequences for LSTM training"""
        X, y = [], []
        for i in range(self.sequence_length, len(data)):
            X.append(data[i-self.sequence_length:i])
            y.append(data[i])
        return np.array(X), np.array(y)
    
    def train(self, df: pd.DataFrame) -> Dict:
        """Train LSTM model"""
        try:
            import tensorflow as tf
            
            # Prepare data
            prices = df['close'].values.reshape(-1, 1)
            prices_scaled = self.scaler.fit_transform(prices)
            
            X, y = self.prepare_sequences(prices_scaled)
            
            if len(X) < 50:
                return {"error": "Insufficient data for LSTM training"}
            
            # Split data
            split_idx = int(len(X) * 0.8)
            X_train, X_test = X[:split_idx], X[split_idx:]
            y_train, y_test = y[:split_idx], y[split_idx:]
            
            # Create and train model
            self.model = create_lstm_model((X.shape[1], X.shape[2]))
            
            if self.model is None:
                return {"error": "TensorFlow not available"}
            
            # Train model
            history = self.model.fit(
                X_train, y_train,
                batch_size=32,
                epochs=50,
                validation_data=(X_test, y_test),
                verbose=0
            )
            
            # Evaluate
            train_loss = self.model.evaluate(X_train, y_train, verbose=0)
            test_loss = self.model.evaluate(X_test, y_test, verbose=0)
            
            return {
                "train_loss": float(train_loss),
                "test_loss": float(test_loss),
                "epochs": len(history.history['loss'])
            }
            
        except Exception as e:
            return {"error": str(e)}
    
    def predict(self, df: pd.DataFrame) -> Dict:
        """Make prediction using trained LSTM model"""
        if self.model is None:
            return {"error": "Model not trained"}
        
        try:
            prices = df['close'].values.reshape(-1, 1)
            prices_scaled = self.scaler.transform(prices)
            
            # Get last sequence
            last_sequence = prices_scaled[-self.sequence_length:].reshape(1, self.sequence_length, 1)
            
            # Predict
            prediction_scaled = self.model.predict(last_sequence, verbose=0)
            prediction = self.scaler.inverse_transform(prediction_scaled)[0][0]
            
            return {"lstm_prediction": float(prediction)}
            
        except Exception as e:
            return {"error": str(e)}
