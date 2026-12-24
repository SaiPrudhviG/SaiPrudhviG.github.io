# Portfolio promo reel

A 42-second vertical (1080×1920, 30 fps, H.264 + AAC) promo video, rendered entirely in code.

- **`reel.mp4`** — the finished video (42 s, 9:16)
- **`reel-cover.png`** — cover frame captured at 14.8 s

## Re-render

```powershell
cd C:\Users\saipr\portfolio\reel
npm install        # only if node_modules is missing
node render.js     # 1260 frames, takes a few minutes
```

Requires Node 20+. Uses `@napi-rs/canvas` for drawing (Skia) and the bundled
`ffmpeg-static` binary for encoding, so no system ffmpeg is needed.

Preview single frames without encoding:

```powershell
$env:TEST_FRAMES = "3,9,15,24,31,38"
node render.js     # writes frame-<t>.png for each time in seconds
```

## Scenes

| Time | Scene | Content |
| --- | --- | --- |
| 0–5.6 s | Intro | Avatar, name, "Software Developer · AI Evaluation Researcher" |
| 5–11.2 s | The archive | 24 public repositories, 6 languages, 8 years, FAT-A-FOT apps |
| 11–20 s | FAT-A-FOT | Flagship three-app food-ordering ecosystem |
| 20–28 s | More work | C# desktop, R WhatsApp analyser, HTML banking system |
| 28–34.6 s | How I build & evaluate | Learn · Build · Evaluate |
| 34.3–42 s | CTA | "Let's build something real.", email, GitHub, LinkedIn, location |

## Files

| File | Purpose |
| --- | --- |
| `render.js` | All scene drawing, audio-bed synthesis and ffmpeg encode |
| `assets/` | Avatar and the woff2 fonts used by the canvas |
| `package.json` | Dependencies (`@napi-rs/canvas`, `ffmpeg-static`) |

`node_modules/`, `reel.mp4`, `reel-cover.png`, `assets/bed.wav` and test frames are local build
output and are ignored by git in the portfolio repo. The site serves copies at the repo root as
`reel.mp4` and `reel-cover.jpg`.
