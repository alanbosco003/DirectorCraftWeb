
  # DirectorCraftAI

  Marketing site for DirectorCraftAI, exported from [Figma Make](https://www.figma.com/design/xyLvlGqQUvHfopkd6kZFCY/Design-DirectorCraft-Website).

  ## Running locally

  ```bash
  pnpm install
  pnpm dev
  ```

  ## Production build

  ```bash
  pnpm build
  pnpm preview
  ```

  Deploy the `dist/` folder to any static host (Vercel, Netlify, Cloudflare Pages, etc.).

  ## Deploy to Vercel

  ### Option A — Vercel Dashboard (recommended)

  1. Push this project to GitHub (or GitLab / Bitbucket).
  2. Go to [vercel.com/new](https://vercel.com/new) and import the repository.
  3. Vercel auto-detects Vite. Confirm these settings:
     - **Build Command:** `npm run build`
     - **Output Directory:** `dist`
     - **Install Command:** `npm install`
  4. Click **Deploy**.

  The included `vercel.json` handles client-side routing so `/docs` works on refresh.

  ### Option B — Vercel CLI

  ```bash
  npx vercel login
  npx vercel
  ```

  Follow the prompts. For production:

  ```bash
  npx vercel --prod
  ```
# DirectorCraftWeb
