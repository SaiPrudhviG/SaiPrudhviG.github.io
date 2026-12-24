# Portfolio — G Sai Prudhvi Reddy

**Live:** https://saiprudhvig.github.io/

A single-page, dependency-free portfolio generated from the public repositories at
[github.com/SaiPrudhviG](https://github.com/SaiPrudhviG?tab=repositories).

## Files

| File | Purpose |
| --- | --- |
| `index.html` | Page structure and copy |
| `styles.css` | All styling, layout and animations |
| `script.js` | Project data, filtering, scroll reveals, typing effect |
| `favicon.svg` | Site icon |
| `SaiPrudhviReddy_Resume.pdf` | Résumé served from the hero and contact sections |
| `reel.mp4` | 42-second vertical promo reel (1080×1920), opened in a modal from the hero |
| `reel-cover.jpg` | Poster image for the reel |

No build step, no frameworks, no npm. The reel's source and renderer live in `reel/`; see `reel/README.md` to re-render it (`node_modules` and build output are git-ignored).

## What's on the page

- **Hero** — headline, résumé download, "Watch reel" modal and quick facts
- **About** — summary, stats, experience & education timeline, skills and certifications
- **Featured work** — FAT-A-FOT plus three more projects
- **Research** — LLM evaluation & calibration, prompt robustness comparison
- **Repository archive** — all 24 public repos, filterable by language
- **Contact** — email (button + copy-to-clipboard + visible address), LinkedIn, résumé

## Preview locally

```powershell
# from the portfolio folder
npx serve .
# or
node -e "const h=require('http'),f=require('fs');h.createServer((q,s)=>{let p=q.url==='/'?'/index.html':q.url;f.readFile(__dirname+p,(e,d)=>{if(e){s.writeHead(404);return s.end()}s.end(d)})}).listen(8000)"
```

Then open http://localhost:8000.

## Hosting

Hosted with GitHub Pages from the `main` branch of
[`SaiPrudhviG/SaiPrudhviG.github.io`](https://github.com/SaiPrudhviG/SaiPrudhviG.github.io).
Any push to `main` redeploys automatically (usually within 1–2 minutes).

## Things to personalise

- **Email** — `saiprudhvireddyg69@gmail.com` appears in the contact section, research note and footer
  of `index.html` (search for it to change every occurrence).
- **Résumé** — to update it, overwrite `SaiPrudhviReddy_Resume.pdf` with the new PDF.
  Note that the PDF includes your phone number, which is not shown on the page itself.
- **Reel** — to update it, re-render in `reel/` (see `reel/README.md`), then copy
  `reel/reel.mp4` over `reel.mp4` and re-export `reel-cover.jpg` from `reel/reel-cover.png`.
- **Project copy** — descriptions live in the `projects` array at the top of `script.js`;
  edit or add entries there and the grid updates automatically.
- **Research links** — the two research cards in `index.html` say "coming soon"; replace that
  line with a repo/notebook link when they are public.
- **LinkedIn** — linked in the contact section and footer.

## Notes

- Project details (names, languages, stars, years, links) were pulled from the GitHub API
  for the account's public repositories.
- The language percentages in the About section are approximate repository counts, not
  byte counts.
- Animations respect `prefers-reduced-motion`.
- `reel/` is a local build folder for the promo video and is ignored by git.
