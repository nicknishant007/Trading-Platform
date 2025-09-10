// codeWithDB.js
const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    console.log("MONGO_URI:", process.env.MONGO_URI);

    // 👇 add this before connecting
    mongoose.set("strictQuery", false);

    await mongoose.connect(process.env.MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log("✅ MongoDB connected...");
  } catch (err) {
    console.error("❌ DB Connection Failed:", err.message);
    process.exit(1); // stop app if db fails
  }
};

module.exports = connectDB;
