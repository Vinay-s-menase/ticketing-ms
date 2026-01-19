import request from "supertest";
import { app } from "../../app";
import { Tickets } from "../../models/tickets";
import { natsWrapper } from "../../natsWrapper";

it("test api/tickets to be exists", async () => {
  const response = await request(app).post("/api/tickets").send({});
  expect(response.status).not.toEqual(404);
});

it("test authentication of user before proceed", async () => {
  await request(app).post("/api/tickets").send({}).expect(400);
});

it("successfully authenicate user and give 200 status", async () => {
  const response = await request(app)
    .post("/api/tickets")
    .set("Cookie", global.signin())
    .send({
      title: "asda",
      price: 12,
    });

  expect(response.status).toEqual(201);
});

it("validate title in body", async () => {
  await request(app)
    .post("/api/tickets")
    .set("Cookie", global.signin())
    .send({
      title: "",
      price: 10,
    })
    .expect(400);

  await request(app)
    .post("/api/tickets")
    .set("Cookie", global.signin())
    .send({
      price: 10,
    })
    .expect(400);
});

it("validate title in body", async () => {
  await request(app)
    .post("/api/tickets")
    .set("Cookie", global.signin())
    .send({
      title: "awdad",
      price: -10,
    })
    .expect(400);

  await request(app)
    .post("/api/tickets")
    .set("Cookie", global.signin())
    .send({
      title: "aasda",
    })
    .expect(400);
});

it("Check tickets inserted successfully in the db", async () => {
  let tickets = await Tickets.find({});
  expect(tickets.length).toEqual(0);
  const tempTitle = "asda";
  const response = await request(app)
    .post("/api/tickets")
    .set("Cookie", global.signin())
    .send({
      title: tempTitle,
      price: 12,
    })
    .expect(201);
  tickets = await Tickets.find({});
  expect(tickets.length).toEqual(1);
  expect(response.body.title).toEqual(tempTitle);
});

it("Publish event", async () => {
  let tickets = await Tickets.find({});
  expect(tickets.length).toEqual(0);
  const tempTitle = "asda";
  const response = await request(app)
    .post("/api/tickets")
    .set("Cookie", global.signin())
    .send({
      title: tempTitle,
      price: 12,
    })
    .expect(201);
  tickets = await Tickets.find({});
  expect(tickets.length).toEqual(1);
  expect(natsWrapper.client.publish).toHaveBeenCalled();
});
