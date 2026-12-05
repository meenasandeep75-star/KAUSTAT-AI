const express = require("express");
const cors = require("cors");
const OpenAI = require("openai");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("KAUSTAR AI Backend Running Successfully!");
});

app.post("/api/chat", async (req, res) => {
  try {
    const { message } = req.body;

    if (!message) {
      return res.status(400).json({
        error: "Please enter a message"
      });
    }

    if (!process.env.OPENAI_API_KEY) {
      return res.status(503).json({
        error: "API key is not configured"
      });
    }

    const openai = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY
    });

    const response = await openai.responses.create({
      model: "gpt-5.5",
      instructions: "You are KAUSTAR AI, a helpful Hindi and English assistant specializing in banking, letters, loan policies and reports.",
      input: message
    });

    res.json({
      success: true,
      reply: response.output_text
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      error: "AI service temporarily unavailable"
    });
  }
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log("KAUSTAR AI Server running on port " + PORT);
});
