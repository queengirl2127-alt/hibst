# Aynara — Personal Portfolio Website

A modern, dark-themed personal portfolio built with **React**, **Vite**, and **Tailwind CSS**.

## Quick Start

```bash
npm install
npm run dev
```

## Deploy to Vercel via GitHub

1. Create a new repository on **GitHub** and push this project folder:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Aynara portfolio"
   git branch -M main
   git remote add origin https://github.com/<your-username>/aynara-portfolio.git
   git push -u origin main
   ```
2. Open [vercel.com](https://vercel.com), click **Add New → Project**, and import your GitHub repository.
3. Vercel automatically detects **Vite** (`npm run build` / `dist` output) — click **Deploy**.

## Easy Customization

Open `src/App.jsx` and edit the `SITE_CONFIG` object at the top of the file to update:
- Name, bio, location, email, and social links
- Hero background & About image (`public/images/hero-bg.png` and `public/images/about-girl.png`)
- Skills list
- Projects, descriptions, tech tags, and live/GitHub links
- Certificates (supports adding multiple certificates)
