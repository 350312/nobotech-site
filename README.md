# Nobotech Solution Ltd — Website

Next.js 14 + Tailwind CSS starter for the Nobotech Solution Ltd company site.

## Design tokens
- **Colors**: `#4C6FFF` (brand blue) → `#8B3FF0` (brand purple) gradient, `#0B0F19` ink, `#F6F7FB` paper, `#5B6478` slate text, `#E4E7F0` hairline.
- **Type**: Space Grotesk (display/headings), Inter (body), IBM Plex Mono (labels/eyebrows).
- **Signature element**: a node-and-line motif (`.node-divider`, `NodeNetwork.js`) echoing the company logo, used as section labels and the hero visual.

## Run it locally
```bash
npm install
npm run dev
```
Then open http://localhost:3000

## Project structure
```
app/
  layout.js       — root layout + page metadata
  page.js          — assembles the homepage
  globals.css      — fonts, base styles, node-divider signature
components/
  Navbar.js
  Hero.js
  NodeNetwork.js   — animated SVG hero graphic
  Services.js
  Approach.js      — 4-step process (Discover → Design → Build → Run)
  Blog.js
  Careers.js
  Contact.js
  Footer.js
public/
  logo.png         — your uploaded logo
```

## Next steps
1. Replace placeholder blog posts in `components/Blog.js` with real content.
2. Wire the contact form in `components/Contact.js` to Formspree, Resend, or your own API route.
3. Add real job listings to `components/Careers.js`.
4. Deploy: push to GitHub, then import the repo in [Vercel](https://vercel.com) — it will auto-detect Next.js.
5. Point your domain (e.g. `nobotechsolution.com`) to Vercel in your DNS settings.
