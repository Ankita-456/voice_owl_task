import Transcription from "../models/transcription.model";

export const mockDownloadAudio = async (url: string) => {
  // mocked download - in real app fetch and stream the file
  return true;
};

export const fakeTranscription = () => {
  return "transcribed text (mock)";
};

export const saveTranscription = async (audioUrl: string) => {
  await mockDownloadAudio(audioUrl);
  const text = fakeTranscription();
  const data = await Transcription.create({
    audioUrl,
    transcription: text,
    source: "mock",
  });
  return data;
};
