# 2M TRUCKING LLC — website

**Stack:** Next.js 16 (App Router, static export) · React 19 · TypeScript · Tailwind CSS 4 · React Hook Form + Zod · Motion · Lucide icons
**Hosting:** GitHub Pages (auto-deploy with GitHub Actions) · **Forms:** Cloudflare Worker → Telegram

```
app/                     Pages (one folder = one URL)
  page.tsx               Home  /
  about/ services/ history/ gallery/ contact/
  apply/                 Driver application  /apply/?type=company | owner
  privacy/ cookie-policy/ terms-of-service/
  layout.tsx             Header, footer, fonts, SEO
  globals.css            Tailwind theme (colors, fonts, buttons)
components/
  layout/                Header, Footer, Logo, MobileBar
  sections/              Hero, cards, hiring, partners, CTA, stats, legal
  forms/                 DriverApplicationForm, ContactForm, field components
  gallery/               Gallery + lightbox
lib/
  site.ts                ← Phone, email, address, DOT/MC, nav, gallery, hiring text
  forms.ts               Form validation (Zod) + sending
worker/                  Cloudflare Worker (index.ts = source, worker.js = paste-ready)
public/                  Images, videos, CNAME, old *.html redirects
.github/workflows/       Auto-deploy to GitHub Pages
```

---

## O'zbekcha qo'llanma

### Kompyuterda ishga tushirish (ixtiyoriy)
[Node.js 22](https://nodejs.org) o'rnating, keyin papkada:
```bash
npm install
npm run dev        # http://localhost:3000
```
Formani lokal sinash uchun `.env.example` ni `.env.local` deb nusxalab, Worker manzilini yozing.

### 1. Telegram bot
1. Telegram → **@BotFather** → `/newbot` → nom va username bering.
2. **Token**ni saqlang (`1234567890:AAH...`). Uni hech qayerga — GitHub'ga ham — yozmang.

### 2. Chat ID
- **Guruhga kelsin:** guruh oching → botni qo'shing → guruhga `/start@bot_username` yozing.
- **O'zingizga kelsin:** botni ochib `/start` bosing.

Brauzerda: `https://api.telegram.org/botTOKEN/getUpdates` → `"chat":{"id": ...}` raqami — bu **CHAT_ID** (guruhda `-100...`).

### 3. Cloudflare Worker (bepul)
1. https://dash.cloudflare.com → **Workers & Pages → Create → Create Worker** → nom `2m-forms` → **Deploy**.
2. **Edit code** → hamma kodni o'chirib, `worker/worker.js` ichidagini joylang → **Deploy**.
3. **Settings → Variables and Secrets**:
   | Name | Type | Value |
   |---|---|---|
   | `TELEGRAM_BOT_TOKEN` | Secret | bot token |
   | `TELEGRAM_CHAT_ID` | Secret | chat ID (bir nechta: `-100111,-100222`) |
   | `ALLOWED_ORIGINS` | Text | `https://2mtrucking.com,https://www.2mtrucking.com` |
4. Worker manzilini nusxalang: `https://2m-forms.<nom>.workers.dev`

*(Terminalni bilsangiz: `cd worker && npx wrangler deploy` va `npx wrangler secret put ...`.)*

### 4. GitHub'ga yuklash
1. Repo'dagi **eski fayllarning hammasini o'chiring** va shu papkadagi fayllarni qo'ying (`node_modules`, `.next`, `out` yuklanmaydi — `.gitignore` bor).
   ```bash
   git clone https://github.com/USERNAME/2mtruckingllc.git && cd 2mtruckingllc
   git rm -r -q .
   # yangi papkadagi hamma fayllarni (yashirin .github va .gitignore bilan) shu yerga nusxalang
   git add -A && git commit -m "Rebuild site with Next.js + driver applications" && git push
   ```
2. Repo → **Settings → Pages → Build and deployment → Source: GitHub Actions**.
3. Repo → **Settings → Secrets and variables → Actions → Variables → New repository variable**:
   `NEXT_PUBLIC_FORM_ENDPOINT` = Worker manzili.
4. **Actions** tab → "Deploy to GitHub Pages" yashil ✓ bo'lishini kuting (1–2 daqiqa). Keyin **Settings → Pages**'da domen `2mtrucking.com` va **Enforce HTTPS** yoqilganini tekshiring.

Har safar `main` ga push qilsangiz, sayt o'zi qayta yig'ilib, yangilanadi.

### 5. Tekshirish
`https://2mtrucking.com/apply/` → test ariza yuboring → Telegram'ga xabar kelishi kerak.
Kelmasa: Cloudflare → Worker → **Logs**. Odatda token/chat ID xato yoki bot guruhga qo'shilmagan bo'ladi.

### Matnni o'zgartirish
- Telefon, email, manzil, DOT/MC, gallery, haydovchi afzalliklari → **`lib/site.ts`**
- Ranglar, shriftlar → **`app/globals.css`** (`@theme`)
- Forma maydonlari → **`lib/forms.ts`** + **`components/forms/`**

Eski manzillar (`/about.html` va h.k.) avtomatik yangi manzillarga (`/about/`) yo'naltiriladi.


---

## Adding photos & videos (for the 2M Trucking team)

1. Open **https://2mtrucking.com/admin/** on your phone or computer.
2. Enter the password and tap **Sign in**.
3. Tap **Add photos or videos** and pick files. They upload and appear on the gallery page right away.
4. Type a caption under any item if you like. Use the arrows to change the order, **Remove** to take it off the site.

Videos can be up to 95 MB (about 1 minute in 1080p). If a video is bigger, trim it or record in 1080p.
iPhone tip: Settings → Camera → Formats → **Most Compatible**, so videos play in every browser.

### One-time setup (developer)
Cloudflare → **R2** → create bucket `2m-media`.
Worker `2m-forms` → **Settings → Bindings → Add → R2 bucket**: variable `MEDIA`, bucket `2m-media`.
Worker → **Settings → Variables and Secrets**: Secret `ADMIN_PASSWORD` = the password for /admin.
Paste the new `worker/worker.js` into the Worker and **Deploy**.
