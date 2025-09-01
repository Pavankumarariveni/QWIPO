const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const customerRoutes = require("./src/routes/customerRoutes");
const addressRoutes = require("./src/routes/addressRoutes");

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/customers", customerRoutes);
app.use("/api", addressRoutes);

// Error handling for invalid routes
app.use((req, res) => {
  res.status(404).json({ error: "Route not found" });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
