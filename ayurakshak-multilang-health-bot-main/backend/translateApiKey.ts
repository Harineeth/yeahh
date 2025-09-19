// backend/translateApiKey.ts
import fetch from "node-fetch";

const API_KEY = process.env.GOOGLE_API_KEY || "";

export async function translateWithApiKey(text: string, targetLang: string) {
  const res = await fetch(
    `https://translation.googleapis.com/language/translate/v2?key=${API_KEY}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ q: text, target: targetLang })
    }
  );
  if (!res.ok) throw new Error(await res.text());
  const data = await res.json();
  return data.data.translations[0].translatedText;
}
