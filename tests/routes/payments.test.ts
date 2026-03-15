import request from "supertest";
import app from "../../src/app";
import { PaymentService } from "../../src/services/paymentService";

describe("Task 4 & 5: Payment Routes", () => {
  let service: any;

  beforeEach(() => {});

  test("POST /payments/customers returns 201 Created", async () => {
    const response = await request(app)
      .post("/payments/customers")
      .send({ name: "brinte", email: "brinte@gmail.com" });

    expect(response.status).toBe(201);
    expect(response.body.name).toBe("brinte");
  });

  test("GET /payments/:id returns 404 when payment id is unknown", async () => {
    const response = await request(app).get("/payments/pay_unknown");

    expect(response.status).toBe(404);
    expect(response.body.error).toBe("Payment not found");
  });

  test("POST /payments returns 500 when service throws unexpectedly", async () => {
    const serviceSpy = jest
      .spyOn(PaymentService.prototype, "createPayment")
      .mockImplementationOnce(() => {
        throw new Error("Database connection failed");
      });

    const response = await request(app)
      .post("/payments")
      .send({ customerId: "cus_1", amount: 100, currency: "usd" });

    expect(response.status).toBe(500);
    expect(response.body.error).toBe("Something went wrong");

    serviceSpy.mockRestore();
  });
});
