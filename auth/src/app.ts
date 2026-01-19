import express from "express";
import { json } from "body-parser";
import { currentUserRoute } from "./routes/current-user";
import { signinRoute } from "./routes/signin";
import { signoutRoute } from "./routes/signout";
import { signupRoute } from "./routes/signup";
import mongoose from "mongoose";
import cookieSession from "cookie-session";
import { ErrorHanler, NotFoundError } from "@vinayms/common";

const app = express();

app.use(json());
app.set("trust proxy", true);
app.use(
  cookieSession({
    signed: false,
    secure: process.env.NODE_ENV !== "test",
  })
);

app.use(currentUserRoute);
app.use(signinRoute);
app.use(signoutRoute);
app.use(signupRoute);

app.use(async () => {
  throw new NotFoundError();
});

app.use(ErrorHanler);

export { app };
