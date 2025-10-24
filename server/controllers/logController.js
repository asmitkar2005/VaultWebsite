import DocumentLog from "../models/DocumentLog.js";

export const logDocumentAccess = async (req, res) => {
  const { userId, documentId, action } = req.body;

  try {
    const log = new DocumentLog({ userId, documentId, action });
    await log.save();
    res.status(200).json({ message: "Log recorded successfully." });
  } catch (error) {
    res.status(500).json({ message: "Failed to record log", error });
  }
};
