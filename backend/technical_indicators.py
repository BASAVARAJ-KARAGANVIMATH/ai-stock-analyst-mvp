import pandas as pd
import numpy as np
from typing import Dict, List, Optional
import ta
from ta.utils import dropna

class TechnicalIndicators:
    def __init__(self):
        self.indicators = {}
    
    def calculate_all_indicators(self, df: pd.DataFrame) -> Dict:
        """Calculate all technical indicators for the given DataFrame"""
        if df.empty or len(df) < 20:
            return {"error": "Insufficient data for technical analysis"}
        
        try:
            # Ensure we have the required columns
            required_cols = ['open', 'high', 'low', 'close', 'volume']
            if not all(col in df.columns for col in required_cols):
                return {"error": "Missing required price data columns"}
            
            # Calculate all indicators
            indicators = {}
            
            # Trend Indicators
            indicators.update(self._calculate_trend_indicators(df))
            
            # Momentum Indicators
            indicators.update(self._calculate_momentum_indicators(df))
            
            # Volatility Indicators
            indicators.update(self._calculate_volatility_indicators(df))
            
            # Volume Indicators
            indicators.update(self._calculate_volume_indicators(df))
            
            # Support and Resistance
            indicators.update(self._calculate_support_resistance(df))
            
            # Pattern Recognition
            indicators.update(self._detect_patterns(df))
            
            return indicators
            
        except Exception as e:
            return {"error": f"Technical analysis failed: {str(e)}"}
    
    def _calculate_trend_indicators(self, df: pd.DataFrame) -> Dict:
        """Calculate trend-following indicators"""
        indicators = {}
        
        # Simple Moving Averages
        indicators['sma_5'] = ta.trend.sma_indicator(df['close'], window=5).iloc[-1] if len(df) >= 5 else None
        indicators['sma_10'] = ta.trend.sma_indicator(df['close'], window=10).iloc[-1] if len(df) >= 10 else None
        indicators['sma_20'] = ta.trend.sma_indicator(df['close'], window=20).iloc[-1] if len(df) >= 20 else None
        indicators['sma_50'] = ta.trend.sma_indicator(df['close'], window=50).iloc[-1] if len(df) >= 50 else None
        indicators['sma_200'] = ta.trend.sma_indicator(df['close'], window=200).iloc[-1] if len(df) >= 200 else None
        
        # Exponential Moving Averages
        indicators['ema_12'] = ta.trend.ema_indicator(df['close'], window=12).iloc[-1] if len(df) >= 12 else None
        indicators['ema_26'] = ta.trend.ema_indicator(df['close'], window=26).iloc[-1] if len(df) >= 26 else None
        indicators['ema_50'] = ta.trend.ema_indicator(df['close'], window=50).iloc[-1] if len(df) >= 50 else None
        
        # MACD
        macd_line = ta.trend.macd(df['close'])
        macd_signal = ta.trend.macd_signal(df['close'])
        macd_histogram = ta.trend.macd_diff(df['close'])
        
        indicators['macd'] = macd_line.iloc[-1] if not macd_line.empty else None
        indicators['macd_signal'] = macd_signal.iloc[-1] if not macd_signal.empty else None
        indicators['macd_histogram'] = macd_histogram.iloc[-1] if not macd_histogram.empty else None
        
        # ADX (Average Directional Index)
        indicators['adx'] = ta.trend.adx(df['high'], df['low'], df['close']).iloc[-1] if len(df) >= 14 else None
        indicators['adx_pos'] = ta.trend.adx_pos(df['high'], df['low'], df['close']).iloc[-1] if len(df) >= 14 else None
        indicators['adx_neg'] = ta.trend.adx_neg(df['high'], df['low'], df['close']).iloc[-1] if len(df) >= 14 else None
        
        # Parabolic SAR
        indicators['psar'] = ta.trend.psar_up(df['high'], df['low'], df['close']).iloc[-1] if len(df) >= 2 else None
        
        # Ichimoku Cloud
        if len(df) >= 52:
            ichimoku = ta.trend.IchimokuIndicator(df['high'], df['low'])
            indicators['ichimoku_a'] = ichimoku.ichimoku_a().iloc[-1]
            indicators['ichimoku_b'] = ichimoku.ichimoku_b().iloc[-1]
            indicators['ichimoku_base'] = ichimoku.ichimoku_base_line().iloc[-1]
            indicators['ichimoku_conversion'] = ichimoku.ichimoku_conversion_line().iloc[-1]
        
        return indicators
    
    def _calculate_momentum_indicators(self, df: pd.DataFrame) -> Dict:
        """Calculate momentum indicators"""
        indicators = {}
        
        # RSI
        indicators['rsi'] = ta.momentum.rsi(df['close']).iloc[-1] if len(df) >= 14 else None
        indicators['rsi_14'] = ta.momentum.rsi(df['close'], window=14).iloc[-1] if len(df) >= 14 else None
        indicators['rsi_21'] = ta.momentum.rsi(df['close'], window=21).iloc[-1] if len(df) >= 21 else None
        
        # Stochastic Oscillator
        stoch = ta.momentum.StochasticOscillator(df['high'], df['low'], df['close'])
        indicators['stoch_k'] = stoch.stoch().iloc[-1] if len(df) >= 14 else None
        indicators['stoch_d'] = stoch.stoch_signal().iloc[-1] if len(df) >= 14 else None
        
        # Williams %R
        indicators['williams_r'] = ta.momentum.williams_r(df['high'], df['low'], df['close']).iloc[-1] if len(df) >= 14 else None
        
        # Rate of Change
        indicators['roc'] = ta.momentum.roc(df['close']).iloc[-1] if len(df) >= 10 else None
        
        # Commodity Channel Index
        indicators['cci'] = ta.trend.cci(df['high'], df['low'], df['close']).iloc[-1] if len(df) >= 20 else None
        
        # Money Flow Index
        indicators['mfi'] = ta.volume.money_flow_index(df['high'], df['low'], df['close'], df['volume']).iloc[-1] if len(df) >= 14 else None
        
        return indicators
    
    def _calculate_volatility_indicators(self, df: pd.DataFrame) -> Dict:
        """Calculate volatility indicators"""
        indicators = {}
        
        # Bollinger Bands
        bb = ta.volatility.BollingerBands(df['close'])
        indicators['bb_upper'] = bb.bollinger_hband().iloc[-1] if len(df) >= 20 else None
        indicators['bb_middle'] = bb.bollinger_mavg().iloc[-1] if len(df) >= 20 else None
        indicators['bb_lower'] = bb.bollinger_lband().iloc[-1] if len(df) >= 20 else None
        indicators['bb_width'] = bb.bollinger_wband().iloc[-1] if len(df) >= 20 else None
        indicators['bb_percent'] = bb.bollinger_pband().iloc[-1] if len(df) >= 20 else None
        
        # Average True Range
        indicators['atr'] = ta.volatility.average_true_range(df['high'], df['low'], df['close']).iloc[-1] if len(df) >= 14 else None
        
        # Keltner Channels
        kc = ta.volatility.KeltnerChannel(df['high'], df['low'], df['close'])
        indicators['kc_upper'] = kc.keltner_channel_hband().iloc[-1] if len(df) >= 20 else None
        indicators['kc_middle'] = kc.keltner_channel_mband().iloc[-1] if len(df) >= 20 else None
        indicators['kc_lower'] = kc.keltner_channel_lband().iloc[-1] if len(df) >= 20 else None
        
        # Donchian Channels
        dc = ta.volatility.DonchianChannel(df['high'], df['low'], df['close'])
        indicators['dc_upper'] = dc.donchian_channel_hband().iloc[-1] if len(df) >= 20 else None
        indicators['dc_middle'] = dc.donchian_channel_mband().iloc[-1] if len(df) >= 20 else None
        indicators['dc_lower'] = dc.donchian_channel_lband().iloc[-1] if len(df) >= 20 else None
        
        return indicators
    
    def _calculate_volume_indicators(self, df: pd.DataFrame) -> Dict:
        """Calculate volume-based indicators"""
        indicators = {}
        
        # On-Balance Volume
        indicators['obv'] = ta.volume.on_balance_volume(df['close'], df['volume']).iloc[-1] if len(df) >= 1 else None
        
        # Volume Price Trend
        indicators['vpt'] = ta.volume.volume_price_trend(df['close'], df['volume']).iloc[-1] if len(df) >= 1 else None
        
        # Accumulation/Distribution Line
        indicators['ad'] = ta.volume.acc_dist_index(df['high'], df['low'], df['close'], df['volume']).iloc[-1] if len(df) >= 1 else None
        
        # Chaikin Money Flow
        indicators['cmf'] = ta.volume.chaikin_money_flow(df['high'], df['low'], df['close'], df['volume']).iloc[-1] if len(df) >= 20 else None
        
        # Volume SMA
        indicators['volume_sma_20'] = df['volume'].rolling(window=20).mean().iloc[-1] if len(df) >= 20 else None
        indicators['volume_ratio'] = df['volume'].iloc[-1] / indicators['volume_sma_20'] if indicators['volume_sma_20'] else None
        
        return indicators
    
    def _calculate_support_resistance(self, df: pd.DataFrame) -> Dict:
        """Calculate support and resistance levels"""
        indicators = {}
        
        if len(df) < 20:
            return indicators
        
        # Calculate pivot points
        high = df['high'].iloc[-1]
        low = df['low'].iloc[-1]
        close = df['close'].iloc[-1]
        
        # Standard Pivot Points
        pivot = (high + low + close) / 3
        r1 = 2 * pivot - low
        r2 = pivot + (high - low)
        r3 = high + 2 * (pivot - low)
        s1 = 2 * pivot - high
        s2 = pivot - (high - low)
        s3 = low - 2 * (high - pivot)
        
        indicators['pivot'] = pivot
        indicators['resistance_1'] = r1
        indicators['resistance_2'] = r2
        indicators['resistance_3'] = r3
        indicators['support_1'] = s1
        indicators['support_2'] = s2
        indicators['support_3'] = s3
        
        # Fibonacci Retracements (using 52-week high/low)
        if len(df) >= 252:  # 1 year of data
            year_high = df['high'].rolling(window=252).max().iloc[-1]
            year_low = df['low'].rolling(window=252).min().iloc[-1]
            diff = year_high - year_low
            
            indicators['fib_23.6'] = year_high - 0.236 * diff
            indicators['fib_38.2'] = year_high - 0.382 * diff
            indicators['fib_50.0'] = year_high - 0.5 * diff
            indicators['fib_61.8'] = year_high - 0.618 * diff
            indicators['fib_78.6'] = year_high - 0.786 * diff
        
        return indicators
    
    def _detect_patterns(self, df: pd.DataFrame) -> Dict:
        """Detect chart patterns"""
        indicators = {}
        
        if len(df) < 20:
            return indicators
        
        # Simple pattern detection
        recent_data = df.tail(20)
        
        # Doji pattern (open and close are very close)
        last_candle = recent_data.iloc[-1]
        body_size = abs(last_candle['close'] - last_candle['open'])
        total_range = last_candle['high'] - last_candle['low']
        
        indicators['doji'] = body_size / total_range < 0.1 if total_range > 0 else False
        
        # Hammer pattern (small body at top, long lower shadow)
        lower_shadow = last_candle['open'] - last_candle['low'] if last_candle['open'] > last_candle['close'] else last_candle['close'] - last_candle['low']
        upper_shadow = last_candle['high'] - last_candle['open'] if last_candle['open'] > last_candle['close'] else last_candle['high'] - last_candle['close']
        
        indicators['hammer'] = (body_size < total_range * 0.3 and 
                              lower_shadow > body_size * 2 and 
                              upper_shadow < body_size)
        
        # Shooting star pattern (small body at bottom, long upper shadow)
        indicators['shooting_star'] = (body_size < total_range * 0.3 and 
                                     upper_shadow > body_size * 2 and 
                                     lower_shadow < body_size)
        
        # Trend analysis
        sma_20 = df['close'].rolling(window=20).mean().iloc[-1]
        sma_50 = df['close'].rolling(window=50).mean().iloc[-1] if len(df) >= 50 else None
        
        indicators['uptrend'] = df['close'].iloc[-1] > sma_20 and (sma_50 is None or sma_20 > sma_50)
        indicators['downtrend'] = df['close'].iloc[-1] < sma_20 and (sma_50 is None or sma_20 < sma_50)
        
        return indicators
    
    def get_trading_signals(self, df: pd.DataFrame) -> Dict:
        """Generate trading signals based on technical indicators"""
        indicators = self.calculate_all_indicators(df)
        
        if 'error' in indicators:
            return indicators
        
        signals = {
            'buy_signals': 0,
            'sell_signals': 0,
            'neutral_signals': 0,
            'signal_strength': 0,
            'recommendation': 'HOLD'
        }
        
        try:
            current_price = df['close'].iloc[-1]
            
            # RSI signals
            rsi = indicators.get('rsi')
            if rsi is not None:
                if rsi < 30:  # Oversold
                    signals['buy_signals'] += 1
                elif rsi > 70:  # Overbought
                    signals['sell_signals'] += 1
                else:
                    signals['neutral_signals'] += 1
            
            # MACD signals
            macd = indicators.get('macd')
            macd_signal = indicators.get('macd_signal')
            if macd is not None and macd_signal is not None:
                if macd > macd_signal:
                    signals['buy_signals'] += 1
                else:
                    signals['sell_signals'] += 1
            
            # Moving Average signals
            sma_20 = indicators.get('sma_20')
            sma_50 = indicators.get('sma_50')
            if sma_20 is not None and sma_50 is not None:
                if current_price > sma_20 > sma_50:
                    signals['buy_signals'] += 1
                elif current_price < sma_20 < sma_50:
                    signals['sell_signals'] += 1
                else:
                    signals['neutral_signals'] += 1
            
            # Bollinger Bands signals
            bb_upper = indicators.get('bb_upper')
            bb_lower = indicators.get('bb_lower')
            if bb_upper is not None and bb_lower is not None:
                if current_price < bb_lower:
                    signals['buy_signals'] += 1
                elif current_price > bb_upper:
                    signals['sell_signals'] += 1
                else:
                    signals['neutral_signals'] += 1
            
            # Calculate signal strength
            total_signals = signals['buy_signals'] + signals['sell_signals'] + signals['neutral_signals']
            if total_signals > 0:
                signals['signal_strength'] = (signals['buy_signals'] - signals['sell_signals']) / total_signals
            
            # Generate recommendation
            if signals['signal_strength'] > 0.3:
                signals['recommendation'] = 'BUY'
            elif signals['signal_strength'] < -0.3:
                signals['recommendation'] = 'SELL'
            else:
                signals['recommendation'] = 'HOLD'
            
            return signals
            
        except Exception as e:
            return {"error": f"Signal generation failed: {str(e)}"}
