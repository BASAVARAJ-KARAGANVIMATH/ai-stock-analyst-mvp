function badgeColor(rating) {
	switch (rating) {
		case 'Strong': return 'bg-green-100 text-green-700 border-green-200'
		case 'Medium': return 'bg-yellow-100 text-yellow-800 border-yellow-200'
		case 'Weak': return 'bg-red-100 text-red-700 border-red-200'
		default: return 'bg-gray-100 text-gray-700 border-gray-200'
	}
}

export default function FundamentalsPanel({ fundamentals }) {
	if (!fundamentals) return <div className="text-gray-500 text-sm">No fundamentals</div>
	const { pe_ratio, eps, market_cap, rating } = fundamentals
	return (
		<div>
			<div className="mb-3 flex items-center gap-2">
				<div className="font-semibold">Fundamentals</div>
				<span className={`rounded border px-2 py-0.5 text-xs ${badgeColor(rating)}`}>{rating || '—'}</span>
			</div>
			<div className="space-y-1 text-sm">
				<div>P/E Ratio: <span className="font-medium">{pe_ratio ?? '—'}</span></div>
				<div>EPS: <span className="font-medium">{eps ?? '—'}</span></div>
				<div>Market Cap: <span className="font-medium">{market_cap ?? '—'}</span></div>
			</div>
		</div>
	)
}
