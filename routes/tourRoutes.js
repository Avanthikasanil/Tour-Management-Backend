import express from "express";
import {
  addTour,
  getTours,
  getTourById,
  deleteTour,
  updateTour,
  getAllTours,
  getPublicTourById,
  getDestinations,
  filterTours,
} from "../controllers/tourController.js";

import multerMiddleware from "../middleware/multer.js"; // your existing multer setup
import { authMiddleware } from "../middleware/authmiddleware.js";

const router = express.Router();

/* ------------------- 👩‍💻 Tourist Public Routes ------------------- */

// List all public tours
router.get("/public/all", getAllTours);

// Get single public tour by ID
router.get("/public/:id", getPublicTourById);

// Filtering helpers
router.get("/destinations", getDestinations);
router.get("/filter", filterTours);

/* ------------------- 👨‍💼 Operator Protected Routes ------------------- */

// Add new tour (1 main image + multiple more images)
router.post("/addTour", authMiddleware, multerMiddleware.array("images", 10), addTour);


// Get all tours of logged-in operator
router.get("/", authMiddleware, getTours);

// Get single tour (only operator’s own)
router.get("/:id", authMiddleware, getTourById);

// Update a tour (only owner, support multiple images)
router.put(
  "/:id",
  authMiddleware,
  multerMiddleware.array("images", 10),
  updateTour
);

// Delete a tour (only owner)
router.delete("/:id", authMiddleware, deleteTour);

export default router;
