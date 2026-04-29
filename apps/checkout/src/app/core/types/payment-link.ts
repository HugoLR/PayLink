export interface PaymentLink {
	id: string;
	concept: string;
	amount: number;
	currency: string;
	status: 'pending' | 'paid';
	createdAt: string;
	paidAt: string | null;
}
