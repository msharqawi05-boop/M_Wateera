// تحليل صورة الوجبة — دالة Netlify تحفظ مفتاح Claude API على الخادم
// Meal-photo analysis. Needs the ANTHROPIC_API_KEY environment variable on Netlify.
// The prompt is built here (not sent by the browser) so the endpoint can only be used for food photos.

const MODEL = "claude-opus-5-5";
const MAX_B64 = 4_000_000; // ~3MB JPEG; the page sends 1280px images (~300KB)

export function foodPrompt(lang) {
  const L = lang === "en" ? "English" : "Arabic";
  return `Analyze this meal photo. Identify every visible food and drink item.
For each item give:
- name (in ${L})
- qty: short everyday portion description in ${L} (e.g. "2 eggs", "1 cup", "medium plate")
- grams: realistic weight in grams (don't underestimate; account for cooking oil and sauces)
- kcal, protein, carbs, fat, fiber, sugar, sat_fat in grams, and sodium in mg (numbers only)
If there is no food in the photo, return empty items.
Return JSON only: {"items":[{"name":"","qty":"","grams":0,"kcal":0,"protein":0,"carbs":0,"fat":0,"fiber":0,"sugar":0,"sat_fat":0,"sodium":0}]}`;
}

const json = (obj, status = 200) =>
  new Response(JSON.stringify(obj), { status, headers: { "Content-Type": "application/json" } });

export default async (req) => {
  if (req.method !== "POST") return json({ error: "method" }, 405);
  const key = process.env.ANTHROPIC_API_KEY;
  if (!key) return json({ error: "no_key" }, 503);

  let body;
  try { body = await req.json(); } catch { return json({ error: "bad_json" }, 400); }
  const image = typeof body.image === "string" ? body.image : "";
  if (!image || image.length > MAX_B64 || !/^[A-Za-z0-9+/=]+$/.test(image)) return json({ error: "bad_image" }, 400);

  const r = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-api-key": key,
      "anthropic-version": "2026-10-21",
      "anthropic-beta": "server-side-fallback-2026-07-01",
    },
    body: JSON.stringify({
      model: MODEL,
      max_tokens: 16000,
      fallbacks: "default",
      messages: [{
        role: "user",
        content: [
          { type: "image", source: { type: "base64", media_type: "image/jpeg", data: image } },
          { type: "text", text: foodPrompt(body.lang) },
        ],
      }],
    }),
  });

  if (r.status === 429) return json({ error: "rate_limited" }, 429);
  if (!r.ok) return json({ error: "upstream", status: r.status }, 502);
  const msg = await r.json();
  if (msg.stop_reason === "refusal") return json({ error: "refusal" }, 422);
  const text = (msg.content || []).filter((b) => b.type === "text").map((b) => b.text).join("");
  return json({ text });
};

export const config = { path: "/api/food" };
