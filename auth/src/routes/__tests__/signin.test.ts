import request from "supertest";
import { app } from "../../app";

it("Test sign in route with wrong email", async () => {
  await request(app)
    .post("/api/users/signin")
    .send({
      email: "test@gmail.com",
      password: "asd8ss",
    })
    .expect(400);
});

it("Test sign in route with incorrect credentials ", async () => {
  await request(app)
    .post("/api/users/signup")
    .send({
      email: "test@gmail.com",
      password: "asd8ss",
    })
    .expect(201);
  await request(app)
    .post("/api/users/signin")
    .send({
      email: "test1@gmail.com",
      password: "asd8ss",
    })
    .expect(400);
});

it("Test sign in route with incorrect password ", async () => {
  await request(app)
    .post("/api/users/signup")
    .send({
      email: "test@gmail.com",
      password: "asd8ss",
    })
    .expect(201);
  await request(app)
    .post("/api/users/signin")
    .send({
      email: "test@gmail.com",
      password: "asd8ss11",
    })
    .expect(400);
});

it("Test sign in route with incorrect password ", async () => {
  await request(app)
    .post("/api/users/signup")
    .send({
      email: "test@gmail.com",
      password: "asd8ss",
    })
    .expect(201);
  const response = await request(app)
    .post("/api/users/signin")
    .send({
      email: "test@gmail.com",
      password: "asd8ss",
    })
    .expect(200);

  expect(response.get("Set-Cookie")).toBeDefined();
});
