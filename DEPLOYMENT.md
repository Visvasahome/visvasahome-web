# Visvasa Home - Universal Hosting & Deployment Guide

This project is fully configured for seamless deployment on **ANY** hosting provider with zero 404 routing errors on page refresh.

---

## 1. Vercel (Recommended for fast serverless edge)
- **Configuration File**: `vercel.json` (already pre-configured in project root)
- **Deploy via Web**:
  1. Push code to GitHub/GitLab.
  2. Import project in [Vercel Dashboard](https://vercel.com/new).
  3. Framework Preset: **Vite**.
  4. Build Command: `npm run build`.
  5. Output Directory: `dist`.
  6. Click **Deploy**.
- **Deploy via CLI**:
  ```bash
  npm i -g vercel
  vercel
  ```

---

## 2. Netlify
- **Configuration Files**: `netlify.toml` and `public/_redirects` (pre-configured)
- **Deploy via Web**:
  1. Connect your repository on [Netlify](https://app.netlify.com/).
  2. Build command: `npm run build`.
  3. Publish directory: `dist`.
  4. Click **Deploy Site**.
- **Deploy via CLI**:
  ```bash
  npm i -g netlify-cli
  netlify deploy --prod --dir=dist
  ```

---

## 3. cPanel / Hostinger / GoDaddy / Apache Shared Hosting
- **Configuration File**: `public/.htaccess` (automatically included in `dist/` upon build)
- **Steps**:
  1. Run `npm run build`.
  2. Open your hosting File Manager or FTP (e.g. FileZilla).
  3. Navigate to `public_html` (or your domain root folder).
  4. Upload and extract all contents inside the `dist/` folder (including `.htaccess`).
  5. Your site is live! Deep URLs like `/services` or `/support` will never throw 404 errors.

---

## 4. GitHub Pages
- **Configuration Files**: `public/404.html` and `.github/workflows/deploy.yml`
- **Automatic GitHub Actions**:
  1. Push your repository to GitHub.
  2. In your repo settings -> **Pages** -> Source: Select **GitHub Actions**.
  3. Every push to `main` or `master` will automatically build and publish to your `.github.io` domain!
- **SPA routing**: Handled automatically via `404.html` and `index.html` router script.

---

## 5. Firebase Hosting
- **Configuration File**: `firebase.json` (pre-configured)
- **Steps**:
  1. `npm install -g firebase-tools`
  2. `firebase login`
  3. `firebase init hosting` (choose existing project, use `dist` as public directory)
  4. `npm run build`
  5. `firebase deploy --only hosting`

---

## 6. Cloudflare Pages
- **Configuration Files**: `public/_redirects` and `public/_headers`
- **Steps**:
  1. Go to Cloudflare Dashboard -> **Workers & Pages** -> **Create application** -> **Pages**.
  2. Connect git repository.
  3. Framework preset: **Vite**.
  4. Build command: `npm run build`.
  5. Output directory: `dist`.
  6. Click **Save and Deploy**.

---

## 7. VPS / Nginx / Docker
- **Configuration Files**: `nginx.conf`, `Dockerfile`, `.dockerignore`
- **Docker deployment**:
  ```bash
  docker build -t visvasa-website .
  docker run -d -p 80:80 visvasa-website
  ```
- **Nginx VPS (Ubuntu/Debian)**:
  1. Copy `dist/` contents to `/var/www/visvasahome`.
  2. In your Nginx site config, add:
     ```nginx
     location / {
         try_files $uri $uri/ /index.html;
     }
     ```
  3. Reload Nginx: `sudo systemctl reload nginx`.

---

## 8. Render / Railway / Fly.io
- Build Command: `npm run build`
- Publish/Static Directory: `dist`
- Or use Dockerfile option for auto-container deployment.
