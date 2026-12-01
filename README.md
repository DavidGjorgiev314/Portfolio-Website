# David Gjorgiev â€” Portfolio

A fast, accessible, **zero-build** personal portfolio for a Computer Science Engineer, styled around a *Mr. Robot*â€“inspired hacker/terminal aesthetic â€” deep crimson + aqua on a dark terminal backdrop, with a live "executing commands" background, glitch text, and a signature animated dark/light theme switch.

> **Live:** [davidgjorgiev.com](https://davidgjorgiev.com)

---

## Features

- **Multi-page static site** â€” Home, Projects, Skills, Experience, Contact.
- **Mr. Robot theme** â€” crimson (`#e01e3c`) + aqua (`#22d3ee`) accents, CRT scanlines, and a full-screen **live terminal background** that types out fake commands.
- **Animated dark / light mode** â€” a circular reveal wipe powered by the **View Transitions API**, with a graceful instant-switch fallback. The light theme is based on the developer-friendly **Catppuccin Latte** palette.
- **Glitch & hacker motion** â€” RGB-split + character-scramble glitch on headings, a decrypt-scramble logo hover, scroll-reveal, count-up stats, and floating code orbiting the avatar.
- **"System monitor" stats panel** â€” a terminal-window widget with animated meter bars and count-up numbers.
- **Draw-on card borders** â€” the red border animates from the bottom-middle outward and up on hover (SVG stroke animation that follows each card's rounded corners).
- **Animated page-transition loader** â€” an `fsociety` boot screen between page navigations.
- **Fully responsive** â€” reworked layouts down to small phones, with a mobile readability veil over the terminal background.
- **Accessibility-aware** â€” honors `prefers-reduced-motion` (animations degrade gracefully), semantic markup, keyboard-focusable controls.
- **Data-driven** â€” projects, skills, and reviews are plain JS arrays; add an entry and it renders everywhere.

---

## Tech Stack

| Area | Technology |
|------|------------|
| Markup | HTML5 (5 static pages) |
| Styling | Custom CSS3 (CSS variables, no framework) |
| Scripting | Vanilla JavaScript (ES6+), no build step |
| Animation | [GSAP](https://gsap.com/) + ScrollTrigger, [Typed.js](https://mattboldt.com/demos/typed-js/) |
| Native APIs | View Transitions, IntersectionObserver, ResizeObserver |
| Fonts | Google Fonts â€” Space Grotesk, Inter, JetBrains Mono |
| Forms | [Formspree](https://formspree.io/) |
| Icons | [Devicon](https://devicon.dev/), [SVG Repo](https://www.svgrepo.com/) |
| Hosting | Cloudflare Pages |

No bundler, transpiler, or package manager â€” everything runs directly in the browser. Third-party libraries are loaded from CDNs.

---

## ðŸ“ Project Structure

```
public_html/
├── index.html            # Home (hero, stats, featured projects, tech, reviews)
├── projects.html         # Filterable project grid + image gallery
├── skills.html           # Skills grouped by category
├── experience.html       # Work / education timeline + certifications
├── contact.html          # Contact form (Formspree) + map
├── 404.html              # Not-found page
├── robots.txt            # Crawler directives + sitemap reference
├── sitemap.xml           # Page index for search engines
├── css/
│   ├── global.css         # Design system, nav, footer, loader, modals, glitch
│   ├── index.css          # Hero, stats panel, reviews, marquee
│   ├── projects.css       # Filter bar, project grid, confidential notice
│   ├── skills.css         # Skill chips, category layout, level badges
│   ├── experience.css     # Timeline, certifications
│   └── contact.css        # Contact form, info cards, map
├── js/
│   ├── data.js            # Data arrays — projects, skills, reviews, certifications
│   └── main.v5.js         # Rendering, animations, terminal, theme, modals
└── assets/
    ├── David_Gjorgiev_CV.pdf
    ├── favicon/           # Favicons + web manifest
    ├── images/            # Avatar, project shots, review avatar, OG image
    └── videos/
```

> **Note on filenames:** CSS is now split into `global.css` + per-page stylesheets. All data (projects, skills, reviews, certifications) lives in `js/data.js`. See [Deployment & caching](#-deployment--caching).

---

## Running Locally

Because the nav uses clean URLs (`/projects`, `/skills`, â€¦), preview it through a local static server rather than opening the files directly with `file://`.

```bash
# From the public_html directory:

# Python 3
python -m http.server 8080

# or Node
npx serve .
```

Then open `http://localhost:8080`.

> Clean URLs like `/projects` resolve to `projects.html` via the host's URL rewriting in production. Locally you may need to hit `projects.html` directly, or use a server that maps extensionless routes.

---

## Customizing

Most content lives in **`js/data.js`** as arrays:

- `projects` â€” each entry: `title`, `desc`, `tags`, `img`, `demo`, `repo`, `media` (gallery images). Tags drive the Projects-page filter (`Client`, `Personal`, `Web`, `Mobile`, `Bot Dev`).
- `skills` â€” each entry: `category`, `name`, `level` (`Beginner` / `Intermediate` / `Advanced`), `icon` (URL).
- `reviews` â€” each entry: `name`, `role`, `avatar`, `rating`, `text`.

### Theme colors
Defined as CSS custom properties at the top of **`css/global.css`**:
- `:root { â€¦ }` â€” dark (default) theme
- `[data-theme="light"] { â€¦ }` â€” light theme

Key tokens: `--accent` (crimson), `--accent-2` (aqua), `--grad`, `--bg`, `--text`, `--muted`.

### Tuning knobs (documented inline in the code)
| What | Where |
|------|-------|
| Terminal typing speed / line count / pause | `js/main.v5.js` â†’ `initTerminalBg()` â†’ the `===== TERMINAL TUNING =====` block (`TYPE_SPEED`, `LINE_PAUSE`, `MAX`) |
| How high the terminal lines reach | `css/global.css` â†’ `.term-scroll` `padding` (top value) + `mask-image` top fade % |
| Background scanline visibility | `css/global.css` â†’ `.term-scanlines` (alpha in the gradient + `opacity`) |
| Contact form endpoint | `contact.html` â†’ `initContactForm('https://formspree.io/f/XXXX')` |

---

## Deployment & Caching

Hosted on **Cloudflare Pages**, connected to this repo. Pushing to `master` triggers an automatic deploy.

- **Build command:** none
- **Build output directory:** `public_html`
- **Clean URLs** (`/projects`, `/skills`, …) are handled natively by Pages — no `_redirects` file is needed and adding one causes a redirect loop.
- `404.html` is served automatically for unknown routes.
- `robots.txt` and `sitemap.xml` live in the publish root.

**Cache busting.** Cloudflare caches static assets aggressively by path. After changing CSS/JS, either bump the filename (e.g. `main.v5.js` → `main.v6.js`) and update the references in all HTML files, or purge the cache from the Cloudflare dashboard.

The page loader's critical CSS and hide logic are **inlined in each page's `<head>`**, so the site never gets stuck behind the loader even if an external file is momentarily cached or fails to load.

---

## Accessibility & Performance

- Respects `prefers-reduced-motion`: the terminal slows, orbit/glitch animations stop, and the theme switch becomes instant.
- Solid (nonâ€“backdrop-filtered) card surfaces and native scrolling for smooth performance.
- Lazy-loaded images, preconnected font origins, and OpenGraph/Twitter meta on every page.

---

## Contact

- **Email:** davidgorgiev6@gmail.com
- **LinkedIn:** [david-gjorgiev](https://www.linkedin.com/in/david-gjorgiev-bb02851a0/)
- **GitHub:** [DavidGjorgiev314](https://github.com/DavidGjorgiev314)

---

## License

Â© David Gjorgiev. All rights reserved.

Code may be referenced for learning; personal content, copy, images, and branding are not licensed for reuse.
