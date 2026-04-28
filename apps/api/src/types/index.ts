export type LinkStatus = 'pending' | 'paid';

export interface CreateLinkDto {
	concept: string;
	amount: number;
}
