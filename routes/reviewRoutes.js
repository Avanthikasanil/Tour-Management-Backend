import express from "express";
import { addReview, getReviewsByTourId, getAllReviews } from "../controllers/reviewController.js";
import { authMiddleware } from "../middleware/authmiddleware.js"; // adjust if named protect

const router = express.Router();

router.get("/all", getAllReviews); // must come first
router.get("/:tourId", getReviewsByTourId);
router.post("/", authMiddleware, addReview);



export default router;
