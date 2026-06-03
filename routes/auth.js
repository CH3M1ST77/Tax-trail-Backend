const express = require("express");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");
const User = require("../models/User");
const router = express.Router();

// REGISTER - Hash password here
router.post("/register", async (req, res) => {
  try {
    const { fullName, email, password, accountType } = req.body;

    // Check if user exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ error: "Email already exists" });
    }

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Create user with hashed password
    const user = new User({
      fullName,
      email,
      password: hashedPassword,
      accountType,
    });

    await user.save();

    // Create token
    const token = jwt.sign({ userId: user._id }, "mysecretkey", {
      expiresIn: "7d",
    });

    res.status(201).json({
      token,
      user: {
        id: user._id,
        email,
        fullName,
        accountType,
        totalPoints: user.totalPoints,
        currentLevel: user.currentLevel,
      },
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// LOGIN - Compare password here
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    // Find user
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({ error: "Invalid email or password" });
    }

    // Compare password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ error: "Invalid email or password" });
    }

    // Create token
    const token = jwt.sign({ userId: user._id }, "mysecretkey", {
      expiresIn: "7d",
    });

    res.json({
      token,
      user: {
        id: user._id,
        email,
        fullName: user.fullName,
        accountType: user.accountType,
        totalPoints: user.totalPoints,
        currentLevel: user.currentLevel,
      },
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
