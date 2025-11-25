import { Request, Response } from "express";
import * as service from "../services/azureTranscription.service";

export const azureTranscription = async (req: Request, res: Response) => {
  try {
    const { audioUrl } = req.body;
    if (!audioUrl) return res.status(400).json({ message: "audioUrl is required" });
    const data = await service.saveAzureTranscription(audioUrl);
    res.status(201).json({ id: data._id });
  } catch (err) {
    res.status(500).json({ message: "Azure Service Error", error: err });
  }
};
