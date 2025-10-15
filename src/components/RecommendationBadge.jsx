function recColor(label) {
	switch (label) {
		case 'Buy': return 'bg-green-600'
		case 'Sell': return 'bg-red-600'
		case 'Hold': return 'bg-yellow-600'
		default: return 'bg-gray-500'
	}
}

export default function RecommendationBadge({ recommendation }) {
	const label = recommendation || '—'
	return (
		<span className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-medium text-white ${recColor(label)}`}>
			{label}
		</span>
	)
}
