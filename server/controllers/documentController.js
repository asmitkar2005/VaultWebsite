import Document from "../models/Document.js"; // your MongoDB model

export const getDocumentsByFolder = async (req, res) => {
  const folder = req.params.folder;

  try {
    const documents = await Document.find({ folder });
    res.json(documents);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch documents" });
  }
};
