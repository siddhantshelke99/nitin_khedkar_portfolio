# Dr. Nitin K. Khedkar — Personal Portfolio

A modern, responsive single-page portfolio for **Dr. Nitin K. Khedkar**, Dean – Integrated Education & Upskilling and Director – School of Polytechnic, MIT World Peace University (MIT-WPU), Pune.

Built with Next.js (App Router), TypeScript, Tailwind CSS v4, Framer Motion and lucide-react.

## Quick start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
npm run build     # production build
npm run start     # serve the production build
npm run typecheck # TypeScript check without emitting files
```

Requires Node.js 20.9 or newer (tested on Node 22).

## Editing content

All written content lives in **`data/profile.ts`**. Update that file to change:

- Navigation links, site URL, SEO title/description/keywords
- Name, role lines, tagline, intro, photo and logo paths
- Stats shown in the animated counter bar
- About text, current role, NEP 2020 framework steps and emerging areas
- Education, experience timeline, achievements, research, books, leadership, teaching philosophy and memberships
- Contact details and WhatsApp number

The contact email is set to **nkkhedkar@gmail.com**.

### Placeholders to replace before launch

| Item | Where | Current placeholder |
| --- | --- | --- |
| LinkedIn URL | `profile.contact.linkedinUrl` | `https://www.linkedin.com/in/your-profile` |
| Book covers | `profile.books[].coverImage` | `null` (styled CSS cover with "Cover placeholder") |
| Live domain | `NEXT_PUBLIC_SITE_URL` env var | `https://drnitinkhedkar.vercel.app` |

Placeholders are also marked in the UI (the LinkedIn card and footer show **(placeholder)**; book covers show **Cover placeholder**).

To add real book covers, put images in `public/images/books/` (for example `reimagining-higher-education.jpg`, 2:3 aspect ratio) and set `coverImage` to `/images/books/reimagining-higher-education.jpg`.

The images in `public/images/` were prepared from the supplied university profile card:

- `portrait.jpg` — square crop inside the blue ring; the site adds the circular frame and ring in CSS.
- `mit-wpu-logo.png` — transparent-background logo for the navbar and footer.

## WhatsApp contact

The WhatsApp number **+91 98508 28260** is stored in `profile.contact.whatsappNumber` as `919850828260`.

Every WhatsApp link uses `https://wa.me/919850828260?text=...`, so a click opens a chat with a pre-filled message:

- Floating WhatsApp button (bottom-right): opens a chat with the default message.
- Contact card and footer links: same default message.
- **Send on WhatsApp** button in the contact form: pre-fills the visitor's name, email and message.

Change `whatsappDefaultMessage` in `data/profile.ts` to edit the default text.

## Contact form

The form is UI only and stores nothing. It has two actions:

1. **Send via Email** — opens the visitor's email app using a `mailto:` link with the subject and body pre-filled.
2. **Send on WhatsApp** — opens WhatsApp with the composed message pre-filled.

Both actions validate the fields first and use the visitor's own email or WhatsApp app to send.

## Profile PDF

`public/Dr-Nitin-Khedkar-Profile.pdf` is the file downloaded by **Download Profile (PDF)**.

To update it:

1. Edit `scripts/profile.html`.
2. Print it to PDF as A4 with background graphics, for example with headless Chrome:

```bash
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" \
  --headless=new --disable-gpu --no-pdf-header-footer \
  --print-to-pdf="$PWD/public/Dr-Nitin-Khedkar-Profile.pdf" \
  "file://$PWD/scripts/profile.html"
```

The PDF includes the email address **nkkhedkar@gmail.com**. It leaves out the LinkedIn placeholder URL; add the real URL to `scripts/profile.html` and regenerate when it is available.

## Project structure

```text
app/
  layout.tsx            Root layout, fonts, SEO metadata, theme script, navbar
  page.tsx              Single-page composition, dynamic imports, JSON-LD schema
  globals.css           Tailwind v4 theme, light/dark tokens, component styles
  opengraph-image.tsx   Generated 1200×630 Open Graph / Twitter image
  robots.ts             robots.txt
  sitemap.ts            sitemap.xml
  icon.png, favicon.ico Favicon assets
components/
  Navbar.tsx            Sticky glass navbar, scroll progress, active section, theme toggle, mobile menu
  Hero.tsx              Headline, photo, CTAs, floating highlight cards
  StatsCounter.tsx      Animated count-up stats bar
  About.tsx             Profile, current role, six-year Diploma-to-Degree framework
  Education.tsx         Qualification cards
  Experience.tsx / Timeline.tsx   Vertical career timeline
  Achievements.tsx / AchievementCard.tsx   Flagship achievement bento cards
  ResearchSection.tsx   Research interests, DRDO project, publications, patents
  Books.tsx / BookCard.tsx         Book cards with cover placeholders
  Leadership.tsx        Academic leadership and administration grid
  TeachingPhilosophy.tsx Teaching pillars
  Memberships.tsx       Professional memberships
  Contact.tsx / ContactForm.tsx    Contact details and UI-only form
  Footer.tsx            Footer with logo, links and copyright
  WhatsAppFloat.tsx     Floating WhatsApp chat button
  Icon.tsx, BrandIcons.tsx, Reveal.tsx, SectionHeading.tsx   Shared UI helpers
data/
  profile.ts            All site content
lib/
  contact-links.ts      WhatsApp and mailto URL builders
public/
  images/               Portrait and MIT-WPU logo
  Dr-Nitin-Khedkar-Profile.pdf
scripts/
  prepare_assets.py     Creates portrait, logo and favicon from the profile card
  profile.html          Print source for the profile PDF
```

## Design and features

- **Palette:** royal blue `#0B3D91`, amber/gold `#F5A623`, cream `#FAF8F3` and navy text, with a dark theme built on CSS variables.
- **Typography:** Plus Jakarta Sans for headings, Inter for body (`next/font`).
- **Motion:** Framer Motion scroll reveals, animated counters, hover lifts, scroll-progress bar and floating highlight cards. Motion is reduced automatically for users who prefer reduced motion.
- **Dark mode:** the site starts in light mode. The navbar toggle switches themes and remembers the choice in `localStorage`. A small inline script applies the saved theme before paint to avoid a flash.
- **Navigation:** sticky glass navbar, active-section highlight, smooth scrolling, mobile menu with Escape-to-close, and a skip-to-content link.
- **Lazy-loaded sections:** below-the-fold sections are split with `next/dynamic`.
- **SEO:** metadata, canonical URL, Open Graph, Twitter card, generated OG image, `robots.txt`, `sitemap.xml`, semantic landmarks and `Person` JSON-LD.
- **Accessibility:** semantic HTML, labelled form fields, visible focus rings, alt text on images, ARIA labels on icon-only controls, keyboard-operable menu and strong colour contrast.
- **WhatsApp:** floating button plus pre-filled chat links and form action.

## Deploy to Vercel

### Option A — Vercel dashboard (recommended)

1. Push this project to a GitHub, GitLab or Bitbucket repository.
2. In [Vercel](https://vercel.com/new), import the repository. Vercel detects Next.js automatically.
3. Add an environment variable:
   - `NEXT_PUBLIC_SITE_URL` = your live URL, for example `https://drnitinkhedkar.com` (no trailing slash).
4. Click **Deploy**. Build command `next build`, output and install settings need no changes.
5. After the first deploy, add your custom domain in **Project → Settings → Domains**, then update `NEXT_PUBLIC_SITE_URL` to that domain and redeploy.

### Option B — Vercel CLI

```bash
npm install -g vercel
vercel login
vercel                 # preview deployment
vercel env add NEXT_PUBLIC_SITE_URL   # paste the live URL when prompted
vercel --prod          # production deployment
```

## After deployment checklist

- Set or confirm `NEXT_PUBLIC_SITE_URL` so canonical, Open Graph, sitemap and robots URLs use the real domain.
- Replace the LinkedIn placeholder URL in `data/profile.ts`.
- Add real book cover images and regenerate the PDF if needed.
- Submit `https://your-domain/sitemap.xml` in Google Search Console.
- Run a Lighthouse audit on the live URL.
