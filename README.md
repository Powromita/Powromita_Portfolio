# Powromita Ughade — Engineering Journal

A responsive, multi-page static portfolio with an editorial layout, Day/Night themes, cursor-responsive illustrations, layered notes, reading progress, and native scroll/page transitions.

No React, backend, database, API keys, npm install, or build command required. UI patterns are adapted from shadcn/ui (Switch, Toggle Group, Tooltip, Progress, Dialog and Hover Card) using native HTML, CSS and JavaScript, not imported React components.

## Run locally
Run `python3 -m http.server 8000` in this directory. Open http://localhost:8000.

## GitHub and Vercel
Create an empty GitHub repository, then:
```bash
git init
git add .
git commit -m "Create portfolio"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPO.git
git push -u origin main
```
Import that GitHub repository in Vercel. Framework preset: Other. Root directory: repository root. Override Build Command and leave empty. Output directory: default. No environment variables. Deploy.

## Files
- index.html: editorial cover and selected stories
- work.html: filtered project archive and case studies
- lab.html: interactive engineering demos
- now.html: Agensi development log
- about.html: research, background and leadership
- journal-v4.css: editorial layout, themes, component styling and animation
- journal-v4.js: theme switch, case studies, filters, notes, progressive motion
- lab-v3.js: canvas experiments
- thermal-editorial.svg, forecast-editorial-v4.svg: original illustrative artwork, not evaluation output
- fonts/: locally hosted open-source fonts and license files

Animations respect reduced-motion preferences. Browser-native View Transitions are enhanced when supported; other browsers use immediate switching or navigation. The reported project metrics are resume-derived, and technical demos are illustrative. Verify contact details and project information prior to publishing publicly.
