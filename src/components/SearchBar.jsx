export default function SearchBar({ onSearch, defaultValue = '', loading }) {
	const handleSubmit = (e) => {
		e.preventDefault()
		const val = new FormData(e.currentTarget).get('symbol') || ''
		if (val.trim()) onSearch(val.trim())
	}
	return (
		<form onSubmit={handleSubmit} className="flex items-center gap-2">
			<input
				name="symbol"
				defaultValue={defaultValue}
				className="h-10 w-64 rounded-md border px-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
				placeholder="Enter ticker e.g. AAPL, TCS.NS"
			/>
			<button
				type="submit"
				disabled={loading}
				className="h-10 rounded-md bg-blue-600 px-4 text-white hover:bg-blue-700 disabled:opacity-50"
			>
				{loading ? 'Loading…' : 'Search'}
			</button>
		</form>
	)
}
