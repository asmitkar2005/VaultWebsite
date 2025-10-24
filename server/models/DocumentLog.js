import mongoose from "mongoose";

const documentLogSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  documentId: { type: String, required: true }, // you can adjust this to match your document reference
  action: { type: String, enum: ["view", "download"], required: true },
  timestamp: { type: Date, default: Date.now }
});

export default mongoose.model("DocumentLog", documentLogSchema);
