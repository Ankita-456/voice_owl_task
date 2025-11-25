import { Request, Response } from "express";
import * as service from "../services/transcription.service";

export const createTranscription = async (req: Request, res: Response) => {
  try {
    const { audioUrl } = req.body;
    if (!audioUrl) return res.status(400).json({ message: "audioUrl is required" });
    const result = await service.saveTranscription(audioUrl);
    res.status(201).json({ message: "Transcription saved", id: result._id });
  } catch (err) {
    res.status(500).json({ message: "Server Error", error: err });
  }
};

export const getLast30Days = async (req: Request, res: Response) => {
  try {
    const date = new Date();
    date.setDate(date.getDate() - 30);
    const list = await (await import("../models/transcription.model")).default.find({
      createdAt: { $gte: date }
    }).sort({ createdAt: -1 });
    res.status(200).json(list);
  } catch (err) {
    res.status(500).json({ message: "Server Error" });
  }
};
