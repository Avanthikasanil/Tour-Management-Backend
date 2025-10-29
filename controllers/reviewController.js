import Review from "../models/reviewSchema.js";
import Tour from "../models/tourSchema.js";

// Add review
export const addReview = async (req, res) => {
  try {
    const { tourId, rating, comment } = req.body;

    const tour = await Tour.findById(tourId);
    if (!tour) return res.status(404).json({ error: "Tour not found" });

    // Prevent duplicate review
    const existing = await Review.findOne({ tour: tourId, user: req.user._id });
    if (existing) return res.status(400).json({ error: "You already reviewed this tour" });

    const review = await Review.create({
      user: req.user._id,
      tour: tourId,
      rating,
      comment,
    });

    // Add review reference to tour
   tour.reviews.push(review._id);
await tour.save();


    res.status(201).json(review);
  } catch (err) {
    res.status(500).json({ error: "Failed to add review", details: err.message });
  }
};


export const getReviewsByTourId = async (req, res) => {
  try {
    const reviews = await Review.find({ tour: req.params.tourId })
      .populate("user", "name profilePic")
      .lean();

    console.log("Reviews with user:", reviews);

    const formatted = reviews.map((r) => {
      let profilePic = null;

      if (r.user?.profilePic) {
        if (r.user.profilePic.startsWith("http")) {
          profilePic = r.user.profilePic;
        } else if (r.user.profilePic.startsWith("/uploads/")) {
          // remove duplicate /uploads/ if present
          const cleaned = r.user.profilePic.replace(/^\/uploads\//, "");
          profilePic = `http://localhost:4000/uploads/${cleaned}`;
        } else {
          // add /uploads/ if missing
          profilePic = `http://localhost:4000/uploads/${r.user.profilePic}`;
        }
      }

      return {
        ...r,
        user: r.user
          ? {
              ...r.user,
              profilePic,
            }
          : null,
      };
    });

    res.json(formatted);
  } catch (error) {
    console.error("❌ Error fetching reviews:", error);
    res.status(500).json({ message: "Failed to load reviews" });
  }
};


// GET /reviews/all
export const getAllReviews = async (req, res) => {
  try {
    const reviews = await Review.find()
      .populate("user", "name profilePic") // get only name and profilePic
      .populate("tour", "name")            // get tour name
      .sort({ createdAt: -1 })
      .lean(); // plain JS objects

    // Normalize profilePic URLs
    const formatted = reviews.map(r => {
      let profilePic = "/avatar.png"; // default

      if (r.user?.profilePic) {
        const cleaned = r.user.profilePic.replace(/^\/?uploads\//, "");
        profilePic = `http://localhost:4000/uploads/${cleaned}`;
      }

      return {
        ...r,
        user: {
          ...r.user,
          profilePic,
        },
        tour: r.tour || { name: "Unknown Tour" },
      };
    });

    res.status(200).json(formatted);
  } catch (error) {
    console.error("Error fetching all reviews:", error);
    res.status(500).json({ message: "Failed to fetch all reviews" });
  }
};
