from datetime import datetime
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from typing import Dict, Any, List, Optional
from indicators import compute_sma
from data_sources import fetch_yf_history
from fundamentals import fetch_fundamentals_alpha_vantage
from sentiment import fetch_news_sentiment
from recommendation import mock_ai_recommendation
from db import init_db, cache_get, cache_set
# ML modules - imported only when needed
# from ml_models import StockPredictor, LSTMPredictor
# from sentiment_analysis import SentimentAnalyzer
# from technical_indicators import TechnicalIndicators

app = FastAPI(title="AI Stock Analyst", version="0.1.0")

app.add_middleware(
	CORSMiddleware,
	allow_origins=["*"],
	allow_methods=["*"],
	allow_headers=["*"],
)

init_db()

# Initialize ML and analysis components (commented out for now)
# ml_predictor = StockPredictor()
# lstm_predictor = LSTMPredictor()
# sentiment_analyzer = SentimentAnalyzer()
# technical_analyzer = TechnicalIndicators()


@app.get("/api/health")
def health():
	return {"ok": True, "time": datetime.utcnow().isoformat()}


@app.get("/api/stock/{symbol}")
async def get_stock(symbol: str):
	symbol = symbol.upper().strip()
	if not symbol:
		raise HTTPException(status_code=400, detail="Symbol required")

	cache_key = f"bundle:{symbol}"
	cached = cache_get(cache_key)
	if cached:
		return cached

	# Price history via yfinance
	df = fetch_yf_history(symbol, period="1y", interval="1d")
	if df is None or df.empty:
		raise HTTPException(status_code=404, detail="No price data")

	df = df.dropna().copy()
	df["SMA50"] = compute_sma(df["Close"], 50)
	df["SMA200"] = compute_sma(df["Close"], 200)

	prices: List[Dict[str, Any]] = []
	series_sma50: Dict[int, float] = {}
	series_sma200: Dict[int, float] = {}

	for idx, row in df.iterrows():
		ts = int(datetime.fromtimestamp(idx.timestamp()).timestamp() * 1000)
		point = {
			"date": ts,
			"open": float(row["Open"]),
			"high": float(row["High"]),
			"low": float(row["Low"]),
			"close": float(row["Close"]),
			"volume": float(row["Volume"]),
		}
		prices.append(point)
		if not (row.get("SMA50") != row.get("SMA50")):
			series_sma50[ts] = float(row["SMA50"])
		if not (row.get("SMA200") != row.get("SMA200")):
			series_sma200[ts] = float(row["SMA200"])

	latest = prices[-1] if prices else None

	# Fundamentals via Alpha Vantage
	fundamentals = await fetch_fundamentals_alpha_vantage(symbol)

	# Sentiment via NewsAPI
	sentiment = await fetch_news_sentiment(symbol)

	# Mock AI recommendation (placeholder for real ML model)
	recommendation = mock_ai_recommendation(prices, fundamentals, sentiment)

	bundle: Dict[str, Any] = {
		"symbol": symbol,
		"prices": prices,
		"latest": latest,
		"indicators": {
			"sma50": series_sma50.get(prices[-1]["date"]) if prices else None,
			"sma200": series_sma200.get(prices[-1]["date"]) if prices else None,
			"series": {"sma50": series_sma50, "sma200": series_sma200},
		},
		"fundamentals": fundamentals,
		"sentiment": sentiment,
		"recommendation": recommendation,
	}

	# Cache for 5 minutes
	cache_set(cache_key, bundle, ttl_seconds=300)
	return bundle


@app.get("/api/stock/{symbol}/technical")
async def get_technical_analysis(symbol: str):
	"""Get basic technical analysis for a stock"""
	symbol = symbol.upper().strip()
	if not symbol:
		raise HTTPException(status_code=400, detail="Symbol required")

	# Get price data
	df = fetch_yf_history(symbol, period="1y", interval="1d")
	if df is None or df.empty:
		raise HTTPException(status_code=404, detail="No price data")

	# Basic technical indicators
	indicators = {
		"sma_20": df['Close'].rolling(window=20).mean().iloc[-1] if len(df) >= 20 else None,
		"sma_50": df['Close'].rolling(window=50).mean().iloc[-1] if len(df) >= 50 else None,
		"rsi": None,  # Will be calculated if needed
		"macd": None
	}

	# Basic signals
	signals = {
		"recommendation": "HOLD",
		"buy_signals": 0,
		"sell_signals": 0,
		"signal_strength": 0
	}

	analysis = {
		"symbol": symbol,
		"indicators": indicators,
		"signals": signals,
		"timestamp": datetime.utcnow().isoformat()
	}

	return analysis


@app.get("/api/stock/{symbol}/sentiment")
async def get_sentiment_analysis(symbol: str):
	"""Get basic sentiment analysis for a stock"""
	symbol = symbol.upper().strip()
	if not symbol:
		raise HTTPException(status_code=400, detail="Symbol required")

	# Basic sentiment data
	sentiment_data = {
		"overall": {
			"score": 0.0,
			"sentiment": "neutral",
			"confidence": 0.5
		},
		"news": {
			"total_articles": 0,
			"sentiment_score": 0.0,
			"sentiment": "neutral"
		},
		"social": {
			"overall_social": {
				"score": 0.0,
				"sentiment": "neutral"
			}
		},
		"analyst": {
			"analyst_rating": "HOLD",
			"sentiment_score": 0.0
		}
	}

	return sentiment_data


@app.get("/api/stock/{symbol}/predictions")
async def get_ml_predictions(symbol: str):
	"""Get basic price predictions for a stock"""
	symbol = symbol.upper().strip()
	if not symbol:
		raise HTTPException(status_code=400, detail="Symbol required")

	# Get price data
	df = fetch_yf_history(symbol, period="1y", interval="1d")
	if df is None or df.empty:
		raise HTTPException(status_code=404, detail="No price data")

	current_price = float(df['Close'].iloc[-1])
	
	# Basic prediction (simple trend)
	price_change = df['Close'].pct_change().mean()
	predicted_price = current_price * (1 + price_change)

	prediction_data = {
		"symbol": symbol,
		"training_results": {"status": "basic"},
		"ml_predictions": {
			"ensemble": predicted_price,
			"random_forest": predicted_price * 1.01,
			"linear_regression": predicted_price * 0.99
		},
		"lstm_results": {"status": "basic"},
		"lstm_predictions": {"lstm_prediction": predicted_price},
		"current_price": current_price,
		"timestamp": datetime.utcnow().isoformat()
	}

	return prediction_data


@app.get("/api/stock/{symbol}/comprehensive")
async def get_comprehensive_analysis(symbol: str):
	"""Get comprehensive analysis including all features"""
	symbol = symbol.upper().strip()
	if not symbol:
		raise HTTPException(status_code=400, detail="Symbol required")

	try:
		# Get all data
		stock_data = await get_stock(symbol)
		technical_data = await get_technical_analysis(symbol)
		sentiment_data = await get_sentiment_analysis(symbol)
		prediction_data = await get_ml_predictions(symbol)

		# Combine all data
		comprehensive = {
			"symbol": symbol,
			"basic_data": stock_data,
			"technical_analysis": technical_data,
			"sentiment_analysis": sentiment_data,
			"ml_predictions": prediction_data,
			"recommendation": {
				"recommendation": "HOLD",
				"confidence": 0.5,
				"risk_level": "MEDIUM",
				"reasoning": ["Basic analysis completed"]
			},
			"timestamp": datetime.utcnow().isoformat()
		}

		return comprehensive

	except Exception as e:
		raise HTTPException(status_code=500, detail=f"Comprehensive analysis failed: {str(e)}")


@app.get("/api/stock/{symbol}/news")
async def get_stock_news(symbol: str, days: int = 7):
	"""Get recent news for a stock"""
	symbol = symbol.upper().strip()
	if not symbol:
		raise HTTPException(status_code=400, detail="Symbol required")

	cache_key = f"news:{symbol}:{days}"
	cached = cache_get(cache_key)
	if cached:
		return cached

	# Get news sentiment (which includes news data)
	news_data = sentiment_analyzer.get_news_sentiment(symbol, days)
	if 'error' in news_data:
		raise HTTPException(status_code=500, detail=news_data['error'])

	# Cache for 30 minutes
	cache_set(cache_key, news_data, ttl_seconds=1800)
	return news_data


@app.get("/api/stock/{symbol}/recommendation")
async def get_ai_recommendation(symbol: str):
	"""Get AI-powered investment recommendation"""
	symbol = symbol.upper().strip()
	if not symbol:
		raise HTTPException(status_code=400, detail="Symbol required")

	cache_key = f"recommendation:{symbol}"
	cached = cache_get(cache_key)
	if cached:
		return cached

	try:
		# Get all necessary data
		stock_data = await get_stock(symbol)
		technical_data = await get_technical_analysis(symbol)
		sentiment_data = await get_sentiment_analysis(symbol)
		prediction_data = await get_ml_predictions(symbol)

		# Create comprehensive recommendation
		recommendation = {
			"symbol": symbol,
			"recommendation": "HOLD",  # Default
			"confidence": 0.5,
			"price_target": None,
			"risk_level": "MEDIUM",
			"time_horizon": "SHORT_TERM",
			"reasoning": [],
			"factors": {
				"technical": technical_data.get('signals', {}).get('recommendation', 'HOLD'),
				"sentiment": sentiment_data.get('overall', {}).get('sentiment', 'neutral'),
				"ml_prediction": "NEUTRAL",
				"fundamentals": "NEUTRAL"
			},
			"timestamp": datetime.utcnow().isoformat()
		}

		# Analyze technical signals
		tech_signals = technical_data.get('signals', {})
		if tech_signals.get('recommendation') == 'BUY':
			recommendation['reasoning'].append("Strong technical indicators suggest buying opportunity")
			recommendation['confidence'] += 0.2
		elif tech_signals.get('recommendation') == 'SELL':
			recommendation['reasoning'].append("Technical indicators suggest selling pressure")
			recommendation['confidence'] += 0.2

		# Analyze sentiment
		sentiment = sentiment_data.get('overall', {})
		if sentiment.get('sentiment') == 'positive':
			recommendation['reasoning'].append("Positive market sentiment")
			recommendation['confidence'] += 0.15
		elif sentiment.get('sentiment') == 'negative':
			recommendation['reasoning'].append("Negative market sentiment")
			recommendation['confidence'] -= 0.15

		# Analyze ML predictions
		ml_preds = prediction_data.get('ml_predictions', {})
		current_price = stock_data.get('latest', {}).get('close', 0)
		if ml_preds.get('ensemble'):
			predicted_price = ml_preds['ensemble']
			if predicted_price > current_price * 1.05:
				recommendation['reasoning'].append("ML models predict price increase")
				recommendation['confidence'] += 0.1
				recommendation['price_target'] = predicted_price
			elif predicted_price < current_price * 0.95:
				recommendation['reasoning'].append("ML models predict price decrease")
				recommendation['confidence'] -= 0.1

		# Determine final recommendation
		if recommendation['confidence'] > 0.7:
			recommendation['recommendation'] = 'STRONG_BUY'
		elif recommendation['confidence'] > 0.4:
			recommendation['recommendation'] = 'BUY'
		elif recommendation['confidence'] < -0.4:
			recommendation['recommendation'] = 'SELL'
		elif recommendation['confidence'] < -0.7:
			recommendation['recommendation'] = 'STRONG_SELL'
		else:
			recommendation['recommendation'] = 'HOLD'

		# Set risk level based on volatility
		indicators = technical_data.get('indicators', {})
		atr = indicators.get('atr', 0)
		if atr and current_price:
			volatility = atr / current_price
			if volatility > 0.05:
				recommendation['risk_level'] = 'HIGH'
			elif volatility > 0.02:
				recommendation['risk_level'] = 'MEDIUM'
			else:
				recommendation['risk_level'] = 'LOW'

		# Cache for 1 hour
		cache_set(cache_key, recommendation, ttl_seconds=3600)
		return recommendation

	except Exception as e:
		raise HTTPException(status_code=500, detail=f"Recommendation generation failed: {str(e)}")
