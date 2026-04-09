# 🏴‍☠️ Ayush Kumar — One Piece Anime Portfolio

A **One Piece**-themed anime-style developer portfolio built with **React + Vite + Framer Motion**.
Features morphing SVG animations, generative music, custom cursor, manga panel aesthetics, scroll-triggered reveals, and full responsiveness.

---

## ✨ Feature Highlights

- 🎌 Hand-crafted One Piece vector SVG art (Hero + About)
- 🌊 Framer Motion path morphing, floating, glitch effects
- 🎵 Web Audio API generative ambient soundtrack (no external files needed)
- 🖱️ Lerp-smoothed custom cursor with hover states
- 📜 IntersectionObserver scroll-reveal on every section
- 🎨 Halftone backgrounds, manga speed lines, comic borders
- 🔔 react-hot-toast form feedback (loading / success / error)
- 📱 Fully responsive – mobile, tablet, desktop
- ⏳ Animated loader with progress bar + straw hat SVG
- ✅ Client-side form validation with inline error states

---

## 🚀 Quick Start

### Prerequisites
- **Node.js** >= 18.x
- **npm** >= 9.x

```bash
# Install dependencies
npm install

# Start dev server → http://localhost:5173
npm run dev

# Production build → /dist folder
npm run build

# Preview production build locally
npm run preview
```

---

## 🌐 Deployment

### Vercel (Recommended – Free)
1. Push repo to GitHub
2. Go to vercel.com → New Project → Import repo
3. Vite is auto-detected → Click Deploy
4. Live at `https://your-project.vercel.app`

Every push to `main` auto-redeploys.

**Custom domain:** Vercel Dashboard → Settings → Domains

---

### Netlify (Free)
```bash
npm run build
# Drag the /dist folder to netlify.com/drop
```

Add `netlify.toml` for SPA routing:
```toml
[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

---

### GitHub Pages (Free)
```bash
npm install --save-dev gh-pages
```

In `package.json` add:
```json
"homepage": "https://USERNAME.github.io/REPO_NAME",
"scripts": {
  "predeploy": "npm run build",
  "deploy": "gh-pages -d dist"
}
```

In `vite.config.js` add `base: '/REPO_NAME/'`, then:
```bash
npm run deploy
```

---

## ✏️ How to Update Content

**All portfolio data lives in ONE file: `src/data/portfolio.js`**

### Personal Info
```js
export const personal = {
  name: "Your Name",
  title: "Your Title",
  email: "your@email.com",
  phone: "+91 XXXXXXXXXX",
  github: "https://github.com/yourusername",
  linkedin: "https://linkedin.com/in/yourusername",
  summary: "Your bio here...",
};
```

### Add Work Experience
```js
export const experiences = [
  {
    id: 2,
    role: "Senior Engineer",
    company: "Company Name",
    period: "Jan 2025 – Present",
    arc: "Arc 2: New World",        // fun manga arc name
    color: "#00D4FF",               // card accent color
    points: ["Did X with Y...", "Led team of N..."],
    tags: ["React", ".NET"],
  },
];
```

### Add a Project
```js
export const projects = [
  {
    id: 6,
    name: "ProjectName",
    subtitle: "What it does",
    period: "2025",
    arc: "My Arc",
    description: "Full description...",
    tags: ["React", "Node.js"],
    color: "#7C3AED",
    github: "https://github.com/you/project",   // "" if private
    live: "https://project.live",               // "" if none
    category: "Personal",   // "Personal" | "Professional"
    icon: "🚀",
    highlights: ["Key feature 1", "Key feature 2"],
  },
];
```

### Add a Skill
```js
export const skills = [
  {
    name: "TypeScript",
    level: 85,              // 0–100
    category: "Frontend",   // Backend | Frontend | Database | AI & GenAI | DevOps
    color: "#00D4FF",
  },
];
```

### Update Certifications
```js
export const certifications = [
  { name: "Cert Name", issuer: "Provider", year: "2025", color: "#FF9500" },
];
```

### Update Stats (Hero section)
```js
export const stats = [
  { value: "5+", label: "Years Experience", icon: "⚔️" },
];
```

---

## 🎨 Theme Customization

Edit CSS variables in `src/index.css`:
```css
:root {
  --orange: #FF6B2B;   /* Primary accent */
  --gold: #FFD700;     /* Secondary accent */
  --cyan: #00D4FF;     /* Highlights */
  --red: #FF2D55;      /* Danger color */
  --purple: #7C3AED;   /* DevOps color */
  --bg-deep: #040D21;  /* Page background */
}
```

---

## 📁 Project Structure

```
src/
├── components/
│   ├── Cursor/         Custom lerp cursor
│   ├── Loader/         Anime intro loader
│   ├── Navbar/         Responsive navigation
│   ├── Hero/           Landing + One Piece SVG
│   ├── About/          Bio + portrait + certs
│   ├── Skills/         Power-level skill bars
│   ├── Experience/     Manga timeline
│   ├── Projects/       Hover cards
│   ├── Contact/        Validated form
│   ├── MusicPlayer/    Web Audio ambient player
│   └── Footer/
├── data/
│   └── portfolio.js    ← EDIT THIS FILE FOR YOUR CONTENT
├── App.jsx
├── main.jsx
└── index.css           Global styles + CSS vars
```

---

## 🐛 Troubleshooting

| Issue | Fix |
|---|---|
| Music won't play | Click ▶ button (browsers block autoplay by default) |
| Cursor missing | Expected on mobile/touch devices — hidden automatically |
| Fonts not loading | Check internet connection (Google Fonts CDN) |
| Build fails | Run `npm install` again |
| Blank page on GitHub Pages | Add `base: '/REPO_NAME/'` to `vite.config.js` |

---

## 📦 Tech Stack

| Package | Version | Purpose |
|---|---|---|
| React | 19.x | UI framework |
| Vite | 8.x | Build tool |
| Framer Motion | 12.x | Animations |
| react-hot-toast | 2.x | Notifications |
| react-intersection-observer | 9.x | Scroll reveals |

All free & open-source. Zero paid dependencies.

---

*Built with ⚡ React + Framer Motion — Inspired by One Piece 🏴‍☠️*
