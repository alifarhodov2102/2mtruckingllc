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
 * Photo & video uploads for the website gallery (optional):
 *   MEDIA            (R2 bucket binding)  — where uploaded files are stored
 *   ADMIN_PASSWORD   (secret)             — password for https://2mtrucking.com/admin/
 */

const FORM_NAMES: Record<string, string> = {
  driver_application: "🚛 NEW DRIVER APPLICATION",
  contact: "📩 NEW WEBSITE INQUIRY",
};
const MAX_BODY = 12_000;  // bytes
const MAX_FIELDS = 40;
const MAX_VALUE = 1_000;   // chars per field
const MIN_FILL_MS = 2_500; // faster than this = bot

interface R2Object {
  key: string;
  size: number;
  httpEtag: string;
  httpMetadata?: { contentType?: string };
}
interface R2ObjectBody extends R2Object {
  body: ReadableStream;
  json<T>(): Promise<T>;
}
interface R2Bucket {
  get(key: string, opts?: { range?: { offset: number; length?: number } }): Promise<R2ObjectBody | null>;
  head(key: string): Promise<R2Object | null>;
  put(key: string, value: ReadableStream | string, opts?: { httpMetadata?: { contentType?: string; cacheControl?: string } }): Promise<R2Object>;
  delete(key: string | string[]): Promise<void>;
}

export interface Env {
  TELEGRAM_BOT_TOKEN: string;
  TELEGRAM_CHAT_ID: string;
  ALLOWED_ORIGINS?: string;
  ADMIN_PASSWORD?: string; // password for /admin on the website
  MEDIA?: R2Bucket;        // R2 bucket binding for uploaded photos & videos
}

/* ------------------------------------------------------------------ Media library (R2) */
type MediaItem = {
  id: string;
  type: "photo" | "video";
  key: string;
  url: string; // path on this Worker
  title: string;
  size: number;
  date: string;
  w?: number;
  h?: number;
};

const INDEX_KEY = "index.json";
const MAX_UPLOAD = 95 * 1024 * 1024; // Cloudflare free plan accepts request bodies up to 100 MB
const TYPES: Record<string, { ext: string; kind: "photo" | "video" }> = {
  "image/jpeg": { ext: "jpg", kind: "photo" },
  "image/png": { ext: "png", kind: "photo" },
  "image/webp": { ext: "webp", kind: "photo" },
  "video/mp4": { ext: "mp4", kind: "video" },
  "video/quicktime": { ext: "mov", kind: "video" },
  "video/webm": { ext: "webm", kind: "video" },
};

async function readIndex(env: Env): Promise<MediaItem[]> {
  const obj = await env.MEDIA!.get(INDEX_KEY);
  return obj ? ((await obj.json<MediaItem[]>()) ?? []) : [];
}
async function writeIndex(env: Env, items: MediaItem[]) {
  await env.MEDIA!.put(INDEX_KEY, JSON.stringify(items), { httpMetadata: { contentType: "application/json" } });
}

function isAdmin(request: Request, env: Env): boolean {
  const pw = env.ADMIN_PASSWORD || "";
  const got = (request.headers.get("Authorization") || "").replace(/^Bearer\s+/i, "");
  if (!pw || got.length !== pw.length) return false;
  let diff = 0;
  for (let i = 0; i < pw.length; i++) diff |= pw.charCodeAt(i) ^ got.charCodeAt(i);
  return diff === 0;
}

/** Stream a stored file, with Range support so videos can seek. */
async function serveFile(request: Request, env: Env, key: string, cors: Record<string, string>): Promise<Response> {
  const head = await env.MEDIA!.head(key);
  if (!head) return new Response("Not found", { status: 404, headers: cors });
  const headers: Record<string, string> = {
    ...cors,
    "Content-Type": head.httpMetadata?.contentType || "application/octet-stream",
    "Cache-Control": "public, max-age=31536000, immutable",
    "Accept-Ranges": "bytes",
    ETag: head.httpEtag,
  };
  const range = /^bytes=(\d*)-(\d*)$/.exec(request.headers.get("Range") || "");
  if (range && (range[1] || range[2])) {
    let start = range[1] ? Number(range[1]) : Math.max(0, head.size - Number(range[2]));
    let end = range[1] && range[2] ? Number(range[2]) : head.size - 1;
    end = Math.min(end, head.size - 1);
    if (start > end) return new Response(null, { status: 416, headers: { ...headers, "Content-Range": `bytes */${head.size}` } });
    const part = await env.MEDIA!.get(key, { range: { offset: start, length: end - start + 1 } });
    if (!part) return new Response("Not found", { status: 404, headers: cors });
    return new Response(request.method === "HEAD" ? null : part.body, {
      status: 206,
      headers: { ...headers, "Content-Range": `bytes ${start}-${end}/${head.size}`, "Content-Length": String(end - start + 1) },
    });
  }
  const full = request.method === "HEAD" ? null : await env.MEDIA!.get(key);
  return new Response(full ? full.body : null, { headers: { ...headers, "Content-Length": String(head.size) } });
}

async function handleMedia(request: Request, env: Env, path: string, cors: Record<string, string>): Promise<Response | null> {
  const json = (status: number, data: unknown, extra: Record<string, string> = {}) =>
    new Response(JSON.stringify(data), { status, headers: { ...cors, "Content-Type": "application/json", ...extra } });

  if (!path.startsWith("/media") && !path.startsWith("/admin")) return null;
  if (!env.MEDIA) return json(503, { ok: false, error: "Media storage is not connected" });

  // Public: list + files
  if ((request.method === "GET" || request.method === "HEAD") && path === "/media") {
    return json(200, { ok: true, items: await readIndex(env) }, { "Cache-Control": "public, max-age=30" });
  }
  if ((request.method === "GET" || request.method === "HEAD") && path.startsWith("/media/file/")) {
    return serveFile(request, env, decodeURIComponent(path.slice("/media/file/".length)), cors);
  }

  // Admin: everything below needs the password
  if (request.method !== "POST") return json(405, { ok: false, error: "Method not allowed" });
  if (!isAdmin(request, env)) {
    await new Promise((r) => setTimeout(r, 800)); // slow down password guessing
    return json(401, { ok: false, error: "Wrong password" });
  }

  if (path === "/admin/login") return json(200, { ok: true });

  if (path === "/admin/upload") {
    const url = new URL(request.url);
    const type = (request.headers.get("Content-Type") || "").split(";")[0].trim().toLowerCase();
    const size = Number(request.headers.get("Content-Length") || 0);
    const t = TYPES[type];
    if (!t) return json(415, { ok: false, error: "Only JPG, PNG, WEBP photos and MP4, MOV, WEBM videos" });
    if (!size || size > MAX_UPLOAD) return json(413, { ok: false, error: "File is larger than 95 MB" });
    if (!request.body) return json(400, { ok: false, error: "Empty file" });

    const id = `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 7)}`;
    const key = `uploads/${id}.${t.ext}`;
    await env.MEDIA.put(key, request.body, { httpMetadata: { contentType: type, cacheControl: "public, max-age=31536000, immutable" } });
    const item: MediaItem = {
      id,
      type: t.kind,
      key,
      url: `/media/file/${key}`,
      title: (url.searchParams.get("title") || "").trim().slice(0, 120),
      size,
      date: new Date().toISOString(),
      w: Number(url.searchParams.get("w")) || undefined,
      h: Number(url.searchParams.get("h")) || undefined,
    };
    const items = await readIndex(env);
    items.unshift(item);
    await writeIndex(env, items);
    return json(200, { ok: true, item });
  }

  if (path === "/admin/update" || path === "/admin/delete" || path === "/admin/reorder") {
    const body = (await request.json().catch(() => ({}))) as { id?: string; title?: string; ids?: string[] };
    let items = await readIndex(env);
    if (path === "/admin/reorder" && Array.isArray(body.ids)) {
      const pos = new Map(body.ids.map((id, i) => [id, i]));
      items.sort((a, b) => (pos.get(a.id) ?? 1e9) - (pos.get(b.id) ?? 1e9));
    } else {
      const item = items.find((i) => i.id === body.id);
      if (!item) return json(404, { ok: false, error: "Not found" });
      if (path === "/admin/update") item.title = String(body.title ?? "").trim().slice(0, 120);
      if (path === "/admin/delete") {
        await env.MEDIA.delete(item.key);
        items = items.filter((i) => i.id !== item.id);
      }
    }
    await writeIndex(env, items);
    return json(200, { ok: true, items });
  }

  return json(404, { ok: false, error: "Not found" });
}

type Payload = {
  form?: string;
  fields?: unknown[];
  page?: string;
  website?: string;
  elapsed?: number;
};

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const origin = request.headers.get("Origin") || "";
    const allowed = (env.ALLOWED_ORIGINS || "")
      .split(",").map((s) => s.trim()).filter(Boolean);
    const originOk = allowed.length === 0 || allowed.includes(origin);
    const cors = {
      "Access-Control-Allow-Origin": originOk && origin ? origin : allowed[0] || "*",
      "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type, Authorization, Range",
      "Access-Control-Expose-Headers": "Content-Range, Content-Length, Accept-Ranges",
      "Access-Control-Max-Age": "86400",
      Vary: "Origin",
    };
    const json = (status: number, data: unknown) =>
      new Response(JSON.stringify(data), { status, headers: { ...cors, "Content-Type": "application/json" } });

    if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: cors });

    // ---- media library (/media, /media/file/…, /admin/…)
    const path = new URL(request.url).pathname.replace(/\/+$/, "") || "/";
    const media = await handleMedia(request, env, path, cors);
    if (media) return media;

    if (request.method !== "POST") return json(405, { ok: false, error: "Method not allowed" });
    if (!originOk) return json(403, { ok: false, error: "Origin not allowed" });
    if (!env.TELEGRAM_BOT_TOKEN || !env.TELEGRAM_CHAT_ID) return json(500, { ok: false, error: "Worker not configured" });

    // ---- read + validate body
    const raw = await request.text();
    if (raw.length > MAX_BODY) return json(413, { ok: false, error: "Too large" });
    let data: Payload;
    try { data = JSON.parse(raw) as Payload; } catch { return json(400, { ok: false, error: "Bad JSON" }); }

    // Spam traps: hidden "website" field filled, or form sent impossibly fast.
    // Pretend success so bots don't learn anything.
    if (data.website || (typeof data.elapsed === "number" && data.elapsed < MIN_FILL_MS)) {
      return json(200, { ok: true });
    }

    const formKey = String(data.form || "");
    if (!FORM_NAMES[formKey]) return json(400, { ok: false, error: "Unknown form" });
    if (!Array.isArray(data.fields) || data.fields.length === 0 || data.fields.length > MAX_FIELDS) {
      return json(400, { ok: false, error: "Bad fields" });
    }

    const fields = data.fields
      .filter((f): f is [unknown, unknown] => Array.isArray(f) && f.length === 2)
      .map(([k, v]) => [clean(k, 80), clean(v, MAX_VALUE)] as [string, string])
      .filter(([k, v]) => k && v);

    const get = (label: string) => (fields.find(([k]) => k.toLowerCase() === label.toLowerCase()) || [])[1] || "";
    if (formKey === "driver_application" && (!get("Full name") || !get("Phone"))) {
      return json(422, { ok: false, error: "Name and phone are required" });
    }
    if (formKey === "contact" && (!get("Your name") || !get("Email"))) {
      return json(422, { ok: false, error: "Name and email are required" });
    }

    // ---- build Telegram message (HTML mode)
    let heading = FORM_NAMES[formKey];
    if (formKey === "driver_application" && get("Position")) heading += ` — ${get("Position").toUpperCase()}`;

    const lines = [`<b>${esc(heading)}</b>`, ""];
    for (const [k, v] of fields) {
      if (k === "Position") continue;
      // Telegram turns phone numbers and emails into tappable links by itself
      lines.push(`<b>${esc(k)}:</b> ${esc(v)}`);
    }
    const when = new Date().toLocaleString("en-US", { timeZone: "America/New_York", dateStyle: "medium", timeStyle: "short" });
    lines.push("", `🕒 ${esc(when)} (ET)`);
    if (data.page) lines.push(`🔗 ${esc(clean(data.page, 200))}`);

    let text = lines.join("\n");
    if (text.length > 4000) text = text.slice(0, 3990) + "…";

    // ---- send to every chat id
    const chatIds = String(env.TELEGRAM_CHAT_ID).split(",").map((s) => s.trim()).filter(Boolean);
    const results = await Promise.all(chatIds.map((chat_id) =>
      fetch(`https://api.telegram.org/bot${env.TELEGRAM_BOT_TOKEN}/sendMessage`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ chat_id, text, parse_mode: "HTML", disable_web_page_preview: true }),
      }).then((r) => r.json() as Promise<{ ok: boolean; description?: string }>)
        .catch((e) => ({ ok: false, description: String(e) }))
    ));

    const sent = results.some((r) => r && r.ok);
    if (!sent) {
      console.log("Telegram error:", JSON.stringify(results));
      return json(502, { ok: false, error: "Could not deliver message" });
    }
    return json(200, { ok: true });
  },
};

function clean(v: unknown, max: number): string {
  return String(v ?? "").replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, "").trim().slice(0, max);
}
function esc(s: string): string {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
