import type { RequestHandler } from 'express';
import { paymentsService } from './payments.service';

export const createPaymentIntent: RequestHandler = async (req, res) => {
	const { linkId } = req.body as { linkId?: string };

	if (!linkId) {
		res.status(400).json({ error: 'linkId is required' });
		return;
	}

	try {
		const result = await paymentsService.createIntent(linkId);
		res.json(result);
	} catch (error) {
		if (error instanceof Error) {
			if (error.message === 'NOT_FOUND') {
				res.status(404).json({ error: 'Payment link not found' });
				return;
			}

			if (error.message === 'ALREADY_PAID') {
				res.status(409).json({ error: 'Payment link already paid' });
				return;
			}
		}

		console.error('Failed to create payment intent:', error);
		res.status(500).json({ error: 'Failed to create payment intent' });
	}
};
