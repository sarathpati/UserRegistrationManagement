
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const path = require("path");

const connectDB = require("./config/db");
const userRoutes = require("./routes/userRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.use(
    "/uploads",
    express.static(path.join(__dirname, "uploads"))
);
// Connect user routes
app.use("/api/users", userRoutes);

// Test API
app.get("/", (req, res) => {
    res.send("User Registration Management Backend is Running!");
});

const PORT = process.env.PORT || 5000;

const startServer = async () => {
    await connectDB();

    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
};

startServer();
