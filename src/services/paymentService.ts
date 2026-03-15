import { validateAmount, validateCurrency, validateEmail, generateId } from '../utils/validators';
import { FakePaymentRepository } from '../repos/fakePaymentRepo';

export const PAYMENT_STATUS = {
  PENDING: 'pending',
  SUCCEEDED: 'succeeded',
  FAILED: 'failed',
  REFUNDED: 'refunded'
};

export class PaymentService {
  constructor(private repo: FakePaymentRepository) {}

  async createCustomer(name: string, email: string) {
    if (!name || name.trim() === '') throw new Error('Name is required');
    if (!validateEmail(email)) throw new Error('Invalid email');

    const existing = await this.repo.findCustomerByEmail(email);
    if (existing) throw new Error('Email already exists');

    const customer = { id: generateId('cus'), name, email };
    return await this.repo.saveCustomer(customer);
  }

  async createPayment(customerId: string, amount: number, currency: string) {
    const customer = await this.repo.findCustomerById(customerId);
    if (!customer) throw new Error('Customer not found');
    if (!validateAmount(amount)) throw new Error('Invalid amount');
    if (!validateCurrency(currency)) throw new Error('Invalid currency');

    const payment = {
      id: generateId('pay'),
      customerId,
      amount,
      currency,
      status: PAYMENT_STATUS.PENDING,
      refundedAmount: 0
    };
    return await this.repo.savePayment(payment);
  }

  async capturePayment(paymentId: string) {
    const payment = await this.repo.findPaymentById(paymentId);
    if (!payment) throw new Error('Payment not found');
    if (payment.status !== PAYMENT_STATUS.PENDING) throw new Error('Payment cannot be captured');

    payment.status = PAYMENT_STATUS.SUCCEEDED;
    return await this.repo.savePayment(payment);
  }

  async refundPayment(paymentId: string, amount: number) {
    const payment = await this.repo.findPaymentById(paymentId);
    if (!payment) throw new Error('Payment not found');
    if (payment.status !== PAYMENT_STATUS.SUCCEEDED) throw new Error('Only succeeded payments can be refunded');
    if (amount > payment.amount) throw new Error('Cannot refund more than original amount');

    payment.status = PAYMENT_STATUS.REFUNDED;
    payment.refundedAmount = amount;
    return await this.repo.savePayment(payment);
  }

  // Fetches all payments recorded in the repository
  async getPayments() {
    return await this.repo.findAllPayments(); 
  }
}