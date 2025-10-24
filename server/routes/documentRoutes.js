import express from "express";
import { getDocumentsByFolder } from "../controllers/documentController.js";

const router = express.Router();

router.get("/documents/:folder", getDocumentsByFolder);

export default router;
