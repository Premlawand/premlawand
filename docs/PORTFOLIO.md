# Prem Lawand — Cybersecurity Portfolio

**Live:** https://premlawand.prem-lawand-portfolio.workers.dev

A dark, SOC-style portfolio site for **Prem Lawand**, Cybersecurity Trainee and SOC Analyst L1 candidate. Every section is built from typed data files, so the site, the printable resume, SEO metadata and JSON-LD all stay in sync.

**Stack:** Next.js 15 (App Router) · React 19 · TypeScript · Tailwind CSS v4 · Framer Motion · Lucide Icons · Cloudflare Workers (OpenNext)

## Features

- **Sections:** Hero (animated SOC backdrop and terminal card), live stats, About, Skills (filterable, with proficiency meters), Experience timeline with learning roadmap, Labs & Projects (Problem → Solution → Impact → Outcomes), Certifications, Services and Contact.
- **Printable resume** at `/resume`, generated from the same data. "Download PDF" opens the browser's Save-as-PDF dialog with A4 print styles.
- **SEO:** Metadata API, Open Graph and Twitter cards, a dynamic OG image (`/opengraph-image`), JSON-LD (`Person`, `WebSite`, `ProfilePage`), `sitemap.xml`, `robots.txt` and a web manifest.
- **Performance:** fully static output (rebuilt daily via ISR so the "months of experience" figure stays current), `LazyMotion` to keep the animation bundle small, and a CSS-only hero background. The hero content has no JS-gated animation, so LCP isn't held back.
- **Accessibility:** skip link, semantic landmarks, visible focus rings, `aria-*` on interactive controls, respects `prefers-reduced-motion`, and WCAG AA text contrast.
- **Security headers:** HSTS, `X-Frame-Options`, `nosniff`, `Referrer-Policy` and `Permissions-Policy`.

Lighthouse on a local production build: **Accessibility, Best Practices and SEO score 100** on both mobile and desktop. **Performance scores 100 on desktop and 94–95 on mobile** under Lighthouse's simulated slow-4G throttling.

## Project structure

```
app/            Routes: page, /resume, sitemap, robots, manifest, OG image, icon, 404
components/
  layout/       Navbar, Footer
  sections/     Hero, About, Skills, Experience, Projects, Certifications, Stats, Services, Contact
  ui/           Section, SectionHeading, Reveal, Counter, ProfileAvatar, BrandIcons, JsonLd, PrintButton
  effects/      CyberBackground
  providers/    MotionProvider
data/           Resume content: profile, skills, experience, projects, certifications, services
lib/            siteConfig, derived stats, JSON-LD builder, utilities
types/          Shared TypeScript types
public/         Static assets (profile-placeholder.svg, _headers for Cloudflare asset caching)
wrangler.jsonc  Cloudflare Worker config (name, KV binding, assets)
open-next.config.ts  OpenNext adapter config (KV ISR cache + memory queue)
```

## Getting started

```bash
npm install
cp .env.example .env.local   # optional
npm run dev                  # http://localhost:3000
```

Other scripts: `npm run build`, `npm start`, `npm run lint`, `npm run typecheck`, `npm run preview` (runs the site locally in the Cloudflare Workers runtime), `npm run deploy` (builds and deploys to Cloudflare).

## Customization

| What                  | Where                                                                                        |
| --------------------- | -------------------------------------------------------------------------------------------- |
| Name, bio, contact    | `data/profile.ts`                                                                            |
| GitHub link           | Uncomment `github` in `data/profile.ts`. The icon and contact card appear automatically.     |
| Skills & proficiency  | `data/skills.ts` (`3` = hands-on, `2` = working, `1` = foundational)                        |
| Experience / timeline | `data/experience.ts`                                                                         |
| Projects              | `data/projects.ts`                                                                           |
| Certifications        | `data/certifications.ts`                                                                     |
| Services              | `data/services.ts`                                                                           |
| Colors                | `@theme` tokens in `app/globals.css`                                                         |

**Profile photo:** add a square headshot (for example `public/profile.jpg`, at least 400×400), then in `components/ui/ProfileAvatar.tsx` change `src` to `"/profile.jpg"` and remove `unoptimized`.

**Statistics** are derived from the data files (`lib/stats.ts`), so adding a project or certification updates the counters automatically.

## Environment variables

| Variable                       | Purpose                                                                                                                                      |
| ------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL`         | Canonical URL used in metadata, the sitemap, OG tags and JSON-LD. Defaults to `https://premlawand.prem-lawand-portfolio.workers.dev`.                               |
| `NEXT_PUBLIC_CONTACT_ENDPOINT` | Optional form backend (for example a [Formspree](https://formspree.io) endpoint). If unset, the form opens the visitor's email client with the message pre-filled. |

## Deploying to Cloudflare Workers

The site runs on **Cloudflare Workers** (Free plan) through the [OpenNext Cloudflare adapter](https://opennext.js.org/cloudflare), which is Cloudflare's recommended way to run Next.js. Static files are served from Workers Static Assets. ISR pages are cached in a Workers KV namespace (`NEXT_INC_CACHE_KV`) and revalidated through the OpenNext memory queue (the `WORKER_SELF_REFERENCE` service binding).

### Deploy from your machine

```bash
npx wrangler login     # one-time: authorize Wrangler in the browser
npm run deploy         # build with OpenNext and deploy the Worker
```

> OpenNext warns that Windows isn't fully supported. This project builds and deploys fine on Windows, but if you ever hit odd build errors, run the same commands in WSL. Before running `npm run deploy`, stop any running `npm run preview`, because its `workerd` process locks the `.open-next` folder.

### Automatic deploys from GitHub (Workers Builds)

1. Open the Cloudflare dashboard and go to **Workers & Pages → premlawand → Settings → Build**.
2. Under **Git repository**, click **Connect** and authorize the Cloudflare GitHub app for `Premlawand/premlawand`.
3. Set **Build command** to `npx opennextjs-cloudflare build` and **Deploy command** to `npx opennextjs-cloudflare deploy`. Leave the root directory as `/`.
4. Save. Every push to `main` now builds and deploys automatically.

### Custom domain

1. Add your domain to Cloudflare (**Websites → Add a domain**) and switch your registrar's nameservers to the ones Cloudflare shows you.
2. Go to **Workers & Pages → premlawand → Settings → Domains & Routes → Add → Custom domain**, and enter e.g. `premlawand.com` (and optionally `www.premlawand.com`). Cloudflare creates the DNS record and the SSL certificate.
3. Update the fallback URL in `lib/site.ts` (or set `NEXT_PUBLIC_SITE_URL` as a build variable in Workers Builds) to the new domain, then redeploy so canonical URLs, the sitemap and OG tags use it.

### Deploying to Vercel instead

The app is still a standard Next.js project. Import the repo at [vercel.com/new](https://vercel.com/new), set `NEXT_PUBLIC_SITE_URL`, and deploy. The Cloudflare files are ignored there.
