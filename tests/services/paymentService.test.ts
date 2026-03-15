import { PaymentService } from '../../src/services/paymentService';

describe('Task 2: PaymentService', () => {
  let service: PaymentService;
  let mockRepo: any;

  beforeEach(() => {
    mockRepo = {
      saveCustomer: jest.fn(),
      findCustomerById: jest.fn(),
      findCustomerByEmail: jest.fn(),
      savePayment: jest.fn(),
      findPaymentById: jest.fn(),
    };
    service = new PaymentService(mockRepo);
  });

  describe('createCustomer', () => {
    test('1. returns a customer with correct name and email', async () => {
      mockRepo.saveCustomer.mockImplementation(c => Promise.resolve(c));
      const res = await service.createCustomer('brinte', 'brinte@gmail.com');
      expect(res.name).toBe('brinte');
      expect(res.email).toBe('brinte@gmail.com');
    });

    test('3. throws "Name is required" when name is empty', async () => {
      await expect(service.createCustomer('', 'brinte@gmail.com')).rejects.toThrow('Name is required');
    });

    test('5. throws "Email already exists" when email is registered twice', async () => {
      mockRepo.findCustomerByEmail.mockResolvedValue({ id: 'cus_1' });
      await expect(service.createCustomer('brinte', 'brinte@gmail.com')).rejects.toThrow('Email already exists');
    });
  });

  describe('createPayment', () => {
    test('6. returns a payment with status "pending"', async () => {
      mockRepo.findCustomerById.mockResolvedValue({ id: 'cus_1' });
      mockRepo.savePayment.mockImplementation(p => Promise.resolve(p));
      const res = await service.createPayment('cus_1', 1000, 'usd');
      expect(res.status).toBe('pending');
    });

    test('9. throws "Invalid amount" when amount is 0', async () => {
        mockRepo.findCustomerById.mockResolvedValue({ id: 'cus_1', name: 'brinte' });
        await expect(service.createPayment('cus_1', 0, 'usd')).rejects.toThrow('Invalid amount');
      });
  });
});