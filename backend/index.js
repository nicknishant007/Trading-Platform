const express = require("express");
const cookieParser = require("cookie-parser");
const cors = require("cors");
require("dotenv").config();
const connectDB = require("./utils/db.js");

const dashboardRouter = require("./Routes/Dashboard");
const userRouter = require("./Routes/Userdetails");
const profileRouter = require("./Routes/ProfileUpdate");
const creatUserRouter = require("./Routes/CreatUser");
const signupRouter = require("./Routes/Signup");
const transactionsRouter = require("./Routes/Transactions");
const walletRouter = require("./Routes/Wallet");

const app = express();

//------------------- Middlewares -------------------//
app.use(express.json({ limit: "30mb" }));
app.use(express.urlencoded({ limit: "30mb", extended: true }));

const allowedOrigins = [
  "http://localhost:5173",                       // Vite dev
  "http://localhost:3000",                       // optional (CRA)
  "https://cryptofolio-full-stack-1.vercel.app", // prod frontend
];

app.use(
  cors({
    origin: (origin, callback) => {
      // allow requests with no origin (like Postman) or listed origins
      if (!origin || allowedOrigins.includes(origin)) return callback(null, true);
      return callback(new Error("Not allowed by CORS"));
    },
    credentials: true, // <-- MUST for cookies
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

//------------------- Routes -------------------//
app.use("/dashboard", dashboardRouter);
app.use("/dashboard/user", userRouter);
app.use("/dashboard/profile", profileRouter);

app.use("/register", creatUserRouter);
app.use("/register", signupRouter);

app.use("/transactions", transactionsRouter);
app.use("/wallet", walletRouter);

//------------------- Server Start -------------------//
const PORT = process.env.PORT || 3001;

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`✅ Server running on port ${PORT}`);
  });
});
