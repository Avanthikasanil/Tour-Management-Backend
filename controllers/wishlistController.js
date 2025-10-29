import Wishlist from "../models/wishlistSchema.js";

// Add to wishlist
export const addToWishlist = async (req, res) => {
  try {
    const { tourId } = req.body;
    const userId = req.user.id;

    // ✅ Just check if this user already has this tour
    const exists = await Wishlist.findOne({ user: userId, tour: tourId });
    if (exists) {
      return res.status(400).json({ message: "Tour already in wishlist ❌" });
    }

    // ✅ Otherwise, add it
    await Wishlist.create({ user: userId, tour: tourId });

    return res.status(201).json({ message: "✅ Tour added to wishlist" });
  } catch (err) {
    console.error("Add wishlist error:", err);
    res.status(500).json({ message: "Server error ❌" });
  }
};


// ✅ Remove from wishlist
export const removeFromWishlist = async (req, res) => {
  try {
    const { tourId } = req.body;
    const userId = req.user.id;

    if (!tourId) {
      return res.status(400).json({ message: "Tour ID is required" });
    }

    const removed = await Wishlist.findOneAndDelete({ user: userId, tour: tourId });
    if (!removed) {
      return res.status(404).json({ message: "❌ Tour not found in wishlist" });
    }

    return res.status(200).json({ message: "✅ Tour removed from wishlist" });
  } catch (err) {
    console.error("Remove wishlist error:", err);
    res.status(500).json({ message: "Server error ❌" });
  }
};


// ✅ Get user wishlist
export const getUserWishlist = async (req, res) => {
  try {
    const userId = req.user.id;
    const wishlist = await Wishlist.find({ user: userId }).populate("tour");

    return res.status(200).json(wishlist);
  } catch (err) {
    console.error("Get wishlist error:", err);
    res.status(500).json({ message: "Server error ❌" });
  }
};

// ✅ Admin: get all wishlists
export const getAllWishlists = async (req, res) => {
  try {
    const all = await Wishlist.find().populate("user").populate("tour");
    return res.status(200).json(all);
  } catch (err) {
    console.error("Get all wishlists error:", err);
    res.status(500).json({ message: "Server error ❌" });
  }
};
