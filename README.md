# Anshul Sharma portfolio

A single-page portfolio built with plain HTML, CSS, and JavaScript. There is no build step, so it deploys straight to GitHub Pages.

## Files

| File | What it does |
|---|---|
| `index.html` | All content and page structure |
| `style.css` | Design (colors are CSS variables at the top; dark and light themes) |
| `script.js` | Menu, theme toggle, animations, contact form |
| `images/` | Hero and About photos, resume PDF |

## Common edits

- **Project links:** search `index.html` for `View on GitHub`. Replace the `href` for VisionMatch and VectorMind with the repo URLs. To add a live demo, copy the button and change the text.
- **Resume:** replace `images/Anshul_Sharma_Resume.pdf`, keeping the same filename.
- **Experience dates:** edit the `<span class="tag">` in each timeline card in the Experience section.
- **Colors:** change `--accent-1`, `--accent-2`, `--btn-1`, and `--btn-2` at the top of `style.css`.
- **Social preview (optional):** once the site is live, uncomment the `og:url` and `og:image` lines in the `<head>` and fill in your URL.

## Preview locally

```bash
python3 -m http.server 8000
# open http://localhost:8000
```

## Deploy on GitHub Pages

Push these files to your Pages repository (repo **Settings → Pages → Deploy from a branch**). All paths are relative, so it works for both `username.github.io` and project sites. File names are case-sensitive on GitHub Pages, so keep the casing exactly as referenced in `index.html`.

## Contact form

The form posts to a Google Apps Script web app that writes to a Google Sheet (`scriptURL` in `script.js`). The sheet columns are `Name`, `Email`, and `Message`, so keep those field names unchanged.
