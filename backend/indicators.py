import pandas as pd
from pandas import Series

def compute_sma(series: Series, window: int) -> Series:
	if series is None or len(series) == 0:
		return series
	return series.rolling(window=window, min_periods=1).mean()
