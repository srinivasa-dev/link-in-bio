# LinkHive, Flat Pastel Link-in-Bio Template

A lightweight, flat pastel Link-in-Bio page built with plain HTML, CSS, and vanilla JavaScript. No frameworks, no build step, and easy to host free on GitHub Pages.

Live example: [links.srinivasa.dev](https://links.srinivasa.dev)

## Screenshots

| Light Mode (`matcha`, Desktop) | Dark Mode (`lavender-mist`, Mobile) |
| :---: | :---: |
| ![Matcha Light Desktop Preview](./assets/images/preview.png) | ![Lavender Mist Dark Mobile Preview](./template/assets/images/preview-dark-lavender.png) |

## What Is Included

- Six flat pastel palettes (`matcha`, `newsprint-clay`, `lavender-mist`, `peach-blossom`, `powder-sky`, `butter-sage`), each tuned for both Light and Dark modes
- Responsive layout across mobile, tablet, and desktop with zero horizontal overflow
- Automatic system theme detection plus a Light/Dark toggle saved in `localStorage`
- Expandable `<details>` card pattern for newsletters, topic tags, or nested links
- 26 ready-to-use monochrome SVG icons (`YouTube`, `Twitch`, `X`, `Instagram`, `TikTok`, `LinkedIn`, `Discord`, `Spotify`, `Bluesky`, `Threads`, `Mastodon`, `Reddit`, `GitHub`, `Substack`, `Medium`, `Ko-fi`, `Patreon`, `Email`, `Google Play`, `App Store`, `Strava`, `Unsplash`, `Google Maps`, and more) in [`template/assets/icons/`](./template/assets/icons/) and [`template/ICONS.md`](./template/ICONS.md)

## Step 1: Create Your Own Copy

1. Click **Use this template** on GitHub (or clone the repo directly):
   ```bash
   git clone https://github.com/srinivasa-dev/link-in-bio.git my-links
   cd my-links
   ```
2. *(Repo owner note: Enable **Settings -> General -> Template repository** on GitHub so visitors see the green **Use this template** button.)*

## Step 2: Initialize the Starter Template

The live root files in this repository belong to `links.srinivasa.dev`. Clean starter files live inside [`template/`](./template/).

### Option A: macOS / Linux (1 command)

Run the setup script from the repository root:

```bash
./setup.sh
```

It replaces root `index.html` and `assets/` with the clean starter files from `template/`, deletes the author's personal photos, and removes `template/` and `setup.sh` so your copy is ready to edit.

### Option B: Windows / Manual Copy

1. Delete `assets/images/profile-pic.jpg`, `assets/images/profile-matcha.jpg`, and `assets/images/preview.png`.
2. Copy everything inside `template/` (`index.html`, `ICONS.md`, and `template/assets/`) into the repository root, overwriting the root `index.html`, `assets/style.css`, and `assets/app.js`.
3. Delete the `template/` folder and `setup.sh`.

## Step 3: Pick a Pastel Palette

Open `index.html` and change the `data-palette` attribute on the `<html>` tag:

```html
<html lang="en" data-palette="lavender-mist">
```

Available palettes (all support Light and Dark modes):

| Palette ID | Light Vibe | Dark Vibe |
| :--- | :--- | :--- |
| `matcha` | Soft sage and warm oat | Deep forest charcoal and sage mint |
| `newsprint-clay` | Warm newsprint and terracotta | Espresso and soft clay |
| `lavender-mist` | Soft lilac and muted indigo | Twilight slate and pastel lavender |
| `peach-blossom` | Blush peach and dusty coral | Deep cocoa and warm blush |
| `powder-sky` | Ice sky and cerulean | Deep slate and sky blue |
| `butter-sage` | Butter cream and olive | Warm charcoal and pale gold |

Tip: When testing locally, you can preview any palette without editing HTML by opening `index.html?palette=peach-blossom` in your browser. Once you pick one, set `data-palette="..."` in `index.html`.

## Step 4: Customize Your Profile and Links

1. Drop your profile photo into `assets/images/` (recommended square `512x512` JPG/PNG/WebP) and update `<img class="avatar" src="./assets/images/your-photo.jpg" ...>` in `index.html`.
2. Update `<title>`, `<meta name="description">`, `<h1 class="name">`, and `<p class="subtitle">`.
3. Edit the `<ul class="links-list">` items with your own URLs and labels.
   - Standard link row:
     ```html
     <li>
       <a class="link-row" href="https://youtube.com/@yourhandle" target="_blank" rel="noopener noreferrer">
         <span class="link-icon" aria-hidden="true">
           <!-- Paste SVG from ICONS.md -->
         </span>
         <span class="link-label">YouTube</span>
         <span class="link-meta" aria-hidden="true">@yourhandle</span>
         <span class="link-arrow" aria-hidden="true">
           <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
             <path d="M7 17 17 7M9 7h8v8"/>
           </svg>
         </span>
         <span class="visually-hidden"> (opens in new tab)</span>
       </a>
     </li>
     ```
   - Expandable card: Duplicate or customize the `<details class="disclosure-card">` block for Substack topics, side projects, or links you want grouped under one row.

## Step 5: Add Icons

Open [`template/ICONS.md`](./template/ICONS.md) (or `ICONS.md` after running `./setup.sh`), pick a platform (`YouTube`, `Twitch`, `Discord`, `Spotify`, `X`, `Instagram`, `Ko-fi`, etc.), and paste its `<svg>` block inside `<span class="link-icon" aria-hidden="true">`. Because the icons use `currentColor`, they adapt automatically when switching palettes or Light/Dark mode.

## Step 6: Deploy Free on GitHub Pages

1. Commit and push your changes to `main`:
   ```bash
   git add .
   git commit -m "Personalize link-in-bio page"
   git push origin main
   ```
2. On GitHub, go to **Settings -> Pages**.
3. Under **Build and deployment**, set **Source** to **Deploy from a branch**, select **`main`** and **`/ (root)`**, and click **Save**.
4. Wait 1 to 2 minutes for your site to go live at `https://<your-username>.github.io/<repo-name>/` (or add a `CNAME` file for a custom domain).

## Attribution and License

- **Template Design, HTML, CSS, and Visual Assets:** Licensed under **CC BY 4.0** ([`LICENSE.txt`](./LICENSE.txt)). You are free to share and adapt this template for personal or commercial use, provided you keep visible attribution linking back to this repository in your deployed footer:
  ```html
  <small>
    Made by Your Name ·
    <a class="footer-link" href="https://github.com/srinivasa-dev/link-in-bio" target="_blank" rel="noopener noreferrer">
      Template by Srinivasa Yadav<span class="visually-hidden"> (opens in new tab)</span>
    </a>
  </small>
  ```
- **Personal Portraits (`assets/images/profile-pic.jpg`, `assets/images/profile-matcha.jpg`):** Represent Srinivasa Yadav and must be replaced with your own avatar before publishing.
- **JavaScript and Setup Scripts (`app.js`, `setup.sh`):** Licensed under the **MIT License**.
