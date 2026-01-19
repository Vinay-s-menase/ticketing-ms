import express from "express";
import { json } from "body-parser";

import mongoose from "mongoose";
import cookieSession from "cookie-session";
import {
  currentUserMiddleware,
  ErrorHanler,
  NotFoundError,
} from "@vinayms/common";
import { createTicketRouter } from "./router/new";
import { ShowTicketRouter } from "./router/show";
import { getAllTicketsRouter } from "./router/tickets-all";
import { updateTicketRouter } from "./router/update";

const app = express();

app.use(json());
app.set("trust proxy", true);
app.use(
  cookieSession({
    signed: false,
    secure: process.env.NODE_ENV !== "test",
  })
);
app.use(currentUserMiddleware);

app.use(createTicketRouter);
app.use(ShowTicketRouter);
app.use(getAllTicketsRouter);
app.use(updateTicketRouter);

app.use(async () => {
  throw new NotFoundError();
});

app.use(ErrorHanler);

export { app };
