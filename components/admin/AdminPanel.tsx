"use client";

import clsx from "clsx";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowDown, ArrowUp, Check, ImagePlus, LoaderCircle, LogOut, Trash2, TriangleAlert } from "lucide-react";
import { MAX_VIDEO_MB, adminCall, fetchMedia, fileUrl, preparePhoto, uploadFile, workerBase, type MediaItem } from "@/lib/media";

const PW_KEY = "2m-admin";

type Upload = { id: string; name: string; pct: number; error?: string };

export function AdminPanel() {
  const [password, setPassword] = useState<string | null>(null);
  const [checking, setChecking] = useState(true);

  // Remembered sign-in
  useEffect(() => {
    const saved = localStorage.getItem(PW_KEY) || sessionStorage.getItem(PW_KEY);
    if (!saved) return setChecking(false);
    adminCall("/admin/login", saved)
      .then(() => setPassword(saved))
      .catch(() => { localStorage.removeItem(PW_KEY); sessionStorage.removeItem(PW_KEY); })
      .finally(() => setChecking(false));
  }, []);

  if (!workerBase) return <Shell><Notice>Uploads aren’t connected yet. Ask your web developer to finish the setup.</Notice></Shell>;
  if (checking) return <Shell><LoaderCircle className="mx-auto size-8 animate-spin text-steel" /></Shell>;
  if (!password) return <Shell><Login onDone={setPassword} /></Shell>;
  return <Manager password={password} onSignOut={() => { localStorage.removeItem(PW_KEY); sessionStorage.removeItem(PW_KEY); setPassword(null); }} />;
}

/* ---------------------------------------------------------------- layout bits */
function Shell({ children }: { children: React.ReactNode }) {
  return (
    <section className="bg-frost">
      <div className="wrap grid min-h-[70vh] place-items-center py-16">
        <div className="w-full max-w-[440px] rounded-[28px] bg-white p-7 shadow-[0_20px_60px_-30px_rgb(11_20_36/0.35)] sm:p-10">{children}</div>
      </div>
    </section>
  );
}

function Notice({ children }: { children: React.ReactNode }) {
  return <p className="flex gap-3 text-steel"><TriangleAlert className="mt-0.5 size-5 flex-none text-bad" aria-hidden />{children}</p>;
}

/* ---------------------------------------------------------------- sign in */
function Login({ onDone }: { onDone: (pw: string) => void }) {
  const [pw, setPw] = useState("");
  const [remember, setRemember] = useState(true);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setErr("");
    try {
      await adminCall("/admin/login", pw);
      (remember ? localStorage : sessionStorage).setItem(PW_KEY, pw);
      onDone(pw);
    } catch {
      setErr("That password didn’t work. Try again.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <form onSubmit={submit} className="grid gap-5">
      <div>
        <h1 className="display text-[32px] leading-none">Gallery manager</h1>
        <p className="mt-2 text-steel">Add photos and videos to the website.</p>
      </div>
      <div>
        <label htmlFor="pw" className="mb-2 block text-[15px] font-semibold">Password</label>
        <input id="pw" type="password" autoComplete="current-password" value={pw} onChange={(e) => setPw(e.target.value)} className={clsx("field", err ? "border-bad" : "border-line")} autoFocus />
        {err && <span className="mt-2 block text-[15px] font-medium text-bad">{err}</span>}
      </div>
      <label className="flex items-center gap-3 text-[15px]">
        <input type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)} className="size-5 accent-night" />
        Keep me signed in on this device
      </label>
      <button type="submit" disabled={busy || !pw} className="btn btn-night w-full">
        {busy && <LoaderCircle className="size-5 animate-spin" aria-hidden />} Sign in
      </button>
    </form>
  );
}

/* ---------------------------------------------------------------- manager */
function Manager({ password, onSignOut }: { password: string; onSignOut: () => void }) {
  const [items, setItems] = useState<MediaItem[] | null>(null);
  const [uploads, setUploads] = useState<Upload[]>([]);
  const [drag, setDrag] = useState(false);
  const input = useRef<HTMLInputElement>(null);

  const reload = useCallback(() => fetchMedia().then(setItems).catch(() => setItems([])), []);
  useEffect(() => { reload(); }, [reload]);

  const addFiles = async (files: FileList | File[]) => {
    for (const file of Array.from(files)) {
      const id = `${file.name}-${Date.now()}-${Math.random()}`;
      const set = (patch: Partial<Upload>) => setUploads((u) => u.map((x) => (x.id === id ? { ...x, ...patch } : x)));
      setUploads((u) => [...u, { id, name: file.name, pct: 0 }]);

      const isVideo = file.type.startsWith("video/");
      const isPhoto = file.type.startsWith("image/");
      if (!isVideo && !isPhoto) { set({ error: "Not a photo or video" }); continue; }
      if (isVideo && file.size > MAX_VIDEO_MB * 1024 * 1024) {
        set({ error: `Video is ${Math.round(file.size / 1048576)} MB — the limit is ${MAX_VIDEO_MB} MB. Trim it or record in 1080p.` });
        continue;
      }
      try {
        const prepared = isPhoto ? await preparePhoto(file) : { blob: file as Blob };
        const item = await uploadFile(prepared.blob, {
          password, title: "", w: "w" in prepared ? prepared.w : undefined, h: "h" in prepared ? prepared.h : undefined,
          onProgress: (pct) => set({ pct }),
        });
        setItems((list) => [item, ...(list ?? [])]);
        setUploads((u) => u.filter((x) => x.id !== id));
      } catch (e) {
        set({ error: e instanceof Error ? e.message : "Upload failed" });
      }
    }
  };

  const update = async (path: string, body: unknown) => {
    const d = await adminCall<{ items: MediaItem[] }>(path, password, body);
    setItems(d.items);
  };

  const move = (i: number, dir: -1 | 1) => {
    if (!items) return;
    const next = [...items];
    const j = i + dir;
    if (j < 0 || j >= next.length) return;
    [next[i], next[j]] = [next[j], next[i]];
    setItems(next);
    update("/admin/reorder", { ids: next.map((x) => x.id) }).catch(reload);
  };

  return (
    <section className="bg-frost">
      <div className="wrap py-10 md:py-14">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="display text-[clamp(32px,4.6vw,48px)] leading-none">Gallery manager</h1>
            <p className="mt-2 text-steel">What you add here shows on the <Link href="/gallery/" className="font-semibold text-night underline">gallery page</Link> right away.</p>
          </div>
          <button type="button" onClick={onSignOut} className="btn btn-line-dark min-h-11 px-5 text-[15px]"><LogOut className="size-4" aria-hidden /> Sign out</button>
        </div>

        {/* Drop zone */}
        <div
          onDragOver={(e) => { e.preventDefault(); setDrag(true); }}
          onDragLeave={() => setDrag(false)}
          onDrop={(e) => { e.preventDefault(); setDrag(false); addFiles(e.dataTransfer.files); }}
          className={clsx("grid place-items-center rounded-[28px] border-2 border-dashed bg-white px-6 py-12 text-center transition-colors", drag ? "border-night bg-ice/20" : "border-night/20")}
        >
          <ImagePlus className="mb-4 size-10 text-night" aria-hidden />
          <button type="button" onClick={() => input.current?.click()} className="btn btn-night">Add photos or videos</button>
          <p className="mt-4 max-w-md text-[15px] text-steel">
            Pick from your phone or computer, or drag files here. Photos are resized automatically. Videos up to {MAX_VIDEO_MB} MB.
          </p>
          <input ref={input} type="file" accept="image/*,video/*" multiple hidden onChange={(e) => { if (e.target.files) addFiles(e.target.files); e.target.value = ""; }} />
        </div>

        {/* Upload progress */}
        {uploads.length > 0 && (
          <ul className="mt-6 grid gap-3">
            {uploads.map((u) => (
              <li key={u.id} className="rounded-2xl bg-white p-4">
                <div className="flex items-center justify-between gap-4 text-[15px]">
                  <span className="truncate font-semibold">{u.name}</span>
                  {u.error ? (
                    <button type="button" onClick={() => setUploads((x) => x.filter((y) => y.id !== u.id))} className="text-steel underline">Dismiss</button>
                  ) : (
                    <span className="text-steel">{u.pct}%</span>
                  )}
                </div>
                {u.error ? (
                  <p className="mt-2 text-[15px] font-medium text-bad">{u.error}</p>
                ) : (
                  <div className="mt-3 h-2 overflow-hidden rounded-full bg-frost"><div className="h-full rounded-full bg-night transition-[width]" style={{ width: `${u.pct}%` }} /></div>
                )}
              </li>
            ))}
          </ul>
        )}

        {/* Library */}
        <h2 className="wide mt-12 mb-5 text-[20px] font-bold">On the website {items && <span className="font-normal text-steel">({items.length})</span>}</h2>
        {items === null ? (
          <LoaderCircle className="size-6 animate-spin text-steel" />
        ) : items.length === 0 ? (
          <p className="text-steel">Nothing uploaded yet. The gallery shows the built-in truck photos until you add your own.</p>
        ) : (
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((m, i) => (
              <Card key={m.id} item={m} first={i === 0} last={i === items.length - 1}
                onMove={(d) => move(i, d)}
                onTitle={(title) => update("/admin/update", { id: m.id, title })}
                onDelete={() => update("/admin/delete", { id: m.id })} />
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}

function Card({ item, first, last, onMove, onTitle, onDelete }: {
  item: MediaItem; first: boolean; last: boolean;
  onMove: (d: -1 | 1) => void; onTitle: (t: string) => Promise<void>; onDelete: () => Promise<void>;
}) {
  const [title, setTitle] = useState(item.title);
  const [saved, setSaved] = useState(false);
  const [confirm, setConfirm] = useState(false);
  const [busy, setBusy] = useState(false);

  const save = async () => {
    if (title.trim() === item.title) return;
    await onTitle(title.trim()).catch(() => {});
    setSaved(true);
    setTimeout(() => setSaved(false), 1500);
  };

  return (
    <li className="overflow-hidden rounded-[22px] bg-white">
      <div className="relative aspect-[4/3] bg-night">
        {item.type === "video" ? (
          <video src={`${fileUrl(item)}#t=0.5`} preload="metadata" muted playsInline controls className="size-full object-contain" />
        ) : (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={fileUrl(item)} alt="" className="size-full object-cover" />
        )}
      </div>
      <div className="grid gap-3 p-4">
        <div className="relative">
          <label htmlFor={`t-${item.id}`} className="sr-only">Caption</label>
          <input id={`t-${item.id}`} value={title} onChange={(e) => setTitle(e.target.value)} onBlur={save}
            onKeyDown={(e) => e.key === "Enter" && (e.target as HTMLInputElement).blur()}
            placeholder="Add a caption (optional)" maxLength={120} className="field min-h-12 border-line pr-10 text-[15px]" />
          {saved && <Check className="absolute top-1/2 right-3 size-5 -translate-y-1/2 text-ok" aria-label="Saved" />}
        </div>
        <div className="flex items-center gap-2">
          <button type="button" disabled={first} onClick={() => onMove(-1)} aria-label="Move earlier" className="grid size-11 place-items-center rounded-full border border-line disabled:opacity-30"><ArrowUp className="size-4" /></button>
          <button type="button" disabled={last} onClick={() => onMove(1)} aria-label="Move later" className="grid size-11 place-items-center rounded-full border border-line disabled:opacity-30"><ArrowDown className="size-4" /></button>
          <span className="flex-1" />
          {confirm ? (
            <>
              <button type="button" onClick={() => setConfirm(false)} className="btn btn-line-dark min-h-11 px-4 text-[14px]">Keep</button>
              <button type="button" disabled={busy} onClick={async () => { setBusy(true); await onDelete().catch(() => setBusy(false)); }}
                className="btn min-h-11 bg-bad px-4 text-[14px] text-white hover:bg-bad/90">
                {busy && <LoaderCircle className="size-4 animate-spin" aria-hidden />} Delete
              </button>
            </>
          ) : (
            <button type="button" onClick={() => setConfirm(true)} className="btn btn-line-dark min-h-11 px-4 text-[14px]"><Trash2 className="size-4" aria-hidden /> Remove</button>
          )}
        </div>
      </div>
    </li>
  );
}
