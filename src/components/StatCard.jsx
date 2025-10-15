export default function StatCard({ label, value }) {
	return (
		<div className="rounded-lg border p-3">
			<div className="text-xs text-gray-500">{label}</div>
			<div className="text-lg font-medium">{value ?? '—'}</div>
		</div>
	)
}
