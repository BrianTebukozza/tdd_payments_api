import express from 'express';
import paymentRoutes from './routes/payments';

const app = express();
app.use(express.json());

app.use('/payments', paymentRoutes);

export default app;