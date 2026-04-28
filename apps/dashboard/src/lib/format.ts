export function formatAmount(amount: number, currency: string): string {
	return new Intl.NumberFormat('es-MX', {
		style: 'currency',
		currency,
	}).format(amount / 100);
}

export function formatDate(dateStr: string): string {
	return new Intl.DateTimeFormat('es-MX', {
		day: 'numeric',
		month: 'short',
		year: 'numeric',
	}).format(new Date(dateStr));
}

export function getPayUrl(id: string): string {
	return `http://localhost:4200/pay/${id}`;
}
