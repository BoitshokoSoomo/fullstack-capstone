const express = require("express");
const { ObjectId } = require("mongodb");
const { connectToDatabase } = require("../config/db");

const router = express.Router();

router.get("/gifts", async (_req, res) => {
  const db = await connectToDatabase();
  const gifts = await db.collection("gifts").find({ available: true }).sort({ createdAt: -1 }).toArray();
  res.json(gifts);
});

router.get("/gifts/:id", async (req, res) => {
  const db = await connectToDatabase();

  if (!ObjectId.isValid(req.params.id)) {
    return res.status(400).json({ message: "Invalid gift id" });
  }

  const gift = await db.collection("gifts").findOne({ _id: new ObjectId(req.params.id) });
  if (!gift) {
    return res.status(404).json({ message: "Gift not found" });
  }

  res.json(gift);
});

router.post("/gifts/:id/comments", async (req, res) => {
  const db = await connectToDatabase();
  const { author, text } = req.body;

  if (!ObjectId.isValid(req.params.id)) {
    return res.status(400).json({ message: "Invalid gift id" });
  }

  if (!author || !text) {
    return res.status(400).json({ message: "Author and comment text are required" });
  }

  const comment = {
    _id: new ObjectId(),
    author,
    text,
    createdAt: new Date()
  };

  const result = await db.collection("gifts").findOneAndUpdate(
    { _id: new ObjectId(req.params.id) },
    {
      $push: { comments: comment },
      $set: { updatedAt: new Date() }
    },
    { returnDocument: "after" }
  );

  if (!result.value) {
    return res.status(404).json({ message: "Gift not found" });
  }

  res.status(201).json(result.value);
});

module.exports = router;
