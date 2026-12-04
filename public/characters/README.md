# Character art to draw

The app loads these four files by exact name. Drop your finished art directly
into this folder (`public/characters/`) — no code changes needed once the
files exist, the dev server hot-reloads automatically.

| File            | Where it shows up                                                                                              | Mood / pose to draw                                               |
| --------------- | -------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------- |
| `idle.png`      | 1) Big, full illustration on the landing page. 2) Small circular avatar in the corner while answering the quiz | Neutral, relaxed, waiting — calm default expression               |
| `calm.png`      | Small circular avatar on the result page, if your answers scored low-energy                                    | Soft, quiet, content — e.g. closed/half-lidded eyes, gentle smile |
| `happy.png`     | Small circular avatar on the result page, if your answers scored mid-energy                                    | Warm, open smile, friendly and at ease                            |
| `energetic.png` | Small circular avatar on the result page, if your answers scored high-energy                                   | Excited, big grin, maybe arms up or a little motion-lines bounce  |

`idle.png` is the only one shown twice — once large and uncropped (landing page), once tiny and circle-cropped (quiz corner) — so see "Circular crop" below for how to compose it safely for both.

Which mood shows on the result page is computed automatically from the
quiz answers (more "jump in / do it with others / go out" style answers
push the score toward `energetic`; more "take it slow / solo / listen"
answers push it toward `calm`).

## File specs (keep all four consistent so switching between them doesn't jump around)

- **Format:** PNG with a transparent background (no background color/shape).
- **Canvas size:** same for all four files — e.g. **1000 × 1120 px** (or any
  consistent ratio close to that; just keep it identical across files).
- **Character placement:** centered horizontally, standing on/near the
  bottom edge of the canvas, with a little breathing room on all sides —
  this is what makes the pop-in/float animation look right.
- **Line/color style (to match the rest of the site):** thick dark-navy
  outline (`#173B51`), hand-drawn/doodle feel. Suggested palette already
  used elsewhere in the app, pick one or mix:
  - Hair/hoodie accent: `#57C8CF` (teal), `#F486A5` (pink), `#FFD638` (yellow), `#A890D9` (lavender), or `#88C789` (green)
  - Skin: `#FFD2C7`
  - Body/shirt: `#FFFAF0`
- **Export at 2×** the display size for crisp retina rendering (the images
  are shown at roughly 90–150px tall in the UI, so ~300–400px tall source
  art is already plenty — bigger is fine too, it'll scale down).

## Circular crop (`calm`/`happy`/`energetic`, and `idle` on the quiz corner)

These three — plus `idle.png` when it's shown small during the quiz — sit
inside a **circular frame**, so the corners of your canvas get cut off.
Keep the character's head and shoulders inside a centered circle roughly
80% of the canvas width, with any extra details (hands, feet, props)
allowed to bleed into the corners that get clipped. `idle.png` on the
landing page is shown full and uncropped, so just make sure the pose still
reads fine both ways — face centered, nothing important near the edges.

## If you want more states later

Just add another PNG (e.g. `thinking.png`) to this folder and reference it
with `publicAsset("characters/thinking.png")` as the `src` prop on
`<Character />` (see [src/components/Character.tsx](../../src/components/Character.tsx)) — no other wiring required.

## Until the files exist

The `<Character />` component shows a plain dashed-circle placeholder with a
"?" instead of a broken image icon, so the app keeps working while you draw.
