import Booking from "../models/bookingSchema.js";
import Review from "../models/reviewSchema.js";
import Tour from "../models/tourSchema.js";

// ✅ Get all bookings for tours added by this operator
export const getOperatorBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({ operator: req.user._id })
      .populate("tour", "destination packageType price")
      .populate("user", "name email");

    res.status(200).json(bookings);
  } catch (err) {
    console.error("Error fetching operator bookings:", err);
    res.status(500).json({ error: "Error fetching operator bookings" });
  }
};



// ✅ Get all reviews for tours added by this operator
export const getOperatorReviews = async (req, res) => {
  try {
    // Find all tours by this operator
    const operatorTours = await Tour.find({ operator: req.user._id });

    if (!operatorTours.length) {
      return res.json([]); // No tours → No reviews
    }

    const tourIds = operatorTours.map((t) => t._id);

    // Fetch all reviews for these tours
    const reviews = await Review.find({ tour: { $in: tourIds } })
      .populate("tour", "title")
      .populate("user", "name");

    const formatted = reviews.map((r) => ({
      _id: r._id,
      tourName: r.tour?.title || "Unknown Tour",
      reviewerName: r.user?.name || "Anonymous",
      rating: r.rating,
      comment: r.comment,
      date: r.createdAt,
    }));

    res.json(formatted);
  } catch (err) {
    console.error("Error fetching operator reviews:", err);
    res.status(500).json({ error: "Failed to load reviews" });
  }
};
