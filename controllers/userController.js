import User from "../models/userSchema.js";
import path from "path";
import fs from "fs";


/* ------------------- 👤 Get User Profile ------------------- */
export const getUserProfile = async (req, res) => {
  try {
    // req.user is already attached by authMiddleware
    res.status(200).json(req.user);
  } catch (error) {
    console.error("Error fetching user profile:", error);
    res.status(500).json({ message: "Failed to fetch profile" });
  }
};


// ✅ Update profile with image upload
export const updateUserProfile = async (req, res) => {
  try {
    const { name, email, phone, location } = req.body;

    // Find the current user
    const user = await User.findById(req.user._id);
    if (!user) return res.status(404).json({ message: "User not found" });

    // Update basic fields
    if (name) user.name = name;
    if (email) user.email = email;
    if (phone) user.phone = phone;
    if (location) user.location = location;

    // ✅ Handle uploaded image (from multer)
    if (req.file) {
      // Optional: delete old profile picture
      if (user.profilePic && user.profilePic !== "/uploads/default.webp") {
        const oldPath = path.join("public", user.profilePic);
        if (fs.existsSync(oldPath)) fs.unlinkSync(oldPath);
      }

      // user.profilePic = `/uploads/${req.file.filename}`;
      user.profilePic = req.file.filename;

    }

    const updatedUser = await user.save();
    res.status(200).json(updatedUser);
  } catch (error) {
    console.error("Error updating profile:", error);
    res.status(500).json({ message: "Failed to update profile" });
  }
};