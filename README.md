# Pooria Nek — Engineering & Technology

Personal site and technical space for engineering, software, embedded systems, and ideas.

**Live site:** [https://pooria-nek.github.io](https://pooria-nek.github.io)

## Features

- Bilingual (English + Persian) with RTL support
- Light / dark / system theme toggle
- Content collections ready for Blog, Projects, Documentation, and Firmware
- Browser-based ESP32 firmware updater (Web Serial + esptool-js)
- Deployed automatically to GitHub Pages

## Tech Stack

- [Astro](https://astro.build) 7
- MDX
- TypeScript
- CSS (custom properties + variable fonts)
- esptool-js (ESP32 flashing)
- GitHub Actions (deployment)

## Local Development

Requires Node.js ≥ 22.23.4.

```bash
git clone https://github.com/Pooria-nek/Pooria-nek.github.io.git
cd Pooria-nek.github.io
npm install
npm run dev
```

Then open [http://localhost:4321](http://localhost:4321).

### Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start the dev server |
| `npm run build` | Build for production |
| `npm run preview` | Preview the production build |

## Project Structure

```
src/
  content.config.ts   # Content collection schemas
  layouts/            # Base layout (theme, meta, fonts)
  pages/              # Routes (/, /fa/, /firmware/, …)
  styles/             # Global CSS
public/               # Static assets
```

Content collections (blog, projects, docs, firmware) are defined in `src/content.config.ts`. Place Markdown/MDX files under the corresponding `src/content/` directories.

## Deployment

Pushes to the `main` branch trigger the GitHub Actions workflow (`.github/workflows/deploy.yml`), which builds the site and deploys it to GitHub Pages.

## License

All rights reserved. Contact the author for usage permissions.
