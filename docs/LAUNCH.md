# Launch checklist (Netlify)

## 1. Deploy (5 min)
1. https://app.netlify.com → sign up / log in **with GitHub**.
2. **Add new site → Import an existing project → GitHub → `prajval151-cell/Construction`**.
3. Build settings come from `netlify.toml` (`npm run build`, publish `dist`, Node 22). Click **Deploy**.
4. **Site configuration → Change site name** → e.g. `aarav-construction` → https://aarav-construction.netlify.app
Every push to `main` (including edits made in /admin) redeploys automatically.

## 2. Turn on the editor login (/admin)
The editor (Decap CMS, `public/admin/config.yml`) logs in with GitHub through Netlify:
1. GitHub → **Settings → Developer settings → OAuth Apps → New OAuth App**
   - Homepage URL: the Netlify site URL
   - Authorization callback URL: `https://api.netlify.com/auth/done`
   - Create, then **Generate a new client secret**.
2. Netlify → **Site configuration → Access & security → OAuth → Install provider → GitHub** → paste Client ID + Secret.
3. GitHub repo → **Settings → Collaborators → Add people** → the owner's GitHub username, **Write** access.
4. Open `<site>/admin` → Login with GitHub → edit something small → Publish → check the commit lands on `main` and the site rebuilds.
   *Not yet tested end to end:* the CMS was verified to load and parse its config, but saving needs this live login. On the first test, upload one photo to a project and confirm the build passes (image paths are written relative to the content file).

Why not Netlify Identity (as first planned in CLAUDE.md): Netlify has been phasing Identity out; GitHub login has no extra service to maintain.

## 3. Leads
- Site-visit form → **Netlify → Forms → site-visit** (detected automatically on deploy).
- **Forms → Form notifications → Add notification → Email** → the owner's email.
- Google Sheet (optional): Netlify form notification → **Outgoing webhook** to a Google Apps Script web app, or Zapier "Netlify → Google Sheets".
- Set the WhatsApp number in /admin → Company details, so the WhatsApp buttons go live.

## 4. Domain (milestone 10)
1. Back up the old site first (it's a Next.js app on the current host; keep its files and DNS records).
2. Netlify → **Domain management → Add a domain** → `aaravconstructioncompany.com` (+ `www`).
3. At the registrar, point DNS as Netlify shows (Netlify DNS nameservers, or A/ALIAS + CNAME). HTTPS is issued automatically.
4. Update `site_url` in `public/admin/config.yml` and the OAuth app's homepage URL if they changed.

## 5. Before announcing
- Test on a phone **inside Instagram's in-app browser** (open the link from an Instagram DM).
- Submit the form once and confirm the email arrives.
- Lighthouse (mobile) ≥ 85 performance, ≥ 95 accessibility/SEO.
