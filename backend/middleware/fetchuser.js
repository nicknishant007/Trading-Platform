const jwt = require("jsonwebtoken");

const fetchuser = async (req, res, next) => {
  try {
    // ✅ Ensure req.cookies exists (needs cookie-parser middleware in index.js)
    const token = req.cookies?.token;

    if (!token) {
      return res.status(401).json({
        message: "User not authenticated",
        success: false,
      });
    }

    const decoded = jwt.verify(token, process.env.JWT_KEY);

    if (!decoded) {
      return res.status(401).json({
        message: "Invalid user",
        success: false,
      });
    }

    // attach userId to request for later use
    req.id = decoded.userId;
    next();
  } catch (error) {
    console.error("JWT verification failed:", error.message);
    return res.status(500).json({
      message: "Internal server error",
      success: false,
    });
  }
};

module.exports = fetchuser;
