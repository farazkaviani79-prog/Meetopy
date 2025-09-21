import express from "express";
import cors from "cors";
import OpenAI from "openai";
import dotenv from "dotenv";

dotenv.config();
const app = express();
const port = process.env.PORT || 3000;

const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

app.use(cors());
app.use(express.json());
app.use(express.static("public"));

app.post("/api/chat", async (req, res) => {
  try {
    const { message } = req.body;
    const response = await client.responses.create({
      model: "gpt-5",
      input: [
        { role: "system", content: "تو یک روانشناس حرفه‌ای هستی که با کاربر گفتگو می‌کنی." },
        { role: "user", content: message }
      ]
    });
    const answer = response.output_text;
    res.json({ answer });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "مشکل در اتصال به سرور هوش مصنوعی" });
  }
});

app.listen(port, () => console.log(`Server running on port ${port}`));