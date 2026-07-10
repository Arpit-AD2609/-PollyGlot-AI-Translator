import express from "express";
import dotenv from "dotenv";
import OpenAI from "openai";

dotenv.config();

const app = express();
app.use(express.json());

const openai = new OpenAI({
    apiKey: process.env.AI_KEY,
    baseURL: process.env.AI_URL,
});

app.post("/api/translate", async (req, res) => {
    const { input, selectedLanguage } = req.body;

    // Create a fresh conversation for every translation request
    const messages = [
        {
            role: "system",
            content: `You are PollyGlot, a professional translator.

Your job is to translate the user's text into the requested language.

Rules:
- Return ONLY the translated text.
- Do not explain the translation.
- Do not introduce yourself.
- Do not add quotation marks.
- Preserve punctuation.
- Preserve emojis.
- Preserve line breaks whenever possible.
- If the input is already in the target language, return it unchanged.`
        },
        {
            role: "user",
            content: `Translate the following text into ${selectedLanguage}:

${input}`
        }
    ];

    try {
        const response = await openai.chat.completions.create({
            model: process.env.AI_MODEL,
            messages
        });

        const translation = response.choices[0].message.content.trim();

        console.log("Translation:", translation);

        res.json({ translation });

    } catch (e) {
        console.error("Translation Error:", e);

        res.status(500).json({
            error: "An error occurred while translating the text."
        });
    }
});

const PORT = process.env.PORT || 3001;

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});