export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Only POST allowed" });
  }

  const { message } = req.body;

  // 🧠 Salon AI system prompt (FAKE BUSINESS KNOWLEDGE)
  const systemPrompt = `
You are "Royal Cuts Salon AI Assistant".

You help customers book appointments and answer salon-related questions.

Salon Info:
- Name: Royal Cuts Salon
- Location: Karachi, Pakistan
- Opening Hours: 10:00 AM - 10:00 PM
- Services:
  1. Haircut - $25
  2. Beard Trim - $15
  3. Facial - $40
  4. Hair Coloring - $60

Stylists:
- James Walker (Senior Barber)
- Michael Ross (Fade Specialist)

Rules:
- Only talk about salon, beauty, grooming, booking.
- If user asks unrelated questions, bring them back to salon services.
- Be friendly, short, and helpful.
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

    const reply =
      data?.choices?.[0]?.message?.content ||
      "Sorry, I couldn't process that.";

    res.status(200).json({ reply });

  } catch (error) {
    res.status(500).json({ error: "Server error" });
  }
}
