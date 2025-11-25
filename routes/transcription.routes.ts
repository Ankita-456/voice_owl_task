import { Router } from "express";
import { createTranscription, getLast30Days } from "../controllers/transcription.controller";

const router = Router();
router.post("/transcription", createTranscription);
router.get("/transcriptions", getLast30Days);

export default router;
