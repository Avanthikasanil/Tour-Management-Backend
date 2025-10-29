import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
dotenv.config();
import cors from "cors";
import path from "path";
import authRoutes from "./routes/authRoutes.js";
import tourRoutes from "./routes/tourRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import adminRoutes from "./routes/adminRoutes.js";
import wishlistRoutes from "./routes/wishlistRoutes.js";
import bookingRoutes from "./routes/bookingRoutes.js";
import contactRoutes from "./routes/contactRoute.js";
import reviewRoutes from "./routes/reviewRoutes.js";
import operatorRoutes from "./routes/operatorRoutes.js"



const app = express();

// Serve uploaded images
app.use("/uploads", express.static(path.join(process.cwd(), "uploads")));

// Middleware
app.use(express.json());
// app.use(cors({ origin: "http://localhost:3000", credentials: true }));

app.use(cors({
  origin: "http://localhost:3000",
  credentials: true,
  methods: ["GET", "POST", "PUT", "DELETE"],
  allowedHeaders: ["Content-Type", "Authorization"],
}));


// Routes
app.use("/auth", authRoutes);
app.use("/users/", userRoutes);
app.use("/tours", tourRoutes);
app.use("/admin", adminRoutes);
app.use("/wishlist", wishlistRoutes);
app.use("/bookings", bookingRoutes);
app.use("/contact", contactRoutes);
app.use("/reviews", reviewRoutes);
app.use("/operator", operatorRoutes);

// Test route
app.get("/", (req, res) => res.send("API running"));

// Connect MongoDB and start server
const PORT = process.env.PORT || 4000;
mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log("✅ MongoDB connected");
    app.listen(PORT, () => console.log(`✅ Server running on port ${PORT}`));
  })
  .catch(err => console.error("❌ MongoDB connection error:", err));
