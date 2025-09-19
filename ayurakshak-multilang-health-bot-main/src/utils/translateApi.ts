// src/utils/translateApi.ts
export async function reply(userMessage: string, botBaseReply: string, targetLang: string) {
  const res = await fetch("http://localhost:5000/reply", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ userMessage, botBaseReply, targetLang })
  });
  if (!res.ok) throw new Error(await res.text());
  return res.json(); // { translated, targetLang }
}
