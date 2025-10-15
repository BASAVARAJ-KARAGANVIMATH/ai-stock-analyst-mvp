import axios from 'axios'

const API_BASE = import.meta.env.VITE_API_BASE || 'http://127.0.0.1:8000'

export async function fetchStockBundle(symbol) {
	const { data } = await axios.get(`${API_BASE}/api/stock/${encodeURIComponent(symbol)}`)
	const withIndicators = (data.prices || []).map((p) => ({
		...p,
		sma50: data.indicators?.series?.sma50?.[p.date] ?? null,
		sma200: data.indicators?.series?.sma200?.[p.date] ?? null,
	}))
	return { ...data, prices: withIndicators }
}

export async function fetchComprehensiveAnalysis(symbol) {
	const { data } = await axios.get(`${API_BASE}/api/stock/${encodeURIComponent(symbol)}/comprehensive`)
	return data
}

export async function fetchTechnicalAnalysis(symbol) {
	const { data } = await axios.get(`${API_BASE}/api/stock/${encodeURIComponent(symbol)}/technical`)
	return data
}

export async function fetchSentimentAnalysis(symbol) {
	const { data } = await axios.get(`${API_BASE}/api/stock/${encodeURIComponent(symbol)}/sentiment`)
	return data
}

export async function fetchMLPredictions(symbol) {
	const { data } = await axios.get(`${API_BASE}/api/stock/${encodeURIComponent(symbol)}/predictions`)
	return data
}

export async function fetchStockNews(symbol, days = 7) {
	const { data } = await axios.get(`${API_BASE}/api/stock/${encodeURIComponent(symbol)}/news?days=${days}`)
	return data
}

export async function fetchAIRecommendation(symbol) {
	const { data } = await axios.get(`${API_BASE}/api/stock/${encodeURIComponent(symbol)}/recommendation`)
	return data
}