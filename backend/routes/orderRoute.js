import express from "express";
import {
  placeOrder,
  userOrders,
  listOrders,
  updateStatus,
} from "../controllers/orderController.js";
import { authMiddleware, adminOnly } from "../middleware/auth.js";

const orderRouter = express.Router();

orderRouter.post("/place", authMiddleware, placeOrder);
orderRouter.post("/userorders", authMiddleware, userOrders);
orderRouter.get("/list", authMiddleware, adminOnly, listOrders);
orderRouter.post("/status", authMiddleware, adminOnly, updateStatus);

export default orderRouter;
