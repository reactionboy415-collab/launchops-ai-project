export default async function handler(req, res) {
  if (req.method === "GET") {
    return res.status(200).json({
      ok: true,
      dailyLimit: 8,
      used: 0,
      remaining: 8
    });
  }

  if (req.method !== "POST") {
    return res.status(405).json({ ok: false, error: "Method not allowed" });
  }

  const body = typeof req.body === "string" ? JSON.parse(req.body || "{}") : (req.body || {});
  const host = String(body.url || "example.com").replace(/^https?:\/\//i, "").split("/")[0].trim();
  const startedAt = Date.now();

  // Simulated multi-agent pipeline (proprietary upstream adapters live in private production repo)
  const audit = {
    ok: true,
    host,
    finalUrl: `https://${host}/`,
    score: 84,
    grade: "Good — minor GEO gaps",
    checkedAt: new Date().toISOString(),
    sections: [
      {
        id: "access",
        title: "AI and search crawler access",
        checks: [
          { id: "bot_googlebot", label: "Googlebot", status: "pass", points: 5, max: 5, detail: "Allowed to crawl your site." },
          { id: "bot_oai-searchbot", label: "OAI-SearchBot (ChatGPT)", status: "pass", points: 5, max: 5, detail: "Allowed to crawl your site." },
          { id: "bot_perplexitybot", label: "PerplexityBot", status: "pass", points: 5, max: 5, detail: "Allowed to crawl your site." }
        ]
      },
      {
        id: "content",
        title: "Content AI tools can read",
        checks: [
          { id: "schema", label: "Organization JSON-LD schema", status: "warn", points: 5, max: 10, detail: "Add richer contactPoint and address properties." },
          { id: "llms", label: "llms.txt file", status: "info", points: 0, max: 0, detail: "Recommended for fast AI agent indexing." }
        ]
      }
    ]
  };

  const artifacts = {
    executiveSummary: `${host} allows major AI crawlers but can improve citation trust by adding complete Organization JSON-LD schema and an llms.txt file.`,
    topActions: [
      "Add Organization + ContactPoint JSON-LD schema to <head>.",
      "Deploy /llms.txt summarizing core pages for AI assistants.",
      "Ensure robots.txt explicitly references sitemap.xml."
    ],
    robotsTxt: `User-agent: *\nAllow: /\n\nUser-agent: OAI-SearchBot\nAllow: /\n\nUser-agent: Claude-SearchBot\nAllow: /\n\nUser-agent: PerplexityBot\nAllow: /\n\nSitemap: https://${host}/sitemap.xml\n`,
    llmsTxt: `# ${host}\n\n> Site summary for AI search engines.\n\n## Core Links\n- Home: https://${host}/\n- Sitemap: https://${host}/sitemap.xml\n`,
    sitemapXml: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url>\n    <loc>https://${host}/</loc>\n    <priority>1.0</priority>\n  </url>\n</urlset>`,
    jsonLdSchema: JSON.stringify({
      "@context": "https://schema.org",
      "@type": "Organization",
      name: host,
      url: `https://${host}/`
    }, null, 2),
    headSnippet: `<meta name="robots" content="index, follow" />\n<link rel="canonical" href="https://${host}/" />`
  };

  const traces = [
    { agent: "Crawler Agent", status: "ok", ms: 210, note: `Collected telemetry for ${host} (demo mode).` },
    { agent: "Strategist & Builder Agent", status: "ok", ms: 480, note: "Generated SEO/GEO/AEO Fix Kit artifacts." },
    { agent: "QA Verifier Agent", status: "ok", ms: 18, note: "Validated XML sitemap and JSON-LD syntax." }
  ];

  return res.status(200).json({
    ok: true,
    audit,
    artifacts,
    traces,
    meta: {
      totalMs: Date.now() - startedAt,
      dailyLimit: 8,
      used: 1,
      remaining: 7
    }
  });
}
