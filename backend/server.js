
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
const dotenv = require("dotenv");

dotenv.config();

const userRoutes = require("./\Routes/userRoutes");
const authRoutes = require("./Routes/authRoutes");
const errorhandlingmiddleware = require("./middleware/errorhandlingmiddleware");
const limiter = require("./middleware/ratelimitmiddleware");

const app = express();

const allowedorigins = [
    "http://localhost:5173",
    "https://individual-project-umjp.vercel.app/login"
];

const corsOptions = {
    origin: function (origin, callback) {
        if (!origin || allowedorigins.includes(origin)) {
            callback(null, true);
        } else {
            callback(new Error("Not allowed by CORS"));
        }
    },
    methods: ["GET", "POST", "PUT", "DELETE", "PATCH"],
    allowedHeaders: ["Content-Type", "Authorization"]
};

app.use(cors(corsOptions));
app.use(express.json());

// Database connection
connectDB();

// Routes
app.use("/api/users/login", limiter);
app.use("/api/users/register", limiter);
app.use("/api/users", limiter, userRoutes);
app.use("/api/users", limiter, authRoutes);

// Error handling
app.use(errorhandlingmiddleware);

// Test route
app.get("/", (req, res) => {
    res.send("Backend Server Running Successfully");
});

// Vercel export
module.exports = app;
