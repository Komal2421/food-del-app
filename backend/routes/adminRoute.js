import express from "express";
import { getStats } from "../controllers/statsController.js";
import { authMiddleware, adminOnly } from "../middleware/auth.js";

const adminRouter = express.Router();

adminRouter.get("/stats", authMiddleware, adminOnly, getStats);

export default adminRouter;
