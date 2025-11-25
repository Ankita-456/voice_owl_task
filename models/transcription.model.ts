import { Schema, model } from "mongoose";

const TranscriptionSchema = new Schema(
  {
    audioUrl: { type: String, required: true },
    transcription: { type: String, required: true },
    source: { type: String, default: "local" },
  },
  { timestamps: { createdAt: true, updatedAt: false } }
);

export default model("Transcription", TranscriptionSchema);
