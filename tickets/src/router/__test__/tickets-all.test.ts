import request from "supertest";
import { app } from "../../app";

const createTicket = async () => {
  const response = await request(app)
    .post("/api/tickets")
    .set("Cookie", global.signin())
    .send({
      title: "asda",
      price: 12,
    });
};

it("test the ticket count to be when 3 tickets created", async () => {
  await createTicket();
  await createTicket();
  await createTicket();

  const tickets = await request(app)
    .get("/api/tickets")
    .set("Cookie", global.signin());
  expect(tickets.body.length).toEqual(3);
});
