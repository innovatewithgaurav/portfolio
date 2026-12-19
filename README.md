# Gaurav Kumar Gupta · Portfolio v2

Static site, no build step and no dependencies. Double-click `index.html`, or serve the folder:

```
npx serve .        # or: python -m http.server 8080
```

## Structure

| Path | What it holds |
| --- | --- |
| `index.html` | Landing gate (hold to enter, skippable, shown once per visit), hero, about, selected work, services, how I work, experience, contact |
| `css/site.css` | All styling, responsive rules and reduced-motion fallbacks |
| `js/data.js` | **All content**: profile, 21 projects (6 with Challenge / What I built / Result case studies), services, process, about, experience, education, awards |
| `js/main.js` | Landing gate, 3D particle sculpture, drag reel, case-file viewer, dock, cursor |
| `js/vendor/three.min.js` | three.js r128, bundled so the site works offline |
| `media/` | Posters, the six featured demo videos, portrait and résumé PDF |

## Updating content

Edit `js/data.js`. Each project has a `mode` (`unity`, `iot`, `print`, `design`) that sets its colour, a `cat` used by the archive filters, a `poster`, an optional local `video`, and a list of Google Drive file ids in `drive`. Projects with a local `video` preview on hover in the reel.

Projects open as a full-screen case file and can be linked directly as `#project/<slug>`, for example `#project/reflex-wall`.

## Deploy

Upload the folder as-is to Vercel, Netlify or GitHub Pages. No build command; the output directory is the folder root. Drive videos play only while their sharing is set to "Anyone with the link".
