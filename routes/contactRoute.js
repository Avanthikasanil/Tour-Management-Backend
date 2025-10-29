import express from "express";
import Contact from "../models/contactSchema.js";

const router = express.Router();

// POST route to save contact form data
router.post("/", async (req, res) => {
  try {
    const { name, email, phone, message, countryCode } = req.body;

    const newContact = new Contact({
      name,
      email,
      phone,
      message,
      countryCode,
    });

    await newContact.save();
    res.status(201).json({ success: true, message: "Message sent successfully!" });
  } catch (error) {
    console.error("Error saving contact form:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
});

export default router;
