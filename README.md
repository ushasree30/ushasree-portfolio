# Ushasree Telugu — Portfolio

A responsive React + Vite developer portfolio using Tailwind CSS, Framer Motion and Lucide icons.

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

## Add your assets

Place these files in `public/assets/`:
- `profile.webp` — your professional photograph
- `resume-software-engineering.pdf` — software engineering resume
- `resume-data-analyst.pdf` — data analyst resume

The project includes placeholders if assets are not present.

## Configure GitHub Pages

1. Create a GitHub repository, for example `ushasree-portfolio`.
2. In `vite.config.js`, set `base: '/ushasree-portfolio/'` (replace with your exact repository name).
3. In `src/main.jsx`, change the `formspreeEndpoint` constant to your Formspree endpoint. Until configured, the contact form opens an email draft instead of pretending to send.
4. Run:

```bash
npm install
npm run build
npm run deploy
```

5. In GitHub, open **Settings → Pages** and select the `gh-pages` branch if it is not automatically selected.

Your site URL will be `https://YOUR-GITHUB-USERNAME.github.io/REPOSITORY-NAME/`.

## Content notes

The portfolio content is based on the two supplied resumes and details provided during setup. Add verified repository URLs when available. Do not publish contact phone number unless you change the privacy preference.
