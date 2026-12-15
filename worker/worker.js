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
 */
const FORM_NAMES = {
    driver_application: "🚛 NEW DRIVER APPLICATION",
    contact: "📩 NEW WEBSITE INQUIRY",
};
const MAX_BODY = 12_000; // bytes
const MAX_FIELDS = 40;
const MAX_VALUE = 1_000; // chars per field
const MIN_FILL_MS = 2_500; // faster than this = bot
export default {
    async fetch(request, env) {
        const origin = request.headers.get("Origin") || "";
        const allowed = (env.ALLOWED_ORIGINS || "")
            .split(",").map((s) => s.trim()).filter(Boolean);
        const originOk = allowed.length === 0 || allowed.includes(origin);
        const cors = {
            "Access-Control-Allow-Origin": originOk && origin ? origin : allowed[0] || "*",
            "Access-Control-Allow-Methods": "POST, OPTIONS",
            "Access-Control-Allow-Headers": "Content-Type",
            "Access-Control-Max-Age": "86400",
            Vary: "Origin",
        };
        const json = (status, data) => new Response(JSON.stringify(data), { status, headers: { ...cors, "Content-Type": "application/json" } });
        if (request.method === "OPTIONS")
            return new Response(null, { status: 204, headers: cors });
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
