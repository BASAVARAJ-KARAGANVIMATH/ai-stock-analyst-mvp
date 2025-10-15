import { LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid, ResponsiveContainer, Legend } from 'recharts'

function formatDate(ts) {
	try {
		return new Date(ts).toLocaleDateString()
	} catch {
		return ''
	}
}

export default function ChartPanel({ data }) {
	return (
		<div className="h-[420px]">
			<ResponsiveContainer width="100%" height="100%">
				<LineChart data={data}>
					<CartesianGrid strokeDasharray="3 3" />
					<XAxis dataKey="date" tickFormatter={formatDate} />
					<YAxis domain={['auto', 'auto']} />
					<Tooltip labelFormatter={(v) => formatDate(v)} />
					<Legend />
					<Line type="monotone" dataKey="close" name="Close" stroke="#2563eb" dot={false} />
					<Line type="monotone" dataKey="sma50" name="SMA50" stroke="#10b981" dot={false} />
					<Line type="monotone" dataKey="sma200" name="SMA200" stroke="#ef4444" dot={false} />
				</LineChart>
			</ResponsiveContainer>
		</div>
	)
}
