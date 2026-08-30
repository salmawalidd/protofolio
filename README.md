# Salma Walid — Portfolio

A single-page, dark/lavender-themed portfolio built with plain HTML, CSS and
vanilla JavaScript (ES modules), bundled with [Vite](https://vitejs.dev).
No UI framework, no unnecessary dependencies — fast to load, easy to deploy.

## Run it locally

```bash
npm install
npm run dev
```

Then open the local URL Vite prints (usually `http://localhost:5173`).

## Build for production

```bash
npm run build
npm run preview   # optional: preview the production build locally
```

The production build is written to `dist/`.

## Deploy to Vercel

1. Push this project to a GitHub repo.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repo.
3. Vercel auto-detects the Vite framework preset:
   - **Build command:** `vite build` (or `npm run build`)
   - **Output directory:** `dist`
4. Click **Deploy**. No environment variables are needed.

You can also deploy from the CLI:

```bash
npm i -g vercel
vercel
```

## Where to edit content

Everything on the site is data-driven — you should never need to touch the
HTML/CSS/component code to update your info.

| What you want to change              | File to edit                        |
|---------------------------------------|--------------------------------------|
| LinkedIn, GitHub, email, phone, CV     | `src/config/social.js`              |
| Projects                               | `src/data/projects.js`              |
| Work experience / timeline             | `src/data/experience.js`            |
| Achievements                           | `src/data/achievements.js`          |
| Skills & languages                     | `src/data/skills.js`                |

### Updating your CV

Replace the file at `public/cv/SALMA_WALID-CV.pdf` with your latest CV
(keep the same filename), or update the `cv` path in
`src/config/social.js` if you rename it. Every "Download CV" button on
the site (nav, hero, contact) reads from that one config value.

### Adding a project

Open `src/data/projects.js` and add a new object to the array, e.g.:

```js
{
  id: "my-new-project",
  title: "My New Project",
  category: "Full-Stack Web Application",
  description: "...",
  technologies: ["React", "Node.js"],
  objective: "...",
  contribution: ["Did X", "Built Y"],
  image: null,        // or "/projects/my-project.jpg" once you add a screenshot
  github: null,        // or a real https URL
  liveDemo: null,      // or a real https URL
  achievement: null,   // or a short badge string like "🥉 3rd Place"
}
```

Setting `image`, `github`, `liveDemo`, or `achievement` to `null` hides
that part of the UI automatically — nothing fake is ever shown.

### Adding a project screenshot

Put the image file under `public/projects/` (create the folder), then set
`image: "/projects/your-file.jpg"` on that project in `projects.js`.

## Project structure

```
index.html                 Page markup + empty containers for dynamic sections
src/
  main.js                  Entry point — wires everything together
  styles.css                All styles (design is unchanged from the approved mockup)
  config/
    social.js               Contact info, social links, CV path
  data/
    projects.js              Project content
    experience.js             Work experience timeline
    achievements.js            Achievement cards
    skills.js                   Skill categories + languages
  components/
    nav.js                      Navigation, smooth scroll, mobile menu, active link
    reveal.js                   Scroll-reveal animation
    projects.js                 Project cards + accessible modal
    experience.js               Timeline rendering
    achievements.js             Achievement card rendering
    skills.js                   Skill card rendering
    social.js                   Social icons, CV buttons, contact section
    icons.js                    Shared inline SVG icons
public/
  cv/SALMA_WALID-CV.pdf     Your CV (replace to update)
```

## Accessibility & performance notes

- Semantic landmarks (`nav`, `main`, `footer`), heading hierarchy, and a
  skip-to-content link are included.
- The project modal traps focus, closes on `Escape` or backdrop click, and
  returns focus to the card that opened it.
- All interactive elements have visible focus states and are reachable by
  keyboard.
- `prefers-reduced-motion` is respected — animations are disabled for users
  who request it.
- No image assets are shipped until you add real screenshots, so there's
  nothing to optimize yet; when you do add images, prefer compressed
  `.jpg`/`.webp` files and the built-in `loading="lazy"` already applied to
  project images.
