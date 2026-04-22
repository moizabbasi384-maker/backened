export default async function handler(req, res) {

  // CORS FIX
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");

  // ✅ BLOCK WRONG METHODS
  if (req.method !== "POST") {
    return res.status(405).json({
      reply: "Only POST requests allowed"
    });
  }

  try {

    // 🧠 SAFE BODY CHECK
    const { message } = req.body || {};

    if (!message) {
      return res.status(400).json({
        reply: "Message is required"
      });
    }

    const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${process.env.OPENROUTER_API_KEY}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: "meta-llama/llama-3.1-8b-instruct",
        messages: [
          {
            role: "system",
            content: "You are a furniture assistant. Keep replies short."
          },
          {
            role: "user",
            content: message
          }
        ]
      })
    });

    const data = await response.json();

    return res.status(200).json({
      reply: data?.choices?.[0]?.message?.content || "No response"
    });

  } catch (err) {
    console.error("SERVER ERROR:", err);

    return res.status(500).json({
      reply: "Server error"
    });
  }
}
