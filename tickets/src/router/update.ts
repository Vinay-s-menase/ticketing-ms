import express, { Request, Response } from "express";
import { Tickets } from "../models/tickets";
import { NotAuthorized, NotFoundError } from "@vinayms/common";
import { TicketUpdatedPublisher } from "../events/publisher/ticket-updated-publisher";
import { natsWrapper } from "../natsWrapper";
const router = express.Router();

router.patch("/api/tickets/:id", async (req: Request, res: Response) => {
  const ticket = await Tickets.findById(req.params.id);
  if (!ticket) {
    throw new NotFoundError();
  }

  if (ticket.userId !== req.currentUser!.id) {
    throw new NotAuthorized();
  }

  ticket.set({
    title: req.body.title,
    price: req.body.price,
  });

  await ticket.save();
  await new TicketUpdatedPublisher(natsWrapper.client).publish({
    id: ticket?.id,
    title: ticket.title,
    price: ticket.price,
    userId: ticket.userId,
    version: ticket.version,
  });

  res.status(200).send(ticket);
});

export { router as updateTicketRouter };
