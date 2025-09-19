app.post("/reply", async (req, res) => {
  try {
    const { userMessage, botBaseReply, targetLang } = req.body;
    if (!userMessage || !botBaseReply || !targetLang) {
      return res.status(400).json({ error: "Missing userMessage, botBaseReply or targetLang" });
    }
    const translated = await translateWithApiKey(botBaseReply, targetLang);
    return res.json({ translated, targetLang });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "Reply failed", details: String(err) });
  }
});
