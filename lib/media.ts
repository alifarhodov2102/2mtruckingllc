import { site } from "./site";

/** Base URL of our Cloudflare Worker (same one that sends forms to Telegram). */
export const workerBase = site.formEndpoint.replace(/\/+$/, "");

export type MediaItem = {
  id: string;
  type: "photo" | "video";
  url: string; // path on the Worker, e.g. /media/file/uploads/abc.jpg
  title: string;
  size: number;
  date: string;
  w?: number;
  h?: number;
};

export const fileUrl = (m: MediaItem) => `${workerBase}${m.url}`;

export async function fetchMedia(signal?: AbortSignal): Promise<MediaItem[]> {
  if (!workerBase) return [];
  const r = await fetch(`${workerBase}/media`, { signal, cache: "no-store" });
  const d = (await r.json().catch(() => ({}))) as { ok?: boolean; items?: MediaItem[] };
  return d.ok && d.items ? d.items : [];
}

/* ---------------------------------------------------------------- admin */
export const MAX_VIDEO_MB = 95;

export async function adminCall<T = unknown>(path: string, password: string, body?: unknown): Promise<T> {
  const r = await fetch(`${workerBase}${path}`, {
    method: "POST",
    headers: { Authorization: `Bearer ${password}`, "Content-Type": "application/json" },
    body: body ? JSON.stringify(body) : undefined,
  });
  const d = (await r.json().catch(() => ({}))) as { ok?: boolean; error?: string };
  if (!r.ok || !d.ok) throw new Error(d.error || `Error ${r.status}`);
  return d as T;
}

/** Upload one file with progress (fetch has no upload progress, so XHR). */
export function uploadFile(
  file: Blob,
  opts: { password: string; title: string; w?: number; h?: number; onProgress: (pct: number) => void },
): Promise<MediaItem> {
  return new Promise((resolve, reject) => {
    const q = new URLSearchParams({ title: opts.title });
    if (opts.w) q.set("w", String(opts.w));
    if (opts.h) q.set("h", String(opts.h));
    const xhr = new XMLHttpRequest();
    xhr.open("POST", `${workerBase}/admin/upload?${q}`);
    xhr.setRequestHeader("Authorization", `Bearer ${opts.password}`);
    xhr.setRequestHeader("Content-Type", file.type);
    xhr.upload.onprogress = (e) => e.lengthComputable && opts.onProgress(Math.round((e.loaded / e.total) * 100));
    xhr.onload = () => {
      try {
        const d = JSON.parse(xhr.responseText) as { ok?: boolean; item?: MediaItem; error?: string };
        if (xhr.status === 200 && d.ok && d.item) resolve(d.item);
        else reject(new Error(d.error || `Error ${xhr.status}`));
      } catch {
        reject(new Error(xhr.status === 413 ? "File is too big" : `Error ${xhr.status}`));
      }
    };
    xhr.onerror = () => reject(new Error("Connection problem. Try again."));
    xhr.send(file);
  });
}

/**
 * Phone photos are often 5–10 MB. Shrink to max 2000 px JPEG before upload so the gallery stays fast.
 * Falls back to the original file if the browser can't decode it.
 */
export async function preparePhoto(file: File): Promise<{ blob: Blob; w?: number; h?: number }> {
  try {
    const bmp = await createImageBitmap(file, { imageOrientation: "from-image" } as ImageBitmapOptions);
    const scale = Math.min(1, 2000 / Math.max(bmp.width, bmp.height));
    const w = Math.round(bmp.width * scale);
    const h = Math.round(bmp.height * scale);
    const canvas = document.createElement("canvas");
    canvas.width = w;
    canvas.height = h;
    canvas.getContext("2d")!.drawImage(bmp, 0, 0, w, h);
    const blob = await new Promise<Blob | null>((r) => canvas.toBlob(r, "image/jpeg", 0.86));
    return blob ? { blob, w, h } : { blob: file };
  } catch {
    return { blob: file };
  }
}
