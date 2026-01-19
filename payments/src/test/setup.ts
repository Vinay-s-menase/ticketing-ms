import { MongoMemoryServer } from "mongodb-memory-server";
import mongoose from "mongoose";
import jwt from "jsonwebtoken";
declare global {
  var signin: (id?: string) => string[];
}

jest.mock("../natsWrapper");

let mongo: MongoMemoryServer;
// process.env.STRIPE_SECRET =
//   "sk_test_51SpQck3P7kFlbVnpaZnIh9O7CBrcPUDxgKFWdo9k7DO7NnCwDoobw2u4OOTjaY3PEDWHdiqCU1Gu0IGjxeCnZJio0076nyV7EP";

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

global.signin = (id?: string) => {
  const payload = {
    id: id || new mongoose.Types.ObjectId().toHexString(),
    email: "test@gmail.com",
  };

  const jwtResult = jwt.sign(payload, process.env.JWT_KEY!);

  const session = { jwt: jwtResult };

  const sessionJson = JSON.stringify(session);
  const base64 = Buffer.from(sessionJson).toString("base64");

  return [`session=${base64}`];
};
