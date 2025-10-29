import express from "express";
import { getAllUsers, getAllOperators, getAllPackages, getStats, getAllBookings } from "../controllers/adminController.js";

const router = express.Router();

router.get("/users", getAllUsers);
router.get("/operators", getAllOperators);
router.get("/packages", getAllPackages);
router.get("/stats", getStats);
router.get("/bookings", getAllBookings);

export default router;
