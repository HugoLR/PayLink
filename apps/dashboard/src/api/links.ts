import type { PaymentLink, CreateLinkPayload } from '@/types/paymentLink';

const API_BASE = 'http://localhost:3001';

export async function fetchLinks(): Promise<PaymentLink[]> {
	const res = await fetch(`${API_BASE}/links`);
	if (!res.ok) throw new Error('No se pudieron cargar las ligas');
	return res.json() as Promise<PaymentLink[]>;
}

export async function createLink(payload: CreateLinkPayload): Promise<PaymentLink> {
	const res = await fetch(`${API_BASE}/links`, {
		method: 'POST',
		headers: { 'Content-Type': 'application/json' },
		body: JSON.stringify(payload),
	});
	if (!res.ok) throw new Error('No se pudo crear la liga');
	return res.json() as Promise<PaymentLink>;
}
