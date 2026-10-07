# Euro Asia Group

A modern, high-performance static corporate web application for **Euro Asia Group**, showcasing international enterprise operations across Europe and Asia spanning **Travel & Tourism**, **Education**, and **Healthcare**.

## Tech Stack
- **Framework:** Next.js (App Router, Static Export)
- **Styling:** Vanilla CSS with custom token architecture
- **Animations:** Framer Motion
- **Icons:** Lucide React
- **Deployment:** Netlify (Static Publish)

## Getting Started

### Prerequisites
- Node.js 20+
- npm 10+

### Installation
```bash
npm install
```

### Local Development
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) to view the site locally.

### Production Build & Export
```bash
npm run build
```
The static export will be generated in the `out/` directory.

## Deployment on Netlify
This repository includes a preconfigured [`netlify.toml`](./netlify.toml) configured for static export:
- **Build command:** `npm run build`
- **Publish directory:** `out`
- **Node version:** 20
