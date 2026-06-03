const express = require("express");
const natural = require("natural");
const { connectToDatabase } = require("../config/db");

const router = express.Router();
const tokenizer = new natural.WordTokenizer();

router.get("/search", async (req, res) => {
  const db = await connectToDatabase();
  const { category, q, location } = req.query;
  const filter = { available: true };

  if (category) {
    filter.category = { $regex: `^${escapeRegex(category)}$`, $options: "i" };
  }

  if (location) {
    filter.location = { $regex: escapeRegex(location), $options: "i" };
  }

  if (q) {
    const tokens = tokenizer.tokenize(q).map(escapeRegex);
    filter.$or = [
      { title: { $regex: tokens.join("|"), $options: "i" } },
      { description: { $regex: tokens.join("|"), $options: "i" } },
      { category: { $regex: tokens.join("|"), $options: "i" } }
    ];
  }

  const gifts = await db.collection("gifts").find(filter).sort({ title: 1 }).toArray();
  res.json(gifts);
});

function escapeRegex(value) {
  return String(value).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

module.exports = router;
