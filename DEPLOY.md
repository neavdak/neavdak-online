# Deploying `neavdak.online` (Free Hosting + Custom Email)

Everything in this folder (`neavdak-online/`) is pure static HTML/CSS/JS + `resume.pdf` with zero build step required.

---

## Option A — Cloudflare Pages (Recommended: Free HTTPS + `_redirects` + Custom Email)

1. Push the contents of `neavdak-online/` to a new GitHub repo (e.g. `neavdak/neavdak.online`) or upload directly in Cloudflare Pages.
2. In **Cloudflare Dashboard → Workers & Pages → Create → Pages**:
   - Connect your repo (or drag-and-drop upload the `neavdak-online` folder).
   - **Build command:** *(leave empty)*
   - **Build output directory:** `/` *(or `.`)*
3. Under your Pages project → **Custom domains → Set up a custom domain**, add `neavdak.online` (and `www.neavdak.online`). Cloudflare configures SSL and DNS automatically if your domain uses Cloudflare DNS.
4. **Shortlinks included automatically via `_redirects`:**
   - `https://neavdak.online/resume` → `/resume.pdf`
   - `https://neavdak.online/linkedin` → your LinkedIn
   - `https://neavdak.online/github` → your GitHub
   - `https://neavdak.online/leetcode` → your LeetCode
5. **Free Custom Email (`naveed@neavdak.online`):**
   - In **Cloudflare Dashboard → Email → Email Routing**, enable routing and forward `naveed@neavdak.online` → `neavdak@gmail.com`.

---

## Option B — GitHub Pages (Free)

1. Create a public repo named `neavdak.github.io` (or `neavdak-online`) and push the contents of `neavdak-online/` to `main`.
2. Go to **Settings → Pages → Source: Deploy from a branch (`main` / `/root`)**.
3. The included `CNAME` file (`neavdak.online`) configures your custom domain.
4. At your domain registrar's DNS panel, add:
   - Four `A` records for `@` pointing to GitHub Pages IPs (`185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`)
   - One `CNAME` record for `www` pointing to `neavdak.github.io`
5. Tick **Enforce HTTPS** once DNS propagates.

---

## Step After Going Live — Get Indexed on Google Fast

1. Open **Google Search Console** (`search.google.com/search-console`), verify `neavdak.online` via DNS TXT record.
2. Submit `https://neavdak.online/sitemap.xml`.
3. Run **URL Inspection** on `https://neavdak.online/` and click **Request Indexing**.
4. Add `https://neavdak.online` to your GitHub profile bio/sidebar and LinkedIn Featured/Contact Info so Google connects all your profiles together.
