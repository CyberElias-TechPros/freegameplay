// ─────────────────────────────────────────────────────────────────────────────
// write-post.mjs — turn a trending topic into a validated FreeGameplay post.
//
// Calls an LLM (Anthropic by default, OpenAI if LLM_PROVIDER=openai) and asks
// for STRICT JSON matching the repo's post envelope. The prompt hard-constrains
// links to store-search URLs + a provided allowlist of internal slugs, so the
// output almost always passes validatePost(). If no API key is set, it throws
// NO_KEY so the orchestrator can fall back to a Markdown draft.
//
// Exports generatePost(topic, opts) for use by run.mjs.
// ─────────────────────────────────────────────────────────────────────────────

const ANTHROPIC_URL = "https://api.anthropic.com/v1/messages";
const OPENAI_URL = "https://api.openai.com/v1/chat/completions";

export class NoKeyError extends Error {}

function systemPrompt() {
  return [
    "You are the SEO editor for FreeGameplay, a website about FREE games (free-to-play,",
    "browser games, open-source games, giveaways, and 'is X free?' guides).",
    "Your job: write one original, helpful, answer-first blog post about the given trending",
    "topic, framed through our site's lens — is it free, what you get for free, what costs",
    "money, and how to start playing it for free from an OFFICIAL source.",
    "",
    "Hard rules (a post that breaks any of these is rejected and never published):",
    "1. Output ONLY minified JSON, no markdown fences, no commentary. Schema:",
    '   {"title","excerpt","seoTitle","seoDescription","category","tags":[..],"contentHtml"}',
    "2. category MUST be exactly \"game-guides\". author is set elsewhere (do not include it).",
    "3. tags MUST be 2–4 slugs from the provided TAGS list. No invented tags.",
    "4. contentHtml uses ONLY these tags: p, br, h2, h3, h4, strong, b, em, i, u, s,",
    "   blockquote, ul, ol, li, a, img, figure, figcaption, table, thead, tbody, tr, th, td,",
    "   hr, span, div, kbd. No h1, no script/style/form/svg/iframe. Only <a href> and",
    "   <img src> may carry URLs, and they must be https only.",
    "5. External links: use ONLY these store-search URLs (replace <Game> with the name,",
    "   spaces as +):",
    "   - Steam:    https://store.steampowered.com/search/?term=<Game>",
    "   - Epic:     https://www.epicgames.com/store/en-US/browse?q=<Game>",
    "   - GOG:      https://www.gog.com/games?query=<Game>",
    "   - Xbox:     https://www.xbox.com/en-us/Search/Results?q=<Game>",
    "   - PlayStation: https://store.playstation.com/en-us/search/<Game>",
    "   Link the 'how to start' CTA to the store where the game is actually free.",
    "   NEVER link any other domain, never invent a deep product URL.",
    "6. Internal links: use 2–3 of the provided INTERNAL SLUGS as 'Keep reading' links,",
    "   formatted <a href=\"/blog/<slug>\">Visible Title</a>. Only use slugs from the list.",
    "7. No banned wording anywhere: crack, repack, torrent, keygen, 'free download'.",
    "8. Length: at least 700 words of real, specific, useful prose (not filler).",
    "9. Structure: <p> answer-first intro (is it free? yes/no + one line why) </p>, then",
    "   h2 'Is <topic> free?', h2 'What you get for free', h2 'What costs money',",
    "   h2 'How to start playing for free' (with the official store link), h2 'Who it's for',",
    "   h2 'Frequently asked questions' (4–6 h3 Q&As), h2 'Verdict', h2 'Keep reading' (the",
    "   internal links).",
    "10. excerpt ≤ 200 chars. seoTitle ≤ 60 chars. seoDescription ≤ 160 chars.",
    "11. Be accurate about free-vs-paid. If unsure whether something is free, say 'check the",
    "    official store' rather than guessing. Do not fabricate prices, dates, or features.",
  ].join("\n");
}

function buildUserPrompt(topic, ctx, feedback) {
  const slugBlock = ctx.slugs.length ? ctx.slugs.join(", ") : "(none provided)";
  const parts = [
    `TRENDING TOPIC: ${topic.title}`,
    topic.traffic ? `APPROX TRAFFIC: ${topic.traffic}` : "",
    topic.news?.length
      ? "RELATED NEWS:\n" + topic.news.map((n) => `- ${n.title} (${n.source})`).join("\n")
      : "",
    "",
    "TAGS you may use (pick 2–4): " + ctx.tags.join(", "),
    "",
    "INTERNAL SLUGS you may link to (pick 2–3): " + slugBlock,
    "",
    "Write the post now as strict JSON only.",
  ].filter(Boolean);
  if (feedback && feedback.length) {
    parts.push(
      "",
      "PREVIOUS ATTEMPT WAS REJECTED. Fix EVERY issue below and return corrected JSON only:",
      ...feedback.map((f, i) => `  ${i + 1}. ${f}`),
    );
  }
  return parts.join("\n");
}

function extractJson(text) {
  // strip code fences if present
  let t = text.trim();
  t = t.replace(/^```(?:json)?/i, "").replace(/```$/, "").trim();
  const start = t.indexOf("{");
  const end = t.lastIndexOf("}");
  if (start === -1 || end === -1) throw new Error("no JSON object found in model output");
  return JSON.parse(t.slice(start, end + 1));
}

async function callAnthropic(prompt, model, apiKey) {
  const res = await fetch(ANTHROPIC_URL, {
    method: "POST",
    headers: {
      "content-type": "application/json",
      "x-api-key": apiKey,
      "anthropic-version": "2023-06-01",
    },
    body: JSON.stringify({
      model,
      max_tokens: 8000,
      system: systemPrompt(),
      messages: [{ role: "user", content: prompt }],
    }),
  });
  if (!res.ok) {
    const body = await res.text();
    throw new Error(`Anthropic ${res.status}: ${body.slice(0, 300)}`);
  }
  const data = await res.json();
  return data.content?.[0]?.text ?? "";
}

async function callOpenAI(prompt, model, apiKey) {
  const res = await fetch(OPENAI_URL, {
    method: "POST",
    headers: { "content-type": "application/json", authorization: `Bearer ${apiKey}` },
    body: JSON.stringify({
      model,
      max_tokens: 8000,
      messages: [
        { role: "system", content: systemPrompt() },
        { role: "user", content: prompt },
      ],
    }),
  });
  if (!res.ok) {
    const body = await res.text();
    throw new Error(`OpenAI ${res.status}: ${body.slice(0, 300)}`);
  }
  const data = await res.json();
  return data.choices?.[0]?.message?.content ?? "";
}

export async function generatePost(topic, ctx, feedback) {
  const provider = (process.env.LLM_PROVIDER || "anthropic").toLowerCase();
  const apiKey = process.env.ANTHROPIC_API_KEY || process.env.OPENAI_API_KEY || "";
  if (!apiKey) throw new NoKeyError("no LLM API key configured");

  const model =
    provider === "openai"
      ? process.env.OPENAI_MODEL || "gpt-4o-mini"
      : process.env.ANTHROPIC_MODEL || "claude-sonnet-4-5";

  const prompt = buildUserPrompt(topic, ctx, feedback);
  const raw =
    provider === "openai"
      ? await callOpenAI(prompt, model, apiKey)
      : await callAnthropic(prompt, model, apiKey);

  const parsed = extractJson(raw);
  // normalise shape
  return {
    title: String(parsed.title || "").trim(),
    excerpt: String(parsed.excerpt || "").trim(),
    seoTitle: String(parsed.seoTitle || parsed.title || "").trim(),
    seoDescription: String(parsed.seoDescription || "").trim(),
    category: String(parsed.category || "game-guides").trim(),
    tags: Array.isArray(parsed.tags) ? parsed.tags.map(String) : [],
    contentHtml: String(parsed.contentHtml || "").trim(),
  };
}
