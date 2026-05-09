const express = require("express");
const dotenv = require("dotenv");
const morgan = require("morgan");
const colors = require("colors");
const multer = require("multer");
const path = require("path");
const cors = require("cors");

const connectDB = require("./config/dbConnect");
const userRoute = require("./routes/UserRoutes");

// Load env
dotenv.config();

// Connect DB
connectDB();

// App initialize
const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(morgan("dev"));

app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// Multer config
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },

  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);

    const extension = file.originalname.split(".").pop();

    cb(null, `${file.fieldname}-${uniqueSuffix}.${extension}`);
  },
});

const upload = multer({ storage });

// Routes
app.use("/api", userRoute);

// Error handling middleware
app.use((error, req, res, next) => {
  const message = `Unexpected field: ${error.field}`;

  return res.status(500).json({
    success: false,
    message,
  });
});

// Port & Host
const PORT = process.env.PORT || 4500;
const HOST = process.env.HOST || "localhost";

// Start server
app.listen(PORT, HOST, () => {
  console.log(`Server running at http://${HOST}:${PORT}`.bgGreen.white);
});
