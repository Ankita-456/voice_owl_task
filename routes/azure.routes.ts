import { Router } from "express";
import { azureTranscription } from "../controllers/azureTranscription.controller";

const router = Router();
router.post("/azure-transcription", azureTranscription);

export default router;
