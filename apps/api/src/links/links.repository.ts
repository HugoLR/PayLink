import type { PaymentLink } from '@prisma/client';
import { prisma } from '../lib/prisma';
import type { CreateLinkDto } from '../types';

export const linksRepository = {
	async create(id: string, data: CreateLinkDto): Promise<PaymentLink> {
		return prisma.paymentLink.create({
			data: {
				id,
				concept: data.concept,
				amount: data.amount,
				currency: 'MXN',
			},
		});
	},

	async findAll(): Promise<PaymentLink[]> {
		return prisma.paymentLink.findMany({
			orderBy: { createdAt: 'desc' },
		});
	},

	async findById(id: string): Promise<PaymentLink | null> {
		return prisma.paymentLink.findUnique({ where: { id } });
	},

	async markAsPaid(id: string): Promise<PaymentLink> {
		return prisma.paymentLink.update({
			where: { id },
			data: { status: 'paid', paidAt: new Date() },
		});
	},
};
