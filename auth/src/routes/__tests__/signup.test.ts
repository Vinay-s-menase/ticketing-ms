import request from "supertest";
import { app } from "../../app";
it("Testing signup route for 201 status code", async () => {
  await request(app)
    .post("/api/users/signup")
    .send({
      email: "jaus@test.com",
      password: "asda,",
    })
    .expect(201);
});

it("Return 400 status code", async () => {
  await request(app)
    .post("/api/users/signup")
    .send({
      email: "jaus@test.com",
      password: "asd",
    })
    .expect(400);
});

it("Empty email and password", async () => {
  await request(app)
    .post("/api/users/signup")
    .send({
      email: "jaus@test.com",
    })
    .expect(400);
  await request(app)
    .post("/api/users/signup")
    .send({
      password: "asda,",
    })
    .expect(400);
});

it("Duplicate user check", async () => {
  await request(app)
    .post("/api/users/signup")
    .send({
      email: "jaus@test.com",
      password: "asdasd",
    })
    .expect(201);
  await request(app)
    .post("/api/users/signup")
    .send({
      email: "jaus@test.com",
      password: "asdasd",
    })
    .expect(400);
});

it("Set cookie after user signup", async () => {
  const response = await request(app)
    .post("/api/users/signup")
    .send({
      email: "jaus@test.com",
      password: "asdasd",
    })
    .expect(201);
  expect(response.get("Set-Cookie")).toBeDefined();
});
