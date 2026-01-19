import express, { Request, Response } from "express";
import { Tickets } from "../models/tickets";
import { NotFoundError } from "@vinayms/common";
const router = express.Router();

router.get("/api/tickets/:id", async (req: Request, res: Response) => {
  const ticket = await Tickets.findById(req.params.id);
  if (!ticket) {
    throw new NotFoundError();
  }

  res.status(200).send(ticket);
});

export { router as ShowTicketRouter };
