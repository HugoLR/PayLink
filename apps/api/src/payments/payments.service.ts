import Stripe from 'stripe';
import { linksService } from '../links/links.service';

// Lazy init — evita que el servidor falle al arrancar sin STRIPE_SECRET_KEY
let _stripe: Stripe | null = null;

function getStripe(): Stripe {
	if (!_stripe) {
		const key = process.env['STRIPE_SECRET_KEY'];
		if (!key) throw new Error('STRIPE_SECRET_KEY no está configurada');
		_stripe = new Stripe(key);
	}
	return _stripe;
}

export const paymentsService = {
	async createIntent(linkId: string): Promise<{ clientSecret: string }> {
		const link = await linksService.findById(linkId);

		if (!link) {
			throw new Error('NOT_FOUND');
		}

		if (link.status === 'paid') {
			throw new Error('ALREADY_PAID');
		}

		const intent = await getStripe().paymentIntents.create({
			amount: link.amount,
			currency: link.currency.toLowerCase(),
			metadata: { linkId },
		});

		if (!intent.client_secret) {
			throw new Error('Stripe did not return a client_secret');
		}

		return { clientSecret: intent.client_secret };
	},

	async handleWebhook(payload: Buffer, signature: string): Promise<void> {
		const webhookSecret = process.env['STRIPE_WEBHOOK_SECRET'] ?? '';

		const event = getStripe().webhooks.constructEvent(payload, signature, webhookSecret);

		if (event.type !== 'payment_intent.succeeded') {
			return;
		}

		const intent = event.data.object as Stripe.PaymentIntent;
		const linkId = intent.metadata['linkId'];

		if (!linkId) {
			console.warn('payment_intent.succeeded received without linkId in metadata');
			return;
		}

		await linksService.markAsPaid(linkId);
		console.log(`Payment link ${linkId} marked as paid`);
	},
};
