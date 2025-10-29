import express from "express";
import { authMiddleware } from "../middleware/authmiddleware.js"; // ✅ use correct name
import { createBooking, getUserBookings, cancelBooking } from "../controllers/bookingController.js";

const router = express.Router();

router.post("/", authMiddleware, createBooking);
router.get("/my", authMiddleware, getUserBookings);
router.delete("/:id", authMiddleware, cancelBooking); 

export default router;
