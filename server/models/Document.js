const mongoose = require("mongoose");

const documentSchema = new mongoose.Schema({
  title: String,
  date: String,
  fileUrl: String,
  folder: String,
  userId: String, // optional, for user-specific docs
});

module.exports = mongoose.model("Document", documentSchema);
