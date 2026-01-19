import request from "supertest";
import { app } from "../../app";
import { Tickets } from "../../models/tickets";
import mongoose from "mongoose";
import { natsWrapper } from "../../natsWrapper";
it("Different user create and update error", async () => {
  const response = await request(app)
    .post("/api/tickets")
    .set("Cookie", global.signin())
    .send({
      title: "asda",
      price: 12,
    });

  const ticketResponse = await request(app)
    .patch(`/api/tickets/${response.body.id}`)
    .set("Cookie", global.signin())
    .send({
      title: "asdaasd",
      price: 1233,
    })
    .expect(400);
});

it("successfully authenicate user and give 200 status", async () => {
  const cookie = global.signin();
  const response = await request(app)
    .post("/api/tickets")
    .set("Cookie", cookie)
    .send({
      title: "asda",
      price: 12,
    });

  const updateResponse = await request(app)
    .patch(`/api/tickets/${response.body.id}`)
    .set("Cookie", cookie)
    .send({
      title: "asdaasd",
      price: 1233,
    })
    .expect(200);

  const ticketResponse = await request(app)
    .get(`/api/tickets/${response.body.id}`)
    .set("Cookie", cookie);

  expect(ticketResponse.body.title).toEqual("asdaasd");
  expect(ticketResponse.body.price).toEqual(1233);
});

it("publish an event", async () => {
  const cookie = global.signin();
  const response = await request(app)
    .post("/api/tickets")
    .set("Cookie", cookie)
    .send({
      title: "asda",
      price: 12,
    });

  const updateResponse = await request(app)
    .patch(`/api/tickets/${response.body.id}`)
    .set("Cookie", cookie)
    .send({
      title: "asdaasd",
      price: 1233,
    })
    .expect(200);

  expect(natsWrapper.client.publish).toHaveBeenCalled();
});
