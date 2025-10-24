import express from "express";
import { logDocumentAccess } from "../controllers/logController.js";

const router = express.Router();

router.post("/log", logDocumentAccess);

export default router;
