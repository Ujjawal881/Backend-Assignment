const express = require("express");

const app = express();

// Middleware
app.use(express.json());

// Import routes
const requestRoutes = require("./src/routes/request.routes");
const productRoutes = require("./src/routes/product.routes");

// Use routes
app.use("/", requestRoutes);
app.use("/", productRoutes);

// Health check route
app.get("/", (req, res) => {
  res.send("Server Running 🚀");
});

// Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});