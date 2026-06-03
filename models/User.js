const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema({
  fullName: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  accountType: {
    type: String,
    enum: ["student", "employee", "informal"],
    default: "student",
  },
  totalPoints: { type: Number, default: 0 },
  currentLevel: { type: Number, default: 1 },
  streak: { type: Number, default: 0 },
  createdAt: { type: Date, default: Date.now },
});

// NO pre-save middleware at all

module.exports = mongoose.model("User", UserSchema);
