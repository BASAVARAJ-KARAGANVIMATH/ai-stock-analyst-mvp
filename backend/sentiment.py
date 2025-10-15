import os
from typing import Dict, Any, List

NEWS_BASE = "https://newsapi.org/v2/everything"


async def fetch_news_sentiment(symbol: str) -> Dict[str, Any]:
	api_key = os.getenv("NEWSAPI_KEY", "")
	try:
		import httpx
		async with httpx.AsyncClient(timeout=10.0) as client:
			resp = await client.get(NEWS_BASE, params={
				"q": symbol,
				"sortBy": "publishedAt",
				"pageSize": 10,
				"language": "en",
				"apiKey": api_key
			})
			data = resp.json()
			articles = data.get("articles", [])
			score = 0.0
			headlines: List[Dict[str, Any]] = []
			for a in articles:
				title = (a.get("title") or "").lower()
				if "beat" in title or "surge" in title or "record" in title:
					score += 0.5
				if "miss" in title or "fall" in title or "lawsuit" in title:
					score -= 0.5
				headlines.append({"title": a.get("title"), "url": a.get("url")})
			label = "Positive" if score > 0.5 else "Negative" if score < -0.5 else "Neutral"
			return {"label": label, "score": score, "top_headlines": headlines}
	except Exception:
		return {"label": "Neutral", "score": 0.0, "top_headlines": []}
