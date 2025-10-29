import User from "../models/userSchema.js";
import Tour from "../models/tourSchema.js";
import Booking from "../models/bookingSchema.js";

// 📌 Get all tourists (users with role "tourist")
export const getAllUsers = async (req, res) => {
  try {
    // Get all tourists, excluding passwords
    const users = await User.find({ role: "tourist" }).select("-password");

    // Add booking status for each user
    const usersWithBookings = await Promise.all(
      users.map(async (user) => {
        const hasBooking = await Booking.exists({ user: user._id });
        return {
          ...user._doc,
          hasBookedTour: !!hasBooking, // true or false
        };
      })
    );

    res.json(usersWithBookings);
  } catch (err) {
    console.error("Error fetching users:", err);
    res.status(500).json({ error: "Failed to fetch users" });
  }
};

// 📌 Get all operators with package and booking counts
export const getAllOperators = async (req, res) => {
  try {
    const operators = await User.find({ role: "operator" }).select("-password");

    const detailedOperators = await Promise.all(
      operators.map(async (op) => {
        // Find all tours created by this operator
        const operatorTours = await Tour.find({ operator: op._id });
        const packageCount = operatorTours.length;

        // Count all bookings for tours created by this operator
        const tourIds = operatorTours.map((t) => t._id);
        const bookingCount = await Booking.countDocuments({ tour: { $in: tourIds } });

        return {
          ...op.toObject(),
          packageCount,
          bookingCount,
        };
      })
    );

    res.json(detailedOperators);
  } catch (err) {
    console.error("Error fetching operators:", err);
    res.status(500).json({ error: "Failed to fetch operators" });
  }
};

// 📌 Get all packages (created by operators) + bookings count
export const getAllPackages = async (req, res) => {
  try {
    // Find all tours and include operator details
    const tours = await Tour.find().populate("operator", "name email").lean();

    // Add bookings count for each package
    const toursWithBookingCount = await Promise.all(
      tours.map(async (tour) => {
        const count = await Booking.countDocuments({ tour: tour._id });
        return { ...tour, bookingsCount: count };
      })
    );

    res.json(toursWithBookingCount);
  } catch (err) {
    console.error("Error fetching packages:", err);
    res.status(500).json({ error: "Failed to fetch packages" });
  }
};


// 📌 Get summary stats for admin dashboard
export const getStats = async (req, res) => {
  try {
    const touristsCount = await User.countDocuments({ role: "tourist" });
    const operatorsCount = await User.countDocuments({ role: "operator" });
    const packagesCount = await Tour.countDocuments();
    const bookingsCount = await Booking.countDocuments();

    res.json({
      tourists: touristsCount,
      operators: operatorsCount,
      packages: packagesCount,
      bookings: bookingsCount,
    });
  } catch (err) {
    console.error("Error fetching stats:", err);
    res.status(500).json({ error: "Failed to fetch stats" });
  }
};

// 📌 Get all bookings (with user, tour, and operator details)
export const getAllBookings = async (req, res) => {
  try {
    const bookings = await Booking.find()
      .populate("user", "name email")
      .populate({
        path: "tour",
        select: "title operator price",
        populate: {
          path: "operator",
          select: "name email",
        },
      })
      .sort({ createdAt: -1 });

    res.status(200).json(bookings);
  } catch (err) {
    console.error("Error fetching bookings:", err);
    res.status(500).json({ error: "Failed to fetch bookings" });
  }
};
