# Allegro Enterprises website

Next.js (static export) site for [allegro.org.in](https://allegro.org.in), hosted on Hostinger.

## How it deploys
1. Push to `main`.
2. GitHub Actions builds the site (`npm run build` → `out/`) and publishes it to the `deploy` branch.
3. Hostinger auto-deploys the `deploy` branch to the website.

Do not edit the `deploy` branch by hand — it is overwritten on every build.

## Local development
```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static output in out/
```

## Launch checklist
- Set `INDEXABLE = true` in `lib/site.ts`.
- Uncomment the HTTPS / non-www redirect in `public/.htaccess`.
