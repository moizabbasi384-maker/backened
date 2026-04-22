export default async function handler(req, res) {
  // CORS FIX (IMPORTANT for Odoo + browsers)
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");

  if (req.method === "OPTIONS") {
    return res.status(200).end();
  }

  try {
    const { message, clientId } = req.body;

    if (!message || !clientId) {
      return res.status(400).json({ reply: "Missing message or clientId" });
    }

    // 🧠 simple system prompt (you can expand later)
    const systemPrompt = `
You are a helpful furniture store assistant.
Keep replies short (1–3 lines).
Always be polite and clear.
`;

    const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${process.env.OPENROUTER_API_KEY}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: "meta-llama/llama-3.1-8b-instruct",
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: message }
        ]
      })
    });

    const data = await response.json();

    const reply =
      data?.choices?.[0]?.message?.content ||
      data?.error?.message ||
      "AI error";

    return res.status(200).json({ reply });

  } catch (err) {
    console.error("ERROR:", err);

    return res.status(500).json({
      reply: "Server error"
    });
  }
}