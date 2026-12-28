export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ ok: false, error: "Method not allowed" });
  }
  const body = typeof req.body === "string" ? JSON.parse(req.body || "{}") : (req.body || {});
  const question = String(body.question || "").trim();
  if (!question) {
    return res.status(400).json({ ok: false, error: "Please enter a question." });
  }
  return res.status(200).json({
    ok: true,
    reply: `Demo response for: "${question}".\n\nIn the live production deployment (https://launchops-ai-dusky.vercel.app), this endpoint routes your audit context to a server-side Gemini 3 Flash consultant with burst rate limiting and timeout guardrails.`
  });
}
