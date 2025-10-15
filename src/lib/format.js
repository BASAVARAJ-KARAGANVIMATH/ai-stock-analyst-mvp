export function formatCurrency(n) {
	if (n == null || isNaN(n)) return '—'
	try {
		return new Intl.NumberFormat(undefined, { style: 'currency', currency: 'USD', maximumFractionDigits: 2 }).format(n)
	} catch {
		return String(n)
	}
}

export function formatPercent(n) {
	if (n == null || isNaN(n)) return '—'
	try {
		return new Intl.NumberFormat(undefined, { style: 'percent', maximumFractionDigits: 2 }).format(n)
	} catch {
		return String(n) + '%'
	}
}