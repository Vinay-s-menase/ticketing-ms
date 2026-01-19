import request from "supertest";
import { app } from "../../app";
import mongoose from "mongoose";
import { Orders } from "../../models/order";
import { stripe } from "../../stripe";
import { Payment } from "../../models/payment";
import { OrderStatus } from "@vinayms/common";

// jest.mock("../../stripe");

it("should throw 404 if order doesn't exists", async () => {
  const response = await request(app)
    .post("/api/payments")
    .set("Cookie", global.signin())
    .send({
      token: "asdas",
      orderId: new mongoose.Types.ObjectId().toHexString(),
    })
    .expect(400);
});

it("should throw 401 if wrong user provided ", async () => {
  const order = Orders.build({
    id: new mongoose.Types.ObjectId().toHexString(),
    userId: new mongoose.Types.ObjectId().toHexString(),
    price: 38,
    status: OrderStatus.Created,
    version: 0,
  });
  await order.save();

  const response = await request(app)
    .post("/api/payments")
    .set("Cookie", global.signin())
    .send({
      token: "asdas",
      orderId: order.id,
    })
    .expect(400);
});

it("should throw 400 for cancelled order ", async () => {
  const userId = new mongoose.Types.ObjectId().toHexString();
  const order = Orders.build({
    id: new mongoose.Types.ObjectId().toHexString(),
    userId,
    price: 38,
    status: OrderStatus.Cancelled,
    version: 0,
  });
  await order.save();

  const response = await request(app)
    .post("/api/payments")
    .set("Cookie", global.signin(userId))
    .send({
      token: "asdas",
      orderId: order.id,
    })
    .expect(400);
});

it("successfully return 200 status ", async () => {
  const userId = new mongoose.Types.ObjectId().toHexString();
  const price = 38;
  const order = Orders.build({
    id: new mongoose.Types.ObjectId().toHexString(),
    userId,
    price: 38,
    status: OrderStatus.Created,
    version: 0,
  });
  await order.save();

  const response = await request(app)
    .post("/api/payments")
    .set("Cookie", global.signin(userId))
    .send({
      token: "tok_visa",
      orderId: order.id,
    })
    .expect(201);

  //   const res = (stripe.charges.create as jest.Mock).mock.calls[0][0];
  //   expect(res.source).toEqual("tok_visa");
  //   expect(res.amount).toEqual(38 * 100);
  //   expect(res.currency).toEqual("usd");

  const stripeCharges = stripe.charges.list({ limit: 3 });

  const stripeCharge = (await stripeCharges).data.find(
    (strp) => strp.amount === price * 100
  );

  expect(stripeCharge).toBeDefined();

  expect(stripeCharge?.currency).toEqual("usd");

  const payment = await Payment.findOne({
    orderId: order.id,
    stripeId: stripeCharge?.id,
  });

  expect(payment).not.toBeNull();
});
