const express = require("express");
const router = express.Router();

const { isAllowed, getStats } = require("../services/rateLimiter.service");

// POST /request
router.post("/request", (req, res) => {
  const { user_id, payload } = req.body;

  if (!user_id || typeof user_id !== "string" || user_id.trim() === "") {
    return res.status(400).json({
      error: "user_id is required and must be a non-empty string",
    });
  }

  if (payload === undefined) {
    return res.status(400).json({
      error: "payload is required",
    });
  }

  const result = isAllowed(user_id);

  if (!result.allowed) {
    return res.status(429).json({
      error: "Rate limit exceeded. Max 5 requests per minute allowed.",
    });
  }

  return res.status(201).json({
    message: "Request accepted",
    user_id,
  });
});

// ✅ ADD THIS
router.get("/stats", (req, res) => {
  const stats = getStats();

  return res.status(200).json({
    stats,
  });
});

module.exports = router;