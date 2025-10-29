import express from "express";
import {
  addToWishlist,
  removeFromWishlist,
  getUserWishlist,
  getAllWishlists,
} from "../controllers/wishlistController.js";
import { authMiddleware, isAdmin } from "../middleware/authmiddleware.js";

const router = express.Router();

// Tourist routes
router.post("/add", authMiddleware, addToWishlist);
router.post("/remove", authMiddleware, removeFromWishlist);
router.get("/my", authMiddleware, getUserWishlist);

// Admin route
router.get("/all", authMiddleware, isAdmin, getAllWishlists);

export default router;
