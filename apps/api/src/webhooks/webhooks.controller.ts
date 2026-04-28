import type { RequestHandler } from 'express';
import { paymentsService } from '../payments/payments.service';

export const stripeWebhook: RequestHandler = async (req, res) => {
	const signature = req.headers['stripe-signature'];

	if (!signature || typeof signature !== 'string') {
		res.status(400).json({ error: 'Missing stripe-signature header' });
		return;
	}

	try {
		await paymentsService.handleWebhook(req.body as Buffer, signature);
		res.json({ received: true });
	} catch (error) {
		console.error('Webhook error:', error);
		res.status(400).json({ error: 'Webhook processing failed' });
	}
};
