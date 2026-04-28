import type { PaymentLink } from '@prisma/client';
import { nanoid } from 'nanoid';
import { linksRepository } from './links.repository';
import type { CreateLinkDto } from '../types';

export const linksService = {
	async create(data: CreateLinkDto): Promise<PaymentLink> {
		const id = nanoid(8);
		return linksRepository.create(id, data);
	},

	async findAll(): Promise<PaymentLink[]> {
		return linksRepository.findAll();
	},

	async findById(id: string): Promise<PaymentLink | null> {
		return linksRepository.findById(id);
	},

	async markAsPaid(id: string): Promise<PaymentLink> {
		return linksRepository.markAsPaid(id);
	},
};
