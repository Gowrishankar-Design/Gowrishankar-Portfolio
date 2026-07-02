# Your Name — Portfolio Website

A dark, "access badge" themed portfolio built with plain HTML, CSS, and
JavaScript — no frameworks, no build step, no backend required.

## 📁 What's inside

```
portfolio/
├── index.html          → all page content (sections, text, links)
├── css/
│   └── style.css        → all styling / theme colors
├── js/
│   └── script.js        → mobile menu, scroll animations
├── assets/
│   ├── favicon.svg
│   ├── avatar-placeholder.svg   → swap for your real photo
│   └── projects/                → put project screenshots here
└── README.md
```

## ▶️ How to run it in VS Code

1. **Unzip** this folder anywhere on your computer.
2. Open **VS Code** → `File > Open Folder…` → select the `portfolio` folder.
3. Install the **Live Server** extension (search "Live Server" by Ritwick
   Dey in the Extensions tab, click Install) — this lets you preview the
   site with auto-refresh.
4. Right-click `index.html` in the file explorer → **"Open with Live
   Server"**. Your browser will open the site at something like
   `http://127.0.0.1:5500`.
5. Edit any file and save — the browser refreshes automatically.

No Live Server? You can also just double-click `index.html` to open it
directly in your browser — everything still works, you just won't get
auto-refresh.

## ✨ 3D / premium upgrade — what's new

- **Cursor spotlight** — a soft amber glow follows your mouse across the page (desktop only).
- **Scroll progress bar** — thin amber line at the very top tracks how far down the page you are.
- **Loading screen** — a brief branded loader on first page load.
- **3D ID badge** — the hero badge now tilts in real 3D based on your cursor position instead of a simple swing (it still gently swings on touch devices).
- **Tilt cards** — skill cards, project cards, and stat cards lift and tilt in 3D toward your cursor, with a subtle glare sweep.
- **Magnetic buttons** — buttons and icon links nudge slightly toward your cursor when you get close.
- **Floating 3D geometry** — soft rotating shapes drift in the hero background.
- **Section watermark numerals** — large outlined numbers behind each section heading for an editorial, premium feel.
- All of this respects `prefers-reduced-motion` and is automatically disabled on touch devices, so it never gets in the way on mobile.

### About the project images
I don't have a real AI image-generation tool available, so instead of faking that, I hand-built **custom isometric vector illustrations** (SVG) for every project — matching the site's dark/amber theme with pseudo-3D shading. They live in `assets/projects/`:
- `sql-shield.svg`
- `data-redundancy.svg`
- `career-mapping.svg`
- `translation-tool.svg`
- `style-me-parlour.svg`

If you'd rather use real screenshots of your actual projects, just replace the `<img src="assets/projects/...">` reference for that card in `index.html` with your own image file — everything else (hover zoom, gradient overlay, tilt) will keep working automatically.

## ✏️ How to edit your details

Everything you need to personalize is marked with `<!-- EDIT: ... -->`
comments in `index.html`. Search for the word `EDIT` (Ctrl+F / Cmd+F) and
you'll find every spot to update, including:

| Section | What to change |
|---|---|
| Navbar | GitHub & LinkedIn icon links |
| Hero | Your name, role, tagline, intro paragraph, core tech tags |
| Hero ID badge | Your photo (`assets/avatar-placeholder.svg` → your own image), name, role |
| About | Bio paragraphs, stat numbers |
| Skills | Tech stack per category |
| Portfolio | Project title, description, tags, **Live Demo** & **GitHub** links |
| Journey | Experience / education timeline entries |
| Certifications | Training/certification cards — add real issuer, date, or verification link if you have one |
| Contact | Email, GitHub, LinkedIn, resume file |
| Footer | Your name |

### Adding your photo
Replace `assets/avatar-placeholder.svg` with your own image (e.g.
`profile.jpg`), then update this line in `index.html`:
```html
<img src="assets/avatar-placeholder.svg" alt="Your portrait">
```
to:
```html
<img src="assets/profile.jpg" alt="Your portrait">
```

### Adding your resume
Drop a PDF into `assets/resume.pdf` (create the file with exactly that
name) — the **Resume** button in the Contact section already points to it.

### Adding a project screenshot
Put an image in `assets/projects/`, then inside a `.project-thumb` div
replace the placeholder text with:
```html
<img src="assets/projects/your-image.jpg" alt="Project name">
```

### Adding more projects
Copy one entire `<article class="project-card reveal"> ... </article>`
block in the Portfolio section and edit its content — the grid adjusts
automatically.

### Changing colors
All theme colors live at the top of `css/style.css` under `:root { ... }`
— change `--amber` to switch the accent color, or adjust `--void`/`--panel`
for the background shades.

## 🌍 Deploying it live

Since this is a pure static site, you can host it for free on:
- **GitHub Pages** — push this folder to a repo, enable Pages in repo
  settings, pointing at the root or `/docs` folder.
- **Vercel** — `vercel` CLI or drag-and-drop the folder into
  vercel.com/new.
- **Netlify** — drag-and-drop the folder into app.netlify.com/drop.

No build command is needed — just deploy the folder as-is.

## 🔍 HR-style audit — what was fixed (July 2026 pass)

This portfolio was reviewed as an MNC recruiter would review it before a
first-round shortlist. Fixes made:

**Bugs**
- A missing `</a>` tag in the navbar was silently swallowing the mobile
  burger button inside the Resume link — broke mobile navigation.
- `"WLCOME"` typo on the loading screen → `"WELCOME"`.
- The AI Chatbot demo link was missing `https://`, making it a broken
  relative link.
- The **Cloud Bus Pass** project description was leftover copy from an
  unrelated translation-tool project (wrong text, wrong tags) — rewritten
  to match the actual project. **Please verify/replace with your real
  feature list.**
- SQL Shield had an empty, invisible links row (no repo, no demo) — now
  shows a "Private repository" label instead of a blank gap.
- Inconsistent name formatting (`"Gowrishankar "` with trailing space,
  `"Gowri Shankar M"` vs `"Gowrishankar M"`) standardized throughout.
- Leftover `alt="Your portrait"` placeholder text fixed.

**Credibility / consistency**
- Hero tagline said **"Junior Programmer"**, which reads as a claimed job
  title — but your resume lists you as an ongoing student with no listed
  employer. Changed to *"B.Tech AI & Data Science Student"* to avoid a
  mismatch a recruiter could flag when cross-checking your resume.
  ⚠️ Also double-check the **"Full-Stack Development Intern · Security &
  Data Projects"** timeline entry — it isn't reflected in your resume's
  Professional Experience section. If it's real, add it to your resume
  too; if it's aspirational/in-progress, consider labeling it as such.
- Removed a filler timeline entry ("Jobs & Interns — Interested in...")
  that duplicated the "Available for work" messaging already in the hero
  and contact sections.
- Added a **Certifications & Training** section, populated from the real
  credentials on your resume (Startup Hackathon, workshops, etc.).
  Add issuer names, dates, or verification links if you have them.
- Gave the DaVinci Resolve / Blender skills (real, from your resume) a
  proper home in a new "AI, Data & Media" skills card instead of an
  unrelated aside in the hero pitch.

**SEO & sharing**
- Added Open Graph + Twitter Card meta tags so link previews look right
  when shared on LinkedIn/WhatsApp.
- Added Person structured data (JSON-LD) for richer search results.
- Added `robots.txt` and `sitemap.xml`.
- ⚠️ Replace `your-live-portfolio-url.vercel.app` (search for it across
  `index.html`, `robots.txt`, `sitemap.xml`) with your real deployed URL.

**Accessibility**
- Added a skip-to-content link and visible keyboard focus states.
- Wrapped main content in a `<main>` landmark.
- Added `Journey` and `Certifications` to the nav so every section is
  reachable.

## 📋 What I couldn't verify — please double-check

- Whether the "Full-Stack Development Intern" role is confirmed and
  should also appear on your resume.
- The real feature set of the Cloud Bus Pass project (I wrote a
  reasonable generic description from the title — swap in your actual
  build details).
- Whether SQL Shield's repo is genuinely private, or should be made
  public with a link.
- Real certificate issuers/dates for the new Certifications section, if
  you have them — adds more credibility than the category names alone.

