import pandas as pd
import yfinance as yf
import httpx
from typing import Optional


def fetch_yf_history(symbol: str, period: str = "1y", interval: str = "1d") -> Optional[pd.DataFrame]:
	try:
		df = yf.Ticker(symbol).history(period=period, interval=interval, auto_adjust=False)
		return df
	except Exception:
		return None


async def http_get_json(url: str, params: dict):
	async with httpx.AsyncClient(timeout=10.0) as client:
		resp = await client.get(url, params=params)
		resp.raise_for_status()
		return resp.json()
