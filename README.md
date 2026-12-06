# Personal research website

Static site, no build step. All content is in **`assets/js/content.js`**.

```
index.html             page shell (nav, sidebar, content containers)
assets/css/style.css   styling (AcadHomepage-inspired layout)
assets/js/content.js   ← edit this: profile, about, blog posts, projects, education
assets/js/main.js      renders content.js into the page
assets/img/            avatar, favicon, project illustrations (SVG)
```

## Editing

- **Links** (email, GitHub, X, Scholar, LinkedIn, CV): fill in `url` in `profile.links`. Empty links are hidden once draft markers are off.
- **Photo**: put `avatar.jpg` in `assets/img/` and set `profile.avatar`.
- **Projects**: add/remove objects in `projects`. `status` is `ongoing`, `exploration` or `completed`.
- **Publications**: the section and nav item appear automatically once `publications` has an entry (example in the file).
- **Draft markers**: items with `draft: true` show a dashed VERIFY tag. When everything is checked, set `showDraftMarkers: false`.

## Preview locally

```powershell
python -m http.server 8765
```

Then open http://localhost:8765 (opening `index.html` directly also works in most browsers).

## Deploy on GitHub Pages

1. Create a repo named `<your-github-username>.github.io`.
2. Push these files to its `main` branch.
3. The site is live at `https://<your-github-username>.github.io` within a minute or two.
