# Placeholder for a real hybrid LSTM + XGBoost model.
# Replace this function by loading your trained models and producing a recommendation.

def mock_ai_recommendation(prices, fundamentals, sentiment):
	try:
		label = "Hold"
		confidence = 0.6
		if fundamentals and fundamentals.get("rating") == "Strong":
			confidence += 0.1
		if sentiment and sentiment.get("label") == "Positive":
			confidence += 0.1
			label = "Buy"
		if sentiment and sentiment.get("label") == "Negative":
			label = "Sell"
			confidence += 0.1
		return {"label": label, "confidence": min(confidence, 0.95)}
	except Exception:
		return {"label": "Hold", "confidence": 0.5}
