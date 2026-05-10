# adnenabdessaied.github.io

Personal site for Adnen Abdessaied. Single-page, statically served from GitHub Pages.

## Structure

```
.
├── index.html           # the entire site (HTML + inline CSS)
├── assets/js/sleek.js   # progress bar + reveal-on-scroll
├── images/me.jpeg       # profile photo / favicon
├── CNAME                # custom domain
└── .nojekyll            # tells GitHub Pages to skip Jekyll
```

## Editing

- **Content** (bio, news, publications, teaching, CV link, contact) lives in `index.html`.
  Each section is clearly delimited (`<!-- ─── NEWS ─── -->`, etc.).
- **Look and feel** lives in the `<style>` block at the top of `index.html`.
- **Behaviour** (scroll progress + reveal animations) lives in `assets/js/sleek.js`.

## Local preview

No build step required. Serve the folder with any static server, e.g.:

```bash
python3 -m http.server 8000
```

Then open <http://localhost:8000>.
