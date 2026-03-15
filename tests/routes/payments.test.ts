import request from 'supertest';
import app from '../../src/app';

describe('Task 4: Payment Routes', () => {
  test('POST /payments/customers returns 201 Created', async () => {
    const response = await request(app)
      .post('/payments/customers')
      .send({ name: 'brinte', email: 'brinte@example.com' });
    
    expect(response.status).toBe(201);
  });
});