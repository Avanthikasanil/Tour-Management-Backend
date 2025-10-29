
// import mongoose from "mongoose";

// const bookingSchema = new mongoose.Schema(
//   {
//     user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
//     tour: { type: mongoose.Schema.Types.ObjectId, ref: "Tour", required: true },
//     date: { type: Date, required: true },
//     people: { type: Number, required: true },
//     paymentMethod: { type: String, default: "card" },
//     paymentStatus: { type: String, enum: ["Pending", "Paid", "Cancelled"], default: "Pending" },
//     amount: { type: Number, required: true },
//   },
//   { timestamps: true }
// );

// export default mongoose.model("Booking", bookingSchema);
import mongoose from "mongoose";

const bookingSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true }, // tourist
    tour: { type: mongoose.Schema.Types.ObjectId, ref: "Tour", required: true },
    operator: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true }, // ✅ operator who owns the tour
    date: { type: Date, required: true },
    people: { type: Number, required: true },
    paymentMethod: { type: String, default: "card" },
    paymentStatus: { type: String, enum: ["Pending", "Paid", "Cancelled"], default: "Pending" },
    amount: { type: Number, required: true },
  },
  { timestamps: true }
);

export default mongoose.model("Booking", bookingSchema);
