import request from "supertest";
import { MongoMemoryServer } from "mongodb-memory-server";
import mongoose from "mongoose";
import { app } from "../app";

declare global {
  var signin: () => Promise<string[]>;
}

let mongo: MongoMemoryServer;

beforeAll(async () => {
  process.env.JWT_KEY = "sdsc";
  mongo = await MongoMemoryServer.create();
  const mongouri = (await mongo).getUri();

  await mongoose.connect(mongouri, {});
});

beforeEach(async () => {
  if (mongoose.connection.db) {
    const collections = await mongoose.connection.db.collections();

    for (const collection of collections) {
      await collection.deleteMany({});
    }
  }
});

afterAll(async () => {
  if (mongo) {
    await mongo.stop();
  }
  await mongoose.connection.close();
});

global.signin = async () => {
  const response1 = await request(app)
    .post("/api/users/signup")
    .send({
      email: "test@gmail.com",
      password: "asd8ss",
    })
    .expect(201);

  const cookie = response1.get("Set-Cookie");
  if (!cookie) {
    throw new Error("Cookie not set after signup");
  }

  return cookie;
};
