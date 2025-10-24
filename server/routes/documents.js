const express = require("express");
const router = express.Router();
const Document = require("../models/Document");

// GET all documents by folder
router.get("/:folder", async (req, res) => {
  try {
    const docs = await Document.find({ folder: req.params.folder });
    res.json(docs);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch documents." });
  }
});

// POST a new document
router.post("/", async (req, res) => {
  try {
    const newDoc = new Document(req.body);
    await newDoc.save();
    res.status(201).json(newDoc);
  } catch (err) {
    res.status(400).json({ error: "Failed to upload document." });
  }
});

module.exports = router;
