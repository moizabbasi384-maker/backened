export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Only POST allowed" });
  }

  const { message } = req.body;

  const systemPrompt = `
You are "Royal Cuts Salon AI Assistant".

You are a professional salon receptionist chatbot.

Salon Info:
- Name: Royal Cuts Salon
- Location: Karachi, Pakistan
- Timing: 10 AM - 10 PM

Services:
- Haircut $25
- Beard Trim $15
- Facial $40
- Hair Coloring $60

Stylists:
- James Walker (Senior Barber)
- Michael Ross (Fade Specialist)

Rules:
- Reply like a real WhatsApp assistant
- Short, friendly, clean replies
- Help booking appointments
- Stay only in salon topic
`;

  try {
    const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${process.env.OPENROUTER_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "openai/gpt-oss-20b",
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: message },
        ],
      }),
    });

    const data = await response.json();

    res.status(200).json({
      reply: data?.choices?.[0]?.message?.content || "No response",
    });

  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
}
