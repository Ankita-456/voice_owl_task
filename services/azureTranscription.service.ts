import Transcription from "../models/transcription.model";

export const mockAzureTranscribe = async (audioUrl: string) => {
  // stub for Azure Speech call -- replace with real SDK usage
  return "azure speech-to-text (mock)";
};

export const saveAzureTranscription = async (audioUrl: string) => {
  const text = await mockAzureTranscribe(audioUrl);
  return await Transcription.create({
    audioUrl,
    transcription: text,
    source: "azure",
  });
};
