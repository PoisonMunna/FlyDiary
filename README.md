# ✈️ Dear Diary — Interactive Travel Diary
 
A whimsical, animated travel diary web app where a clickable airplane flies off the screen and drags every letter of the diary text along with it — like a rope unraveling in the wind.

---

## ✨ Features

- **Rope-pull flight animation** — Click the airplane and watch it lift off, yanking each letter off the page one by one in a trailing wave effect, powered by [GSAP](https://greensock.com/gsap/)
- **10 visual themes** — Switch between hand-crafted color palettes at any time via the theme switcher
- **Idle airplane animation** — The plane gently bobs and hovers when at rest, with a spinning propeller
- **Speech bubble** — A tooltip appears on hover, prompting the user to click
- **Reset** — A "Bring it back" button restores the diary to its original state after the animation completes
- **Keyboard accessible** — The airplane is focusable and triggerable via `Enter` or `Space`
- **Responsive** — Adapts cleanly to mobile screens

---

## 🎨 Themes

| Name | Vibe |
|---|---|
| Classic Parchment | Warm beige paper tones |
| Cyberpunk Neon | Dark purple with cyan and magenta |
| Midnight Blue | Deep navy with soft blue accents |
| Forest Moss | Dark greens with earthy paper |
| Pastel Sunset | Warm peachy coral gradients |
| Lavender Dream | Soft purple with pink highlights |
| Minimal Stark | Clean white and near-black |
| Autumn Rust | Deep brown with burnt orange |
| Deep Ocean | Teal and aqua on dark navy |
| Rose Quartz | Blush pinks with soft blues |

---

## 📁 File Structure

```
├── index.html   # Markup — diary card, airplane SVG, theme switcher
├── style.css    # All styles — themes (CSS variables), layout, animations
└── script.js    # Logic — character wrapping, GSAP flight timeline, reset
```

---

## 🚀 Getting Started

No build step or dependencies needed. Just open `index.html` in any modern browser:

```bash
# Option 1: open directly
open index.html

# Option 2: serve locally (avoids any file:// quirks)
npx serve .
# or
python -m http.server 8080
```

---

## 🛠️ How It Works

### Character wrapping
On load, `script.js` splits every paragraph's text content into individual characters and wraps each one in a `<span class="char">`. This gives GSAP a handle on every single letter for granular animation.

### Flight timeline
When the airplane is clicked, a GSAP `timeline` runs in two parallel tracks:

1. **Plane takeoff** — A multi-step tween moves the plane SVG group through an anticipation dip, a climbing arc, and a final exit off-screen with a slight scale-down and fade.
2. **Rope pull** — Each `.char` span is tweened off-screen with a small incremental delay (`0.022s` per character), creating the illusion of letters being dragged by an invisible rope attached to the plane's tail.

### Themes
All colors are defined as CSS custom properties (`--bg-color`, `--plane-body`, etc.) on `body[data-theme="..."]` selectors. Switching themes updates the `data-theme` attribute on `<body>`, and `transition: ... 0.8s ease` on all themed elements ensures smooth cross-fades.

---

## 🔧 Customisation

**Change the diary text** — Edit the `<p>` tags inside `<article class="diary-text">` in `index.html`.

**Add a new theme** — Add a new `<option>` in the `<select>` and a corresponding `body[data-theme="yourtheme"]` block in `style.css` defining all `--` variables.

**Adjust animation speed** — In `script.js`, tweak `perCharDelay` (stagger between letters) and `pullDuration` (how long each letter takes to exit).

---

## 📦 Dependencies

| Library | Version | Purpose |
|---|---|---|
| [GSAP](https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js) | 3.12.5 | All animation (loaded via CDN) |

No npm packages, no bundler, no framework — plain HTML, CSS, and JavaScript.

---

## 🌐 Browser Support

Works in all modern browsers (Chrome, Firefox, Safari, Edge). Requires JavaScript enabled.
