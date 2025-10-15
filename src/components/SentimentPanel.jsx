function sentimentColor(label) {
	switch (label) {
		case 'Positive': return 'text-green-700'
		case 'Negative': return 'text-red-700'
		default: return 'text-gray-700'
	}
}

export default function SentimentPanel({ sentiment }) {
	if (!sentiment) return <div className="text-gray-500 text-sm">No sentiment</div>
	return (
		<div>
			<div className="mb-3 font-semibold">News Sentiment</div>
			<div className={`text-sm ${sentimentColor(sentiment.label)}`}>
				{sentiment.label} ({Math.round((sentiment.score ?? 0) * 100) / 100})
			</div>
			<ul className="mt-2 list-disc pl-5 space-y-1 text-sm">
				{(sentiment.top_headlines || []).slice(0, 5).map((h, idx) => (
					<li key={idx}>
						<a className="text-blue-600 hover:underline" href={h.url} target="_blank" rel="noreferrer">{h.title}</a>
					</li>
				))}
			</ul>
		</div>
	)
}
