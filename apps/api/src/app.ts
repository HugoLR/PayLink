import express from 'express';
import cors from 'cors';
import linksRouter from './routes/links.routes';
import paymentsRouter from './routes/payments.routes';
import webhooksRouter from './routes/webhooks.routes';

export const app = express();

// El webhook de Stripe necesita el body crudo — va ANTES del JSON middleware
app.use('/webhooks', express.raw({ type: 'application/json' }));

app.use(cors());
app.use(express.json());

app.get('/health', (_req, res) => {
	res.json({ status: 'ok' });
});

app.use('/links', linksRouter);
app.use('/payments', paymentsRouter);
app.use('/webhooks', webhooksRouter);
