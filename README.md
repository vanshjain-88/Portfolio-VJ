# Vansh Jain — portfolio

Static one-page portfolio. Vite + TypeScript, GSAP, and local fonts. The production build is a folder of files, so it can run on a laptop with nginx or any static file server.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:5173

## Build

```bash
npm run build
npm run preview
```

The site is written to `dist/`. Paths are relative, so the folder can sit at a domain root or in a subdirectory.

## Serve on Ubuntu

```bash
sudo apt update
sudo apt install -y nginx
sudo mkdir -p /var/www/portfolio
sudo cp -r dist/* /var/www/portfolio/
```

Point nginx at `/var/www/portfolio` and reload:

```nginx
server {
  listen 80;
  server_name _;
  root /var/www/portfolio;
  index index.html;
}
```

```bash
sudo nginx -t
sudo systemctl reload nginx
```

## Edit content

All copy and links live in `src/content.ts`. Project diagrams live in `src/diagrams.ts`, line motifs and the hero dial in `src/motifs.ts`.

- **Portrait:** drop `public/media/portrait.jpg` (4:5) and it replaces the helix motif in About automatically.
- **Look and theme:** the header has two toggles (Night / Lab, Dark / Light). `?look=lab&theme=light` also works in the URL. Once you pick a look, delete the other block of tokens in `src/style.css` and the `data-look-toggle` button in `src/main.ts`.
- **Beyond work:** the four hobby cards currently use lorem ipsum in `content.beyond`.
