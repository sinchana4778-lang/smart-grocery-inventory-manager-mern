const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/grocery", require("./routes/groceryRoutes"));



// Home Route
app.get("/", (req, res) => {
res.send("Smart Grocery Backend Running");
});

// MongoDB Connection
mongoose
.connect(process.env.MONGO_URI)
.then(() => {
console.log("MongoDB Connected");
})
.catch((err) => {
console.log(err);
});

// Port
const PORT = process.env.PORT || 5000;

// Server Start
app.listen(PORT, () => {
console.log("Server running on port " + PORT);
});
