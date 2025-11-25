import express from "express";
import cors from "cors";
import transcriptionRoutes from "./routes/transcription.routes";
import azureRoutes from "./routes/azure.routes";
import dotenv from "dotenv";
dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api", transcriptionRoutes);
app.use("/api", azureRoutes);

export default app;
