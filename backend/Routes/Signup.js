const express = require("express");
const router = express.Router();
const User = require("../models/User");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const jwtSecret = process.env.JWT_SECRET_KEY;

const { body } = require("express-validator");

router.post(
  "/Signup",
  body("email", "Invalid email").isEmail(),
  body("password", "Too small").isLength({ min: 5 }),
  async (req, res) => {
    try {
      const username = req.body.email;
      const pswd = req.body.password;

      let userdata = await User.findOne({ email: username });
      if (!userdata) {
        return res.status(400).json({ success: false, message: "User not found" });
      }

      // compare password
      const comparepswd = await bcrypt.compare(pswd, userdata.password);
      if (!comparepswd) {
        return res.status(401).json({ success: false, message: "Invalid credentials" });
      }

      // generate jwt
      const data = {
        user: {
          id: userdata._id,
        },
      };
      const authToken = jwt.sign(data, jwtSecret, { expiresIn: "1h" });

      // set cookie
      res.cookie("token", authToken, {
        httpOnly: true,      // prevents XSS attacks
        secure: true,        // true if using https
        sameSite: "None",    // important when frontend & backend are on different domains
        maxAge: 60 * 60 * 1000, // 1 hour
      });

      res.json({
        success: true,
        message: "Login successful",
        user: {
          id: userdata._id,
          email: userdata.email,
        },
      });
    } catch (error) {
      console.error("Login error:", error);
      res.status(500).json({ success: false, message: "Internal server error" });
    }
  }
);

module.exports = router;
