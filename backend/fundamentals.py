import os
from typing import Optional, Dict, Any

ALPHA_BASE = "https://www.alphavantage.co/query"


async def fetch_fundamentals_alpha_vantage(symbol: str) -> Dict[str, Any]:
	api_key = os.getenv("ALPHA_VANTAGE_API_KEY", "")
	try:
		import httpx
		async with httpx.AsyncClient(timeout=10.0) as client:
			resp = await client.get(ALPHA_BASE, params={"function": "OVERVIEW", "symbol": symbol, "apikey": api_key})
			data = resp.json()
			pe = safe_float(data.get("PERatio"))
			eps = safe_float(data.get("EPS"))
			mc = safe_float(data.get("MarketCapitalization"))
			rating = fundamentals_rating(pe, eps, mc)
			return {"pe_ratio": pe, "eps": eps, "market_cap": mc, "rating": rating}
	except Exception:
		return {"pe_ratio": None, "eps": None, "market_cap": None, "rating": None}


def safe_float(v):
	try:
		return float(v)
	except Exception:
		return None


def fundamentals_rating(pe, eps, mc):
	if pe is None or eps is None or mc is None:
		return "Medium"
	if eps > 0 and (pe is not None and pe < 20) and mc > 5e9:
		return "Strong"
	if eps <= 0 or mc < 5e8:
		return "Weak"
	return "Medium"
