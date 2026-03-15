import request from 'supertest';
import app from '../../src/app';
// Import the service so we can spy on it for the 500 error test
import { PaymentService } from '../../src/services/paymentService';

describe('Task 4 & 5: Payment Routes', () => {
  let service: any;

  beforeEach(() => {
    // Access the service instance used by the app to allow spying
    // Note: If you instantiated the service inside your routes file, 
    // you may need to export the service instance from there.
  });

  // 1. Task 4: Successful Creation
  test('POST /payments/customers returns 201 Created', async () => {
    const response = await request(app)
      .post('/payments/customers')
      .send({ name: 'brinte', email: 'brinte@example.com' });
    
    expect(response.status).toBe(201);
    expect(response.body.name).toBe('brinte');
  });

  // 2. Task 5: Edge Case - Resource Not Found
  test('GET /payments/:id returns 404 when payment id is unknown', async () => {
    const response = await request(app).get('/payments/pay_unknown');
    
    expect(response.status).toBe(404);
    expect(response.body.error).toBe('Payment not found');
  });

  // 3. Task 5: Security - No Leaking Internal Errors
  test('POST /payments returns 500 when service throws unexpectedly', async () => {
    // We mock the implementation to simulate a crash (e.g., DB down)
    const serviceSpy = jest.spyOn(PaymentService.prototype, 'createPayment')
      .mockImplementationOnce(() => {
        throw new Error('Database connection failed');
      });

    const response = await request(app)
      .post('/payments')
      .send({ customerId: 'cus_1', amount: 100, currency: 'usd' });

    expect(response.status).toBe(500);
    expect(response.body.error).toBe('Something went wrong'); // Matches Task 5 security rule
    
    serviceSpy.mockRestore(); // Clean up the spy
  });
});