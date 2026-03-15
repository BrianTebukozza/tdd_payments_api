import { Router } from 'express';
import { PaymentService } from '../services/paymentService';
import { FakePaymentRepository } from '../repos/fakePaymentRepo';

const router = Router();

// Initialize the layers (In Task 4, the route usually manages its own service instance)
const repo = new FakePaymentRepository();
const service = new PaymentService(repo);

// POST /customers - Create a new customer
router.post('/customers', async (req, res) => {
  try {
    const { name, email } = req.body;
    const customer = await service.createCustomer(name, email);
    res.status(201).json(customer); // Returns 201 on success [cite: 32, 223]
  } catch (error: any) {
    if (error.message === 'Email already exists') {
      return res.status(409).json({ error: error.message }); // 409 for duplicates [cite: 298, 388]
    }
    res.status(400).json({ error: error.message }); // 400 for validation errors [cite: 32]
  }
});

// POST /payments - Create a charge
router.post('/', async (req, res) => {
  try {
    const { customerId, amount, currency } = req.body;
    const payment = await service.createPayment(customerId, amount, currency);
    res.status(201).json(payment); // Returns 201 on success [cite: 32, 228]
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
});

// POST /payments/:id/refund - Create a refund
router.post('/:id/refund', async (req, res) => {
  try {
    const refund = await service.refundPayment(req.params.id, req.body.amount);
    res.status(201).json(refund); // Returns 201 for new refund [cite: 243]
  } catch (error: any) {
    if (error.message === 'Refund exceeds payment amount') {
      return res.status(422).json({ error: error.message }); // 422 for over-refunds [cite: 250, 389]
    }
    res.status(400).json({ error: error.message });
  }
});

export default router;