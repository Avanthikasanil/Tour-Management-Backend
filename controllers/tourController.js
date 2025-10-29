import Tour from "../models/tourSchema.js";

/* ------------------- 👨‍💼 Operator Routes ------------------- */

// Add new tour
export const addTour = async (req, res) => {
  try {
    if (!req.files || req.files.length === 0) {
      return res.status(400).json({ message: "At least one image is required" });
    }

    const {
      destination,
      duration,
      packageType,
      description,
      itinerary,
      highlights,
      activities,
      price,
      availability,
      inclusions,
      exclusions,
      meetingPoint,
    } = req.body;

    // Basic validation
    if (!destination || !duration || !packageType || !price) {
      return res.status(400).json({
        message: "Destination, duration, packageType and price are required",
      });
    }

    // Handle images
 const mainImage = `/uploads/${req.files[0].filename}`;
const moreImages = req.files.slice(1).map(file => `/uploads/${file.filename}`);



    const newTour = new Tour({
      destination,
      duration,
      packageType,
      description,
      itinerary,
      highlights,
      activities,
      price: Number(price),
      availability,
      inclusions: inclusions ? inclusions.split(",") : [],
      exclusions: exclusions ? exclusions.split(",") : [],
      meetingPoint,
      mainImage,
      moreImages,
      operator: req.user._id,
    });

    await newTour.save();
    res.status(201).json(newTour);
  } catch (err) {
    console.error("Error adding tour:", err);
    res.status(500).json({ message: "Failed to add tour", error: err.message });
  }
};

// Get all tours for the logged-in operator
export const getTours = async (req, res) => {
  try {
    const tours = await Tour.find({ operator: req.user._id });
    res.json(tours);
  } catch (err) {
    console.error("Error fetching tours:", err);
    res.status(500).json({ message: "Failed to fetch tours", error: err.message });
  }
};

// Update a tour (only owner/operator)
export const updateTour = async (req, res) => {
  try {
    const { id } = req.params;
    const {
      destination,
      duration,
      packageType,
      description,
      itinerary,
      highlights,
      activities,
      price,
      availability,
      inclusions,
      exclusions,
      meetingPoint,
      existingMainImage,
      existingMoreImages,
    } = req.body;

    const updateData = {
      destination,
      duration,
      packageType,
      description,
      itinerary,
      highlights,
      activities,
      price: price ? Number(price) : undefined,
      availability,
      meetingPoint,
      inclusions: inclusions ? inclusions.split(",") : [],
      exclusions: exclusions ? exclusions.split(",") : [],
    };

    // Handle uploaded images
    if (req.files && req.files.length > 0) {
  updateData.mainImage = `/uploads/${req.files[0].filename}`;
  // Save all additional images
  updateData.moreImages = req.files.slice(1).map(f => `/uploads/${f.filename}`);
} else {
  if (req.body.existingMainImage) {
  updateData.mainImage = req.body.existingMainImage;
}

if (req.body.existingMoreImages) {
  try {
    // Try to parse if it’s valid JSON, else fallback to comma-separated string
    if (typeof req.body.existingMoreImages === "string") {
      updateData.moreImages = JSON.parse(req.body.existingMoreImages);
    }
  } catch (err) {
    // If parsing fails, split by comma safely
    updateData.moreImages = req.body.existingMoreImages
      .split(",")
      .map((img) => img.trim());
  }
}

}


    const updatedTour = await Tour.findOneAndUpdate(
      { _id: id, operator: req.user._id },
      { $set: updateData },
      { new: true }
    );

    if (!updatedTour) {
      return res.status(404).json({ message: "Tour not found or you don't have access" });
    }

    res.json(updatedTour);
  } catch (err) {
    console.error("Error updating tour:", err);
    res.status(500).json({ message: "Failed to update tour", error: err.message });
  }
};

// Delete a tour (only owner)
export const deleteTour = async (req, res) => {
  try {
    const { id } = req.params;
    const deleted = await Tour.findOneAndDelete({ _id: id, operator: req.user._id });

    if (!deleted) {
      return res.status(404).json({ message: "Tour not found or you don't have access" });
    }

    res.json({ message: "Tour deleted successfully" });
  } catch (err) {
    console.error("Error deleting tour:", err);
    res.status(500).json({ message: "Failed to delete tour", error: err.message });
  }
};

// Get single tour by ID (only owner)
export const getTourById = async (req, res) => {
  try {
    const { id } = req.params;
    const tour = await Tour.findOne({ _id: id, operator: req.user._id });

    if (!tour) {
      return res.status(404).json({ message: "Tour not found or you don't have access" });
    }

    res.status(200).json(tour);
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

/* ------------------- 👩‍💻 Tourist Routes ------------------- */

// Get all tours (for tourists)
export const getAllTours = async (req, res) => {
  try {
    const tours = await Tour.find().populate("operator", "name email");
    res.json(tours);
  } catch (err) {
    console.error("Error fetching all tours:", err);
    res.status(500).json({ message: "Failed to fetch tours", error: err.message });
  }
};


// Get single public tour by ID (for tourists)
export const getPublicTourById = async (req, res) => {
  try {
    const { id } = req.params;

    const tour = await Tour.findById(id)
      .populate("operator", "name email") // keep existing populate
      .populate({
        path: "reviews",
        populate: { path: "user", select: "name" }, // populate review users
      });

    if (!tour) {
      return res.status(404).json({ message: "Tour not found" });
    }

    res.status(200).json(tour);
  } catch (err) {
    console.error("Error fetching public tour:", err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// Get unique destinations
export const getDestinations = async (req, res) => {
  try {
    const destinations = await Tour.distinct("destination");
    res.json(destinations);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch destinations", error: err.message });
  }
};

// Filter tours
export const filterTours = async (req, res) => {
  try {
    const { destination, duration, budget, category } = req.query;
    let query = {};

    if (destination) query.destination = { $regex: destination, $options: "i" };
    if (duration) query.duration = { $regex: duration, $options: "i" };
    if (category) query.packageType = { $regex: category, $options: "i" };

    if (budget) {
      const [minStr, maxStr] = budget.split("-");
      const min = Number(minStr);
      const max = Number(maxStr);

      if (!isNaN(min) && !isNaN(max)) query.price = { $gte: min, $lte: max };
      else if (!isNaN(min)) query.price = { $gte: min };
      else if (!isNaN(max)) query.price = { $lte: max };
    }

    const tours = await Tour.find(query).populate("operator", "name email");
    res.json(tours);
  } catch (err) {
    console.error("Error filtering tours:", err);
    res.status(500).json({ message: "Failed to filter tours", error: err.message });
  }
};
