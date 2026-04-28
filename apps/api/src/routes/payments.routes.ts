import { Router } from 'express';
import { createPaymentIntent } from '../payments/payments.controller';

const router = Router();

router.post('/intent', createPaymentIntent);

export default router;
