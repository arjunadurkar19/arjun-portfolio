# Arjun Adurkar — Cinematic Portfolio

React + Vite + GSAP (ScrollTrigger) · custom CSS · no Tailwind / Bootstrap / WebGL.

## 1. Install dependencies
Install [Node.js](https://nodejs.org) (v18 or newer), then open a terminal inside this folder (`cinematic-portfolio/`).

## 2. Run `npm install`
```bash
npm install
```

## 3. Run `npm run dev`
```bash
npm run dev
```
Open the local URL it prints (usually http://localhost:5173). The page reloads when you save a file.

## 4. Replace the portrait and project images
All images live in `public/images/`. **Overwrite a file with your own using the same file name** — no code change needed.

| File | What it is | Recommended |
|---|---|---|
| `portrait.png` | Hero portrait (**transparent PNG cut-out**, head & shoulders) | 3:4, ~900×1200 |
| `hero-bg.jpg` | Dark photographic hero background | 16:9, 1920×1080 |
| `about.jpg` | About section photo | 4:5, ~1200×1500 |
| `project-1.jpg` … `project-6.jpg` | Project thumbnails (1 = NOIR … 6 = Creative Visuals) | 16:10, ~1400×900 |
| `showreel-poster.jpg` | Showreel poster / fallback frame | 16:9, 1920×1080 |

Tips: remove the background of your portrait with any "remove background" tool and export a PNG — the cut-out is what lets the portrait overlap the big blue name.
Want a different file name or format (e.g. `.webp`)? Change the path in `IMAGES` / `PROJECTS` at the top of `src/data.js`.

**Showreel video:** put your MP4 at `public/videos/showreel.mp4`.

## 5. Update social links, resume and project info
- **Social links / email:** edit `CONTACT` in `src/data.js` (anything containing `YOUR` is still a placeholder).
- **Resume:** replace `public/resume.pdf` with your own PDF (keep the name).
- **Projects:** edit `PROJECTS` in `src/data.js` — replace `YOUR_GITHUB_REPO_URL` / `YOUR_LIVE_DEMO_URL` with real URLs. Buttons stay greyed out ("ADD LINK") until you do. The tech stacks, descriptions and details are editable starter text — correct them to match your real projects.
- **Timeline:** edit `TIMELINE` in `src/data.js` — add your real company names and dates (placeholders say `ADD …`).
- **Skills / text:** `SKILLS` and `PROFILE` in `src/data.js`; the About paragraph is in `src/components/About.jsx`.
- **Colours / fonts:** CSS variables at the top of `src/index.css`.

## 6. Create a production build
```bash
npm run build      # outputs to /dist
npm run preview    # optional: test the build locally
```
Upload the `dist/` folder to Netlify, Vercel, GitHub Pages or any static host (the build uses relative paths, so it works from any folder).

## Project structure
```
public/   images/ videos/ resume.pdf
src/      components/ (Navbar, Preloader, Hero, About, Skills, Projects, Showreel, Experience, Contact + Cursor, UI)
          data.js  hooks.js  App.jsx  main.jsx  index.css
```

## Notes
- Respects `prefers-reduced-motion` (animations and horizontal pinning are replaced by simple layouts).
- Keyboard: Tab through everything, `Esc` closes the menu.
- On touch devices the custom cursor, magnetic buttons and mouse parallax are disabled; on mobile the projects become a swipe row.
