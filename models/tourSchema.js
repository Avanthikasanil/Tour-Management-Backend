import mongoose from "mongoose";

const tourSchema = new mongoose.Schema(
  {
    destination: { type: String, required: true },
    duration: { type: String, required: true },
    packageType: { type: String, required: true },
    description: { type: String, required: true },
    itinerary: { type: String, required: true },
    highlights: { type: String, required: true },
    activities: { type: String, required: true },
    price: { type: Number, required: true },
    availability: { type: String, required: true },
    inclusions: [String],
    exclusions: [String],
    meetingPoint: { type: String },
    mainImage: { type: String, required: true },
    moreImages: [String],
    operator: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },

    // ✅ Instead of embedding:
    bookings: [{ type: mongoose.Schema.Types.ObjectId, ref: "Booking" }],
    reviews: [{ type: mongoose.Schema.Types.ObjectId, ref: "Review" }],
  },
  { timestamps: true }
);

const Tour = mongoose.model("Tour", tourSchema);
export default Tour;
