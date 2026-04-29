import type { Meta, StoryObj } from '@storybook/react';
import PaymentLinkCard from './payment-link-card';
import type { PaymentLink } from '@/types/paymentLink';

const pending: PaymentLink = {
	id: 'aB3xK9mQ',
	concept: 'Consultoría mensual de desarrollo',
	amount: 750000,
	currency: 'MXN',
	status: 'pending',
	createdAt: '2026-04-01T10:00:00Z',
	paidAt: null,
};

const meta = {
	title: 'Components/PaymentLinkCard',
	component: PaymentLinkCard,
	tags: ['autodocs'],
	parameters: { layout: 'padded' },
} satisfies Meta<typeof PaymentLinkCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const WithPendingLink: Story = { args: { link: pending } };

export const WithPaidLink: Story = {
	args: {
		link: {
			...pending,
			id: 'xR2mP7nL',
			status: 'paid',
			paidAt: '2026-04-15T14:30:00Z',
		},
	},
};
