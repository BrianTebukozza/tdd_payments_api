import { Router } from "express";
import { PaymentService } from "../services/paymentService";
import { FakePaymentRepository } from "../repos/fakePaymentRepo";

const router = Router();
const repo = new FakePaymentRepository();
const service = new PaymentService(repo);

router.post("/customers", async (req, res) => {
  try {
    const { name, email } = req.body;
    const customer = await service.createCustomer(name, email);
    res.status(201).json(customer);
  } catch (error: any) {
    if (error.message === "Email already exists") {
      return res.status(409).json({ error: error.message });
    }
    res.status(400).json({ error: error.message });
  }
});

router.post("/", async (req, res) => {
  try {
    const { customerId, amount, currency } = req.body;
    const payment = await service.createPayment(customerId, amount, currency);
    res.status(201).json(payment);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
});

router.post("/:id/refund", async (req, res) => {
  try {
    const refund = await service.refundPayment(req.params.id, req.body.amount);
    res.status(201).json(refund);
  } catch (error: any) {
    if (error.message === "Cannot refund more than original amount") {
      return res.status(422).json({ error: error.message });
    }

    if (error.message === "Payment not found") {
      return res.status(404).json({ error: error.message });
    }

    res.status(400).json({ error: error.message });
  }
});

router.get("/", async (req, res) => {
  try {
    const payments = await service.getPayments();
    res.status(200).json(payments);
  } catch (error: any) {
    res.status(500).json({ error: "Something went wrong" });
  }
});

export default router;