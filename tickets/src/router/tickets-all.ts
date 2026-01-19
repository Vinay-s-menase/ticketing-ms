import express, { Request, Response } from "express";
import { Tickets } from "../models/tickets";

const router = express.Router();

router.get("/api/tickets", async (req: Request, res: Response) => {
  const ticket = await Tickets.find({});

  res.status(200).send(ticket);
});

export { router as getAllTicketsRouter };
