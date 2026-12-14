// Local development server: the same translate() as the Vercel Function in api/translate.js,
// served by Express on port 3001 (Vite's dev server forwards /api to it).
import express from "express";
import dotenv from "dotenv";
import { translate } from "../api/translate.js";

dotenv.config();

const app = express();
app.use(express.json({ limit: "10kb" }));

app.post("/api/translate", async (req, res) => {
  const { status, body } = await translate(req.body, process.env, req.ip);
  res.status(status).json(body);
});

const PORT = process.env.PORT || 3001;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
