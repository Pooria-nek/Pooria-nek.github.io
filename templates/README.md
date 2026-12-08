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

## Images in blog posts

1. Put image files in `public/images/` (e.g. `public/images/diagram.png`).
2. Reference them in the markdown:

```markdown
![Description](/images/diagram.png)
```

3. Optional cover image in frontmatter:

```yaml
cover: /images/cover.jpg
```

Images appear in place on the post page. The cover (if set) is shown under the title.

Edit the frontmatter (title, dates, tags, etc.), replace the body, then set `draft: false` when ready.

The site picks up anything under `src/content/` automatically on the next build.
