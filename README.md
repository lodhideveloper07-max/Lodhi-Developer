# Lodhi Developer — Portfolio Website

A luxury black-and-gold personal portfolio website for **Umar Hayat (Lodhi Developer)** built with semantic HTML5, CSS3, and vanilla JavaScript (no build step required), with optional Firebase Google Auth for `/admin` customization.

## Features

- **Cinematic Hero Stage**: Full-body portrait on a 3D glowing gold arch & podium with a smooth one-shot walk-in-and-stop animation (`prefers-reduced-motion` supported).
- **Complete Sections**: Home, About, Skills, Services, Projects (with category filters & detail modal), FAQ, Testimonials, Contact (WhatsApp + direct links), and auto-updating footer year.
- **Responsive & Accessible**: Mobile-first layout tested for 360px+, keyboard `:focus-visible` states, semantic landmarks, and SEO/Open Graph + JSON-LD structured data.
- **Admin Customization (`/admin`)**: Protected by Firebase Google Auth (`firebase-config.js`) for updating profile details and projects via `localStorage`.

## Project Structure

```text
├── index.html          # Main portfolio page & SEO metadata
├── admin.html          # Admin control panel route
├── styles.css          # Design tokens, responsive layout, animations
├── script.js           # Portfolio interactions, filters, WhatsApp form, auth
├── firebase-config.js  # Firebase Web SDK configuration
├── assets/
│   ├── portrait.jpg    # Owner full-body portrait
│   └── stage.jpg       # Glowing gold arch & 3D podium backdrop
├── favicon.svg         # Brand monogram favicon
├── manifest.webmanifest
├── robots.txt
├── sitemap.xml
└── vercel.json
```

## Local Preview

Because `script.js` uses ES modules (`type="module"`), preview via a local HTTP server rather than `file://`:

```powershell
# Using Node.js (or any static server such as VS Code Live Server)
npx serve .
```

Then open the printed `http://localhost:...` URL in your browser.

## Updating Content & Assets

1. **Portrait & Stage**: Replace `assets/portrait.jpg` or `assets/stage.jpg` keeping the same filenames (or update the `src` paths in `index.html`).
2. **Contact & Social Links**: Update the WhatsApp number (`923000000000`), phone (`+92 300 0000000`), email (`hello@lodhideveloper.com`), and Instagram URL in `index.html` and `DEFAULT_CONFIG` inside `script.js`.
3. **Projects, Skills, Services & Stats**: Edit `DEFAULT_PROJECTS` / `DEFAULT_CONFIG` in `script.js` and the matching sections in `index.html`.
4. **Testimonials**: Replace the placeholder note in `#reviews` (`index.html`) once real client testimonials are approved.

## Deployment (Vercel / Netlify)

- **Vercel**: Connected to the `main` branch (`lodhi-developer.vercel.app`) with `vercel.json` (`cleanUrls: true`). Pushing to `main` triggers an automatic deployment.
- **Netlify**: Connect the GitHub repository with no build command and publish directory `.` (root).

## Owner Placeholders to Verify Before Launch

- [ ] Replace placeholder WhatsApp/phone (`923000000000`), email (`hello@lodhideveloper.com`), and Instagram URL (`https://instagram.com`).
- [ ] Add real live/GitHub URLs and screenshots for project cards in `DEFAULT_PROJECTS`.
- [ ] Confirm stats (`2+` years, `10+` projects, `100%` satisfaction) and add approved client testimonials.
