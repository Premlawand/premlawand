# Prem Lawand — Cybersecurity Portfolio

A dark, SOC-style portfolio site for **Prem Lawand**, Cybersecurity Trainee and SOC Analyst L1 candidate. Every section is built from typed data files, so the site, the printable resume, SEO metadata and JSON-LD all stay in sync.

**Stack:** Next.js 15 (App Router) · React 19 · TypeScript · Tailwind CSS v4 · Framer Motion · Lucide Icons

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
public/         Static assets (profile-placeholder.svg)
```

## Getting started

```bash
npm install
cp .env.example .env.local   # optional
npm run dev                  # http://localhost:3000
```

Other scripts: `npm run build`, `npm start`, `npm run lint`, `npm run typecheck`.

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
| `NEXT_PUBLIC_SITE_URL`         | Canonical URL used in metadata, the sitemap, OG tags and JSON-LD. Defaults to `https://premlawand.vercel.app`.                               |
| `NEXT_PUBLIC_CONTACT_ENDPOINT` | Optional form backend (for example a [Formspree](https://formspree.io) endpoint). If unset, the form opens the visitor's email client with the message pre-filled. |

## Deploying to Vercel

1. Push the project to a GitHub, GitLab or Bitbucket repository.
2. Go to [vercel.com/new](https://vercel.com/new), import the repository, and keep the auto-detected **Next.js** preset (build: `next build`, output: `.next`).
3. Under **Settings → Environment Variables**, add:
   - `NEXT_PUBLIC_SITE_URL`: your production URL, e.g. `https://premlawand.vercel.app` or a custom domain
   - `NEXT_PUBLIC_CONTACT_ENDPOINT`: optional
4. Click **Deploy**.
5. (Optional) Add a custom domain under **Settings → Domains**, update `NEXT_PUBLIC_SITE_URL` to match, and redeploy.
6. Submit `https://<your-domain>/sitemap.xml` in [Google Search Console](https://search.google.com/search-console).

To deploy from the CLI instead:

```bash
npm i -g vercel
vercel          # preview deployment
vercel --prod   # production deployment
```
