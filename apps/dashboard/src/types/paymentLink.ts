export type LinkStatus = 'pending' | 'paid';

export interface PaymentLink {
	id: string;
	concept: string;
	amount: number; // en centavos
	currency: string;
	status: LinkStatus;
	createdAt: string;
	paidAt: string | null;
}

export interface CreateLinkPayload {
	concept: string;
	amount: number; // en centavos
}
