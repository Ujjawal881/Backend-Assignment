const express = require("express");
const router = express.Router();

const { createProduct, getProducts } = require("../services/product.service");

// ✅ POST /products (Create Product)
router.post("/products", (req, res) => {
  const result = createProduct(req.body);

  if (result.error) {
    return res.status(result.status || 400).json({
      error: result.error,
    });
  }

  return res.status(201).json(result.product);
});

// ✅ GET /products (REAL IMPLEMENTATION)
router.get("/products", (req, res) => {
  let { limit = 10, offset = 0 } = req.query;

  // convert to numbers
  limit = parseInt(limit);
  offset = parseInt(offset);

  const products = getProducts(limit, offset);

  return res.status(200).json({
    count: products.length,
    data: products,
  });
});
const { getProductById } = require("../services/product.service");

// GET /products/:id (DETAIL API)
router.get("/products/:id", (req, res) => {
  const { id } = req.params;

  const result = getProductById(id);

  if (result.error) {
    return res.status(result.status).json({
      error: result.error,
    });
  }

  return res.status(200).json(result.product);
});

const { addMediaToProduct } = require("../services/product.service");

// POST /products/:id/media
router.post("/products/:id/media", (req, res) => {
  const { id } = req.params;

  const result = addMediaToProduct(id, req.body);

  if (result.error) {
    return res.status(result.status || 400).json({
      error: result.error,
    });
  }

  return res.status(200).json(result.product);
});
module.exports = router;