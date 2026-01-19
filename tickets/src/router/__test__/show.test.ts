import request from "supertest";
import { app } from "../../app";
import { Tickets } from "../../models/tickets";
import mongoose from "mongoose";

it("test api/tickets/id to be failed", async () => {
  const id = new mongoose.Types.ObjectId().toHexString();
  const response = await request(app).get(`/api/tickets/${id}`);
  expect(response.status).toEqual(400);
});

it("successfully authenicate user and give 200 status", async () => {
  const response = await request(app)
    .post("/api/tickets")
    .set("Cookie", global.signin())
    .send({
      title: "asda",
      price: 12,
    });

  const ticketResponse = await request(app)
    .get(`/api/tickets/${response.body.id}`)
    .set("Cookie", global.signin());

  expect(ticketResponse.body.title).toEqual("asda");
  expect(ticketResponse.body.price).toEqual(12);
});
