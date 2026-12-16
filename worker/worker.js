// Auto-generated from index.ts — paste this into the Cloudflare dashboard editor.
/**
 * 2M Trucking — website forms → Telegram
 * Cloudflare Worker (free plan is enough).
 *
 * Secrets / variables to set in Cloudflare (Settings → Variables and Secrets):
 *   TELEGRAM_BOT_TOKEN  (secret)  — from @BotFather, e.g. 123456:ABC-...
 *   TELEGRAM_CHAT_ID    (secret)  — your chat / group id, e.g. -1001234567890
 *                                   (several ids allowed, comma-separated)
 *   ALLOWED_ORIGINS     (text)    — https://2mtrucking.com,https://www.2mtrucking.com
 *
 * The bot token never reaches the browser or GitHub.
 *
 * GET /instagram — latest public posts of @2mtruckingllc for the website gallery.
 *   No API, no token: reads Instagram's public profile embed, cached for 1 hour.
 */
const FORM_NAMES = {
    driver_application: "🚛 NEW DRIVER APPLICATION",
    contact: "📩 NEW WEBSITE INQUIRY",
};
const MAX_BODY = 12_000; // bytes
const MAX_FIELDS = 40;
const MAX_VALUE = 1_000; // chars per field
const MIN_FILL_MS = 2_500; // faster than this = bot
/* ------------------------------------------------------------------ Instagram (no API) */
const IG_CACHE_SECONDS = 3600;
async function instagramFeed(env) {
    const user = env.INSTAGRAM_USER || "2mtruckingllc";
    const res = await fetch(`https://www.instagram.com/${user}/embed/`, {
        headers: {
            "User-Agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36",
            Accept: "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
            "Accept-Language": "en-US,en;q=0.9",
            "Sec-Fetch-Dest": "iframe",
            "Sec-Fetch-Mode": "navigate",
            "Sec-Fetch-Site": "cross-site",
        },
    });
    if (!res.ok)
        return { status: 502, body: { ok: false, error: `Instagram ${res.status}` } };
    const posts = parseEmbed(await res.text());
    if (!posts.length)
        return { status: 502, body: { ok: false, error: "No posts found" } };
    return { status: 200, body: { ok: true, user, posts } };
}
/** The embed page carries the posts as escaped JSON ("graphql_media"). Pull out code, type, image. */
export function parseEmbed(html) {
    const at = html.indexOf("graphql_media");
    if (at < 0)
        return [];
    const text = html.slice(at, at + 400_000);
    // keys and values are wrapped in a varying number of backslashes — allow any
    const q = String.raw `\\*"`;
    const re = new RegExp(`${q}shortcode${q}:${q}([A-Za-z0-9_-]+)${q},${q}is_video${q}:(true|false)[\\s\\S]*?${q}display_url${q}:${q}(.*?)${q}`, "g");
    const clean = (u) => u.replace(/\\+\//g, "/").replace(/\\+u([0-9a-fA-F]{4})/g, (_, h) => String.fromCharCode(parseInt(h, 16))).replace(/\\/g, "");
    const out = [];
    let m;
    while ((m = re.exec(text)) && out.length < 12) {
        const code = m[1];
        if (!out.some((p) => p.code === code))
            out.push({ code, type: m[2] === "true" ? "video" : "photo", image: clean(m[3]) });
    }
    return out;
}
export default {
    async fetch(request, env) {
        const origin = request.headers.get("Origin") || "";
        const allowed = (env.ALLOWED_ORIGINS || "")
            .split(",").map((s) => s.trim()).filter(Boolean);
        const originOk = allowed.length === 0 || allowed.includes(origin);
        const cors = {
            "Access-Control-Allow-Origin": originOk && origin ? origin : allowed[0] || "*",
            "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
            "Access-Control-Allow-Headers": "Content-Type",
            "Access-Control-Max-Age": "86400",
            Vary: "Origin",
        };
        const json = (status, data) => new Response(JSON.stringify(data), { status, headers: { ...cors, "Content-Type": "application/json" } });
        if (request.method === "OPTIONS")
            return new Response(null, { status: 204, headers: cors });
        // ---- GET /instagram — latest posts for the website gallery (cached at the edge)
        const path = new URL(request.url).pathname.replace(/\/+$/, "");
        if (request.method === "GET" && path === "/instagram") {
            const cache = globalThis.caches?.default;
            const key = new Request(new URL("/instagram", request.url).toString());
            let cached = cache ? await cache.match(key) : undefined;
            if (!cached) {
                const { status, body } = await instagramFeed(env);
                cached = new Response(JSON.stringify(body), {
                    status,
                    headers: { "Content-Type": "application/json", "Cache-Control": `public, max-age=${status === 200 ? IG_CACHE_SECONDS : 60}` },
                });
                if (cache && status === 200)
                    await cache.put(key, cached.clone());
            }
            const out = new Response(cached.body, cached);
            for (const [k, v] of Object.entries(cors))
                out.headers.set(k, v);
            return out;
        }
        if (request.method !== "POST")
            return json(405, { ok: false, error: "Method not allowed" });
        if (!originOk)
            return json(403, { ok: false, error: "Origin not allowed" });
        if (!env.TELEGRAM_BOT_TOKEN || !env.TELEGRAM_CHAT_ID)
            return json(500, { ok: false, error: "Worker not configured" });
        // ---- read + validate body
        const raw = await request.text();
        if (raw.length > MAX_BODY)
            return json(413, { ok: false, error: "Too large" });
        let data;
        try {
            data = JSON.parse(raw);
        }
        catch {
            return json(400, { ok: false, error: "Bad JSON" });
        }
        // Spam traps: hidden "website" field filled, or form sent impossibly fast.
        // Pretend success so bots don't learn anything.
        if (data.website || (typeof data.elapsed === "number" && data.elapsed < MIN_FILL_MS)) {
            return json(200, { ok: true });
        }
        const formKey = String(data.form || "");
        if (!FORM_NAMES[formKey])
            return json(400, { ok: false, error: "Unknown form" });
        if (!Array.isArray(data.fields) || data.fields.length === 0 || data.fields.length > MAX_FIELDS) {
            return json(400, { ok: false, error: "Bad fields" });
        }
        const fields = data.fields
            .filter((f) => Array.isArray(f) && f.length === 2)
            .map(([k, v]) => [clean(k, 80), clean(v, MAX_VALUE)])
            .filter(([k, v]) => k && v);
        const get = (label) => (fields.find(([k]) => k.toLowerCase() === label.toLowerCase()) || [])[1] || "";
        if (formKey === "driver_application" && (!get("Full name") || !get("Phone"))) {
            return json(422, { ok: false, error: "Name and phone are required" });
        }
        if (formKey === "contact" && (!get("Your name") || !get("Email"))) {
            return json(422, { ok: false, error: "Name and email are required" });
        }
        // ---- build Telegram message (HTML mode)
        let heading = FORM_NAMES[formKey];
        if (formKey === "driver_application" && get("Position"))
            heading += ` — ${get("Position").toUpperCase()}`;
        const lines = [`<b>${esc(heading)}</b>`, ""];
        for (const [k, v] of fields) {
            if (k === "Position")
                continue;
            // Telegram turns phone numbers and emails into tappable links by itself
            lines.push(`<b>${esc(k)}:</b> ${esc(v)}`);
        }
        const when = new Date().toLocaleString("en-US", { timeZone: "America/New_York", dateStyle: "medium", timeStyle: "short" });
        lines.push("", `🕒 ${esc(when)} (ET)`);
        if (data.page)
            lines.push(`🔗 ${esc(clean(data.page, 200))}`);
        let text = lines.join("\n");
        if (text.length > 4000)
            text = text.slice(0, 3990) + "…";
        // ---- send to every chat id
        const chatIds = String(env.TELEGRAM_CHAT_ID).split(",").map((s) => s.trim()).filter(Boolean);
        const results = await Promise.all(chatIds.map((chat_id) => fetch(`https://api.telegram.org/bot${env.TELEGRAM_BOT_TOKEN}/sendMessage`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ chat_id, text, parse_mode: "HTML", disable_web_page_preview: true }),
        }).then((r) => r.json())
            .catch((e) => ({ ok: false, description: String(e) }))));
        const sent = results.some((r) => r && r.ok);
        if (!sent) {
            console.log("Telegram error:", JSON.stringify(results));
            return json(502, { ok: false, error: "Could not deliver message" });
        }
        return json(200, { ok: true });
    },
};
function clean(v, max) {
    return String(v ?? "").replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, "").trim().slice(0, max);
}
function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
