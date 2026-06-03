const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { ObjectId } = require("mongodb");
const { connectToDatabase } = require("../config/db");

const router = express.Router();
const jwtSecret = process.env.JWT_SECRET || "development-secret-change-me";

router.post("/register", async (req, res) => {
  const db = await connectToDatabase();
  const { name, email, password, location = "", bio = "" } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({ message: "Name, email, and password are required" });
  }

  const normalizedEmail = email.toLowerCase().trim();
  const existingUser = await db.collection("users").findOne({ email: normalizedEmail });
  if (existingUser) {
    return res.status(409).json({ message: "A user with that email already exists" });
  }

  const passwordHash = await bcrypt.hash(password, 12);
  const result = await db.collection("users").insertOne({
    name,
    email: normalizedEmail,
    passwordHash,
    location,
    bio,
    createdAt: new Date(),
    updatedAt: new Date()
  });

  const token = createToken(result.insertedId, normalizedEmail);
  res.status(201).json({
    token,
    user: { _id: result.insertedId, name, email: normalizedEmail, location, bio }
  });
});

router.post("/login", async (req, res) => {
  const db = await connectToDatabase();
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: "Email and password are required" });
  }

  const user = await db.collection("users").findOne({ email: email.toLowerCase().trim() });
  if (!user || !(await bcrypt.compare(password, user.passwordHash))) {
    return res.status(401).json({ message: "Invalid email or password" });
  }

  const token = createToken(user._id, user.email);
  res.json({
    token,
    user: sanitizeUser(user)
  });
});

router.put("/users/:id", authenticate, async (req, res) => {
  const db = await connectToDatabase();

  if (!ObjectId.isValid(req.params.id)) {
    return res.status(400).json({ message: "Invalid user id" });
  }

  if (req.user.id !== req.params.id) {
    return res.status(403).json({ message: "You can only update your own profile" });
  }

  const allowedFields = ["name", "location", "bio"];
  const updates = {};

  for (const field of allowedFields) {
    if (req.body[field] !== undefined) {
      updates[field] = req.body[field];
    }
  }

  updates.updatedAt = new Date();

  const result = await db.collection("users").findOneAndUpdate(
    { _id: new ObjectId(req.params.id) },
    { $set: updates },
    { returnDocument: "after" }
  );

  if (!result.value) {
    return res.status(404).json({ message: "User not found" });
  }

  res.json({ user: sanitizeUser(result.value) });
});

function authenticate(req, res, next) {
  const authHeader = req.headers.authorization || "";
  const token = authHeader.startsWith("Bearer ") ? authHeader.slice(7) : undefined;

  if (!token) {
    return res.status(401).json({ message: "Authorization token required" });
  }

  try {
    req.user = jwt.verify(token, jwtSecret);
    next();
  } catch (_error) {
    res.status(401).json({ message: "Invalid authorization token" });
  }
}

function createToken(id, email) {
  return jwt.sign({ id: id.toString(), email }, jwtSecret, { expiresIn: "1h" });
}

function sanitizeUser(user) {
  return {
    _id: user._id,
    name: user.name,
    email: user.email,
    location: user.location,
    bio: user.bio
  };
}

module.exports = router;
