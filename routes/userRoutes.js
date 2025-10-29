import express from "express";
import { getUserProfile, updateUserProfile } from "../controllers/userController.js";
import { authMiddleware } from "../middleware/authmiddleware.js";
import upload from "../middleware/multer.js"; // ✅ Import multer setup

const router = express.Router();

// ✅ Get user profile
router.get("/profile", authMiddleware, getUserProfile);

// ✅ Update profile (with file upload support)
router.put("/profile", authMiddleware, upload.single("profilePic"), updateUserProfile);

export default router;
