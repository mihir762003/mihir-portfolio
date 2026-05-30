# Bhesaniya Mihir - Shopify Developer Portfolio

A glassmorphism + neon themed React portfolio website.

## 🚀 Setup & Run Locally

### Prerequisites
- Node.js 16+ installed
- npm or yarn

### Steps

```bash
# 1. Install dependencies
npm install

# 2. Run locally (opens at http://localhost:3000)
npm start

# 3. Build for production
npm run build
```

## ☁️ Deploy to Vercel

### Option A: Via Vercel CLI (Recommended)

```bash
# Install Vercel CLI globally
npm install -g vercel

# Login to Vercel
vercel login

# Deploy (run inside project folder)
vercel

# For production deploy
vercel --prod
```

### Option B: Via Vercel Website (Drag & Drop)

1. Run `npm run build` to create the `build/` folder
2. Go to [vercel.com](https://vercel.com) → New Project
3. Drag & drop the `build/` folder OR connect your GitHub repo
4. Click Deploy → Done! ✅

### Option C: GitHub + Vercel (Auto-deploy)

1. Push this project to GitHub
2. Go to [vercel.com](https://vercel.com) → New Project
3. Import your GitHub repo
4. Vercel auto-detects React → Click Deploy
5. Every `git push` auto-deploys! 🔄

## 📁 Project Structure

```
mihir-portfolio/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Navbar.js / Navbar.css
│   │   ├── Hero.js / Hero.css
│   │   ├── About.js / About.css
│   │   ├── Skills.js / Skills.css
│   │   ├── Projects.js / Projects.css
│   │   ├── Services.js / Services.css
│   │   ├── Contact.js / Contact.css
│   │   └── Footer.js / Footer.css
│   ├── App.js
│   ├── index.js
│   └── index.css
├── vercel.json
└── package.json
```

## ✏️ Customize

- **Your Info**: Edit `src/components/Hero.js`, `About.js`
- **Projects**: Edit `src/components/Projects.js` → `projects` array
- **Contact Links**: Edit `src/components/Contact.js` → `contactInfo` array
- **Colors**: Edit `src/index.css` → `:root` CSS variables

## 🎨 Tech Stack

- React 18
- CSS3 (Glassmorphism + Neon theme)
- Google Fonts (Oxanium + Syne)
- Vercel (Hosting)
