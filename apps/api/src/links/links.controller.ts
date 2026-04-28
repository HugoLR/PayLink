import type { RequestHandler } from 'express';
import { linksService } from './links.service';
import type { CreateLinkDto } from '../types';

export const createLink: RequestHandler = async (req, res) => {
	const { concept, amount } = req.body as Partial<CreateLinkDto>;

	if (!concept || !amount) {
		res.status(400).json({ error: 'concept and amount are required' });
		return;
	}

	if (typeof amount !== 'number' || amount <= 0) {
		res.status(400).json({ error: 'amount must be a positive number in cents' });
		return;
	}

	try {
		const link = await linksService.create({ concept, amount });
		res.status(201).json(link);
	} catch (error) {
		console.error('Failed to create payment link:', error);
		res.status(500).json({ error: 'Failed to create payment link' });
	}
};

export const listLinks: RequestHandler = async (_req, res) => {
	try {
		const links = await linksService.findAll();
		res.json(links);
	} catch (error) {
		console.error('Failed to fetch payment links:', error);
		res.status(500).json({ error: 'Failed to fetch payment links' });
	}
};

export const getLinkById: RequestHandler<{ id: string }> = async (req, res) => {
	const { id } = req.params;

	try {
		const link = await linksService.findById(id);

		if (!link) {
			res.status(404).json({ error: 'Payment link not found' });
			return;
		}

		res.json(link);
	} catch (error) {
		console.error('Failed to fetch payment link:', error);
		res.status(500).json({ error: 'Failed to fetch payment link' });
	}
};
