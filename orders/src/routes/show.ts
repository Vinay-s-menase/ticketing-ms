import express, { Request, Response } from "express";
import { RequiredAuth, NotFoundError, NotAuthorized } from "@vinayms/common";
import { Order } from "../models/order";

const router = express.Router();

router.get(
  "/api/orders/:orderId",
  RequiredAuth,
  async (req: Request, res: Response) => {
    const order = await Order.findById(req.params.orderId).populate("ticket");

    if (!order) {
      throw new NotFoundError();
    }
    if (order.userId !== req.currentUser!.id) {
      throw new NotAuthorized();
    }

    res.send(order);
  }
);

export { router as showOrderRouter };
