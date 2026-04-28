import { Router } from 'express';
import { stripeWebhook } from '../webhooks/webhooks.controller';

const router = Router();

router.post('/stripe', stripeWebhook);

export default router;
