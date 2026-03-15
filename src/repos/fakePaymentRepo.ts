export class FakePaymentRepository {
  private customers = new Map<string, any>();
  private payments = new Map<string, any>();
  private refunds = new Map<string, any>();

  async saveCustomer(customer: any) {
    this.customers.set(customer.id, customer);
    return customer;
  }

  async findCustomerById(id: string) {
    return this.customers.get(id) || null;
  }

  async findCustomerByEmail(email: string) {
    return (
      Array.from(this.customers.values()).find((c) => c.email === email) || null
    );
  }

  async savePayment(payment: any) {
    this.payments.set(payment.id, payment);
    return payment;
  }

  async findPaymentById(id: string) {
    return this.payments.get(id) || null;
  }

  async findPaymentsByCustomer(customerId: string) {
    return Array.from(this.payments.values()).filter(
      (p) => p.customerId === customerId
    );
  }

  async saveRefund(refund: any) {
    this.refunds.set(refund.id, refund);
    return refund;
  }

  async findRefundsByPayment(paymentId: string) {
    return Array.from(this.refunds.values()).filter(
      (r) => r.paymentId === paymentId
    );
  }

  // Inside your FakePaymentRepository class
  async findAllPayments() {
    // Converts the Map values into an array
    return Array.from(this.payments.values());
  }
  clear() {
    this.customers.clear();
    this.payments.clear();
    this.refunds.clear();
  }
}
