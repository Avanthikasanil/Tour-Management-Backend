import express from "express";
import { authMiddleware } from "../middleware/authmiddleware.js";
import {
  getOperatorBookings,
  getOperatorReviews,
} from "../controllers/operatorController.js";

const router = express.Router();

// 👇 Protected operator endpoints
router.get("/bookings", authMiddleware, getOperatorBookings);
router.get("/reviews", authMiddleware, getOperatorReviews);

export default router;
