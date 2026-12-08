# Content Templates

Copy a template into the matching content folder, rename it, and fill it in.

| Template | Copy to | Purpose |
|----------|---------|---------|
| `blog-post.md` | `src/content/blog/your-slug.md` | Technical guides, series, notes (like the Graphify series) |
| `project.md` | `src/content/projects/your-slug.md` | Hardware / firmware projects (PlatformIO, ESP32, etc.) |

## Quick start

```bash
# Blog post
cp templates/blog-post.md src/content/blog/my-guide.md

# Project
cp templates/project.md src/content/projects/my-device.md
```

Edit the frontmatter (title, dates, tags, etc.), replace the body, then set `draft: false` when ready.

The site picks up anything under `src/content/` automatically on the next build.
