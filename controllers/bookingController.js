import Booking from "../models/bookingSchema.js";
import Tour from "../models/tourSchema.js";
import User from "../models/userSchema.js";
import { sendEmail } from "../src/utils/mailer.js";

export const createBooking = async (req, res) => {
  try {
    const { tourId, date, people, paymentMethod, paymentStatus } = req.body;

    // Validate required fields
    if (!tourId || !date || !people) {
      return res.status(400).json({ error: "Missing required fields" });
    }

    // Fetch tour & operator
    const tour = await Tour.findById(tourId).populate("operator", "_id name email");
    if (!tour) return res.status(404).json({ error: "Tour not found" });

    // Fetch user
    const user = await User.findById(req.user._id);
    if (!user) return res.status(404).json({ error: "User not found" });

    // Create booking
    const booking = await Booking.create({
      user: user._id,
      tour: tour._id,
      operator: tour.operator?._id,
      date,
      people,
      paymentMethod: paymentMethod || "card",
      paymentStatus: paymentStatus || "Paid",
      amount: (tour.price || 0) * people,
    });

    // Add booking to tour
    if (tour.bookings) {
      tour.bookings.push(booking._id);
      await tour.save();
    }

    // Send email to user (non-blocking)
    if (user.email) {
      console.log("Sending email to user:", user.email);
      sendEmail({
        to: user.email,
        subject: "🎉 Booking Confirmation",
        html: `
          <h2>Booking Confirmed!</h2>
          <p>Hello ${user.name || "Traveller"},</p>
          <p>Your booking for <strong>${tour.destination}</strong> on <strong>${new Date(date).toLocaleDateString("en-GB")}</strong> is confirmed.</p>
          <p>👥 People: ${people}</p>
          <p>💰 Total: ₹${(tour.price || 0) * people}</p>
          <p>Thank you for booking with us!</p>
        `,
      }).catch(err => console.error("❌ User email failed:", err));
    }

    // Send email to operator (non-blocking)
    if (tour.operator?.email) {
      console.log("Sending email to operator:", tour.operator.email);
      sendEmail({
        to: tour.operator.email,
        subject: "📢 New Booking Received",
        html: `
          <h2>New Booking Alert!</h2>
          <p>${user.name} booked <strong>${tour.destination}</strong> on <strong>${new Date(date).toLocaleDateString("en-GB")}</strong>.</p>
          <p>👥 People: ${people}</p>
          <p>💰 Total: ₹${(tour.price || 0) * people}</p>
        `,
      }).catch(err => console.error("❌ Operator email failed:", err));
    }

    res.status(201).json({ message: "Booking created successfully", booking });

  } catch (err) {
    console.error("❌ Booking creation error:", err);
    res.status(500).json({ error: "Booking failed", details: err.message });
  }
};

// GET user bookings
export const getUserBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({ user: req.user._id })
      .populate({ path: "tour", select: "destination duration price mainImage" })
      .sort({ createdAt: -1 });
    res.status(200).json(bookings);
  } catch (err) {
    console.error("❌ Error fetching bookings:", err);
    res.status(500).json({ error: "Failed to fetch bookings", details: err.message });
  }
};

// Cancel booking
export const cancelBooking = async (req, res) => {
  try {
    const booking = await Booking.findOne({ _id: req.params.id, user: req.user._id });
    if (!booking) return res.status(404).json({ message: "Booking not found" });
    await Booking.deleteOne({ _id: req.params.id });
    res.status(200).json({ message: "Booking cancelled successfully" });
  } catch (err) {
    console.error("❌ Cancel booking error:", err);
    res.status(500).json({ message: "Failed to cancel booking" });
  }
};
