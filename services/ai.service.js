const axios = require("axios");

async function askAI(question) {
  try {
    const prompt = `Answer the following question with ONLY the direct answer. Do NOT include any extra text or explanation. Question: ${question}`;

    const response = await axios.post(
      "https://generativelanguage.googleapis.com/v1/models/gemini-2.5-flash:generateContent",
      {
        contents: [
          {
            parts: [{ text: prompt }]
          }
        ]
      },
      {
        params: {
          key: process.env.GEMINI_API_KEY
        },
        headers: {
          "Content-Type": "application/json"
        }
      }
    );

    const answerText = response.data.candidates[0].content.parts[0].text.trim();
    return answerText;
  } catch (err) {
    return "unavailable";
  }
}

module.exports = askAI;
