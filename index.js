// Load required modules
const express = require('express');
const mongoose = require('mongoose');
require('dotenv').config(); // loads .env file

// Create Express app
const app = express();

// Allow Express to read JSON in requests
app.use(express.json());

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("✅ Connected to MongoDB"))
  .catch((err) => console.error("❌ MongoDB connection error:", err));

// Home route
app.get("/", (req, res) => {
  res.send("🎉 Welcome to My New API!");
});


// Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
