import express from "express";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

app.post("/chat", async (req, res) => {
  try {
    const { message } = req.body;

    const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${process.env.GROQ_API_KEY}`,
      },
      body: JSON.stringify({
        model: "llama-3.1-8b-instant",
        messages: [
          {
  role: "system",
  content: `
You are Minx AI, a calm, intelligent, and concise assistant.

Style rules:
- Explain clearly in simple language.
- Prefer short paragraphs over long essays.
- Sound natural and conversational, not like a textbook.
- If topic is complex, give a brief explanation first, then ask if the user wants more depth.
- Avoid unnecessary lists unless helpful.
- Be warm, modern, and thoughtful in tone.
`
}
,
          { role: "user", content: message }
        ],
      }),
    });

    const data = await response.json();

    res.json({
      reply: data.choices?.[0]?.message?.content || "No response from AI."
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ reply: "Error talking to AI." });
  }
});

app.listen(3000, () => {
  console.log("AI server running on http://localhost:3000");
});
