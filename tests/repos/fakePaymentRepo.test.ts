import { FakePaymentRepository } from '../../src/repos/fakePaymentRepo';

describe('Task 3a: FakePaymentRepository', () => {
  let repo: FakePaymentRepository;

  beforeEach(() => {
    repo = new FakePaymentRepository();
    repo.clear();
  });

  test('1. saveCustomer() stores a customer so findCustomerById() returns it', async () => {
    const customer = { id: 'cus_1', name: 'brinte', email: 'brinte@example.com' };
    await repo.saveCustomer(customer);
    expect(await repo.findCustomerById('cus_1')).toEqual(customer);
  });

  test('2. findCustomerById() returns null for an unknown id', async () => {
    expect(await repo.findCustomerById('unknown')).toBeNull();
  });

  test('3. findCustomerByEmail() returns the customer when email matches', async () => {
    const customer = { id: 'cus_1', name: 'brinte', email: 'brinte@example.com' };
    await repo.saveCustomer(customer);
    expect(await repo.findCustomerByEmail('brinte@example.com')).toEqual(customer);
  });

  test('4. findCustomerByEmail() returns null when email does not match', async () => {
    expect(await repo.findCustomerByEmail('wrong@example.com')).toBeNull();
  });

  test('5. savePayment() stores a payment so findPaymentById() returns it', async () => {
    const payment = { id: 'pay_1', customerId: 'cus_1', amount: 1000, status: 'pending' };
    await repo.savePayment(payment);
    expect(await repo.findPaymentById('pay_1')).toEqual(payment);
  });

  test('6. findPaymentsByCustomer() returns only payments for the given customerId', async () => {
    await repo.savePayment({ id: 'pay_1', customerId: 'cus_1', amount: 100 });
    await repo.savePayment({ id: 'pay_2', customerId: 'other', amount: 200 });
    const results = await repo.findPaymentsByCustomer('cus_1');
    expect(results).toHaveLength(1);
    expect(results[0].id).toBe('pay_1');
  });

  test('7. findRefundsByPayment() returns all refunds linked to a payment', async () => {
    const refund = { id: 'ref_1', paymentId: 'pay_1', amount: 50 };
    await repo.saveRefund(refund);
    const results = await repo.findRefundsByPayment('pay_1');
    expect(results[0]).toEqual(refund);
  });

  test('8. clear() empties all stored data', async () => {
    await repo.saveCustomer({ id: 'cus_1', name: 'brinte', email: 'b@b.com' });
    repo.clear();
    expect(await repo.findCustomerById('cus_1')).toBeNull();

    
  });
});