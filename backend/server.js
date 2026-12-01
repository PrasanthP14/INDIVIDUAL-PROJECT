const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

const connectDB = require("./config/db");
const userRoutes = require("./Routes/userRoutes");

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

connectDB();

app.use("/api/users", userRoutes);

app.get("/api/get", (req, res) => {
    res.status(200).json({
        success: true,
        message: "ok success"
    });
});

app.listen(5001, () => {
    console.log("server is running on port 5001");
});