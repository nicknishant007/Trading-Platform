// routes/Auth.js
const express = require("express");
const router = express.Router();
const User = require("../models/User");
const Profile = require("../models/Profile");
const Wallet = require("../models/Wallet");
const { body, validationResult } = require("express-validator");

const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const jwtSecret = process.env.JWT_KEY;

// ----------------- CREATE USER ----------------- //
router.post(
  "/creatuser",
  body("email", "Invalid email").isEmail(),
  body("password", "Password must be at least 5 characters").isLength({ min: 5 }),
  async (req, res) => {
    try {
      // ✅ Validate request
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
      }

      // ✅ Check if user exists
      const existingUser = await User.findOne({ email: req.body.email });
      if (existingUser) {
        return res.json({ success: false, userexist: true });
      }

      // ✅ Hash password
      const salt = await bcrypt.genSalt(10);
      const securepassword = await bcrypt.hash(req.body.password, salt);

      // ✅ Create user
      const newUser = await User.create({
        first_name: req.body.first_name,
        last_name: req.body.last_name,
        age: req.body.age,
        mob: req.body.mob,
        email: req.body.email,
        password: securepassword,
      });

      // ✅ Create wallet
      await Wallet.create({
        UserId: newUser._id,
        Amount: 100000,
        Invested: 0,
      });

      // ✅ Create profile
      await Profile.create({
        userId: newUser._id,
        url: "https://media.istockphoto.com/id/1300845620/vector/user-icon-flat-isolated-on-white-background-user-symbol-vector-illustration.jpg?s=2048x2048&w=is&k=20&c=6hQNACQQjktni8CxSS_QSPqJv2tycskYmpFGzxv3FNs=",
      });

      // ✅ JWT Token
      const payload = { userId: newUser._id };
      const authToken = jwt.sign(payload, jwtSecret, { expiresIn: "24h" });

      // ✅ Store token in HTTP-only cookie
      res.cookie("token", authToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production", // only secure in prod
        sameSite: "strict",
        maxAge: 24 * 60 * 60 * 1000, // 1 day
      });

      return res.json({
        success: true,
        userexist: false,
        message: "User registered successfully",
      });

    } catch (error) {
      console.error("Error in /creatuser:", error.message);
      return res.status(500).json({
        success: false,
        error: "Internal server error",
        details: error.message,
      });
    }
  }
);

// ----------------- LOGIN ----------------- //
router.post(
  "/login",
  body("email", "Invalid email").isEmail(),
  body("password", "Password is required").exists(),
  async (req, res) => {
    try {
      // ✅ Validate request
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
      }

      const { email, password } = req.body;

      // ✅ Check user
      const user = await User.findOne({ email });
      if (!user) {
        return res.status(400).json({ success: false, error: "Invalid email or password" });
      }

      // ✅ Compare password
      const isMatch = await bcrypt.compare(password, user.password);
      if (!isMatch) {
        return res.status(400).json({ success: false, error: "Invalid email or password" });
      }

      // ✅ JWT Token
      const payload = { userId: user._id };
      const authToken = jwt.sign(payload, jwtSecret, { expiresIn: "24h" });

      // ✅ Store token in cookie
      res.cookie("token", authToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "strict",
        maxAge: 24 * 60 * 60 * 1000,
      });

      return res.json({
        success: true,
        message: "Login successful",
        user: {
          id: user._id,
          first_name: user.first_name,
          last_name: user.last_name,
          email: user.email,
        },
      });

    } catch (error) {
      console.error("Error in /login:", error.message);
      return res.status(500).json({
        success: false,
        error: "Internal server error",
        details: error.message,
      });
    }
  }
);

module.exports = router;
