import express from "express";
import { currentUserMiddleware } from "@vinayms/common";
const router = express.Router();

router.get(
  "/api/users/currentUser",
  currentUserMiddleware,
  async (req, res) => {
    res.send({ currentUser: req.currentUser || null });
  }
);

export { router as currentUserRoute };
