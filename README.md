# GurgaonService Website

Static marketing site for GurgaonService (7 service pages + contact).

## Local preview

```bash
npm run preview
```

Open `http://localhost:3000`

## Pre-deploy check

```bash
npm run check
```

Verifies image/CSS/JS paths referenced in HTML exist.

## Deploy (no build step)

Publish the **repository root** as the site root (`index.html` at `/`).

### Netlify (recommended for contact form)

1. Connect this repo in [Netlify](https://www.netlify.com/).
2. Build command: *(leave empty)*
3. Publish directory: `.` (project root)
4. Deploy.

The contact form uses [Netlify Forms](https://docs.netlify.com/forms/setup/). After deploy, open **Site settings → Forms** to enable notifications.

### Vercel

1. Import the repo in [Vercel](https://vercel.com/).
2. Framework preset: **Other**
3. Output directory: `.` (root)
4. Deploy.

`vercel.json` is included. For form submissions on Vercel, wire the contact form to [Formspree](https://formspree.io/) or another form backend.

### GitHub Pages

1. Push to GitHub.
2. **Settings → Pages →** Source: deploy from branch `main`, folder `/ (root)`.
3. `.nojekyll` is included so assets serve correctly.

### Any static host (S3, Azure Static Web Apps, cPanel)

Upload all files keeping the folder structure. Point the domain document root to this directory.

## Before go-live

1. Update `https://www.gurgaonservice.in` in `sitemap.xml`, `robots.txt`, and Open Graph tags in `index.html` to your real domain (if different).
3. Run `npm run check`.
4. Test contact form on your host (Netlify) or connect Formspree (other hosts).

## Project structure

```
index.html          Home
contact.html        Contact + form
pages/              Service pages
css/styles.css      Styles
js/script.js        Interactions
images/             Media (URL-safe folder names)
404.html            Custom not found page
netlify.toml        Netlify config
vercel.json         Vercel config
```
