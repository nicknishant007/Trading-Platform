const express = require("express");
const router = express.Router();
const User = require("../models/User"); //we select the table
const fetchuser = require("../middleware/fetchuser");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");



router.get("/", fetchuser, async (req, res) => {
  try {
    console.log("Dashboard data request");
    const id = req.id;

    // ✅ Get user without password & mobile
    const userdata = await User.findById(id).select("-password -mob");

    if (!userdata) {
      return res.status(404).json({ success: false, error: "User not found" });
    }

    res.json({
      success: true,
      user: userdata
    });

  } catch (error) {
    console.error("Error in /dashboard:", error.message);
    res.status(500).json({ success: false, error: "Internal Server Error" });
  }
});

module.exports = router;
