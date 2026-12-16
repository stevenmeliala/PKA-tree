# Persaudaraan Kristian Agape (PKA USM) — Ad-Free Link Hub

An ad-free, Linktree-branding-free recreation of [linktr.ee/pkausm](https://linktr.ee/pkausm) built with **Vite**, **React**, **TypeScript**, **Tailwind CSS v4**, **Custom CSS**, and **Sanity CMS**.

## Stack

- **Frontend**: Vite + React 19 + TypeScript + Tailwind CSS v4 (`@tailwindcss/vite`) + Custom CSS theme tokens
- **CMS**: Sanity Studio v7 (`studio/`) with structured schemas for `siteProfile` (profile info + theme colors/radius) and `linkItem` (ordered section headers & links)
- **Zero-Config Fallback**: Works out-of-the-box with local seeded data and locally hosted images (`public/images/`) if Sanity env vars are not set yet

---

## Quick Start (Frontend Only)

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the dev server:
   ```bash
   npm run dev
   ```
3. Build for production:
   ```bash
   npm run build
   ```

---

## Connecting Sanity CMS

### 1. Create a Sanity Project
Create a project at [sanity.io/manage](https://www.sanity.io/manage) (or run `npx sanity init` in a temporary folder to grab a `projectId`) and note your **Project ID** and **Dataset** (default: `production`).

### 2. Configure CORS in Sanity
In [sanity.io/manage](https://www.sanity.io/manage) → **API** → **CORS origins**, add your frontend origins (e.g. `http://localhost:5173` for local dev and your production domain).

### 3. Configure Environment Variables
Copy the example env files:
```bash
cp .env.example .env
cp studio/.env.example studio/.env
```
Fill in `VITE_SANITY_PROJECT_ID` in `.env` and `SANITY_STUDIO_PROJECT_ID` + `SANITY_API_WRITE_TOKEN` (an **Editor** API token from `sanity.io/manage` → API → Tokens) in `studio/.env`.

### 4. Install Studio & Seed PKA USM Content
```bash
npm --prefix studio install
npm run sanity:seed
```
This uploads the avatar and thumbnail assets and creates the `siteProfile` singleton plus all 11 ordered PKA USM headers and links.

### 5. Run Sanity Studio
```bash
npm run studio
```
You can now add, reorder, hide, or edit links, section headers, profile bio, and theme colors directly from Sanity Studio.
