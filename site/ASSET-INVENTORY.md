# Landing asset inventory

Audited 2026-12-02 before redesign. Existing real screenshots were inspected visually. Original capture dates and states remain in `GUIDE.md`.

## Design read

Walnut instrument panel with maple lettering. Native CSS keeps the existing standalone build. DESIGN_VARIANCE 7, MOTION_INTENSITY 3, VISUAL_DENSITY 3.

Visual hammer: Actual wood fretboard and five CAGED shape captures.

Source of truth: `components/Controls.tsx; components/Fretboard.tsx; utils/chordEngine.ts`. Existing icons, approved Frankie signature and lockups retained. No invented metrics, testimonials or UI.

## Collected captures

| Source | Dimensions | Provenance |
| --- | --- | --- |
| `site/assets/caged-a.png` | 1480 × 1259 | Actual app capture; see GUIDE.md for capture state. |
| `site/assets/caged-c.png` | 1480 × 1259 | Actual app capture; see GUIDE.md for capture state. |
| `site/assets/caged-d.png` | 1480 × 1259 | Actual app capture; see GUIDE.md for capture state. |
| `site/assets/caged-e.png` | 1480 × 1259 | Actual app capture; see GUIDE.md for capture state. |
| `site/assets/caged-g.png` | 1480 × 1259 | Actual app capture; see GUIDE.md for capture state. |
| `site/assets/chord.png` | 1468 × 1247 | Actual app capture; see GUIDE.md for capture state. |
| `site/assets/demo.gif` | 801 × 680 | Actual app capture; see GUIDE.md for capture state. |
| `site/assets/scale-map.png` | 1480 × 1259 | Actual app capture; see GUIDE.md for capture state. |
| `site/assets/setup.png` | 1480 × 1259 | Actual app capture; see GUIDE.md for capture state. |
| `site/assets/voicing.png` | 1468 × 1247 | Actual app capture; see GUIDE.md for capture state. |

## Demonstration

Existing `demo.gif` is real recorded app interaction, compressed and retimed. It remains labelled as an earlier capture and requires opt-in; it is not a performance measurement.

## Composition

One hero claim, one app CTA, large real product visual, three visual value chapters. Preserve functional explainer demo. Technical and operational notes move into a disclosure below the value chapters.

## Brand asset sources

- `public/frankie-guitar-app-icon.svg`
- `public/frankie-guitar-lockup-dark.svg`
- `public/frankie-guitar-lockup.svg`
- `public/frankie-guitar-symbol-white.svg`
- `public/frankie-guitar-symbol.svg`
- Approved family signature: `docs/readme/assets/frankie.svg`.

## Verified locally

- Standalone Python build and JavaScript syntax checks pass.
- Three visual value chapters in both languages; original functional explainer preserved.
- Desktop (1440px), mobile (390px), and Chinese dark/reduced-motion mobile reviewed in browser: no horizontal document overflow.
- Demo control changes the real source-backed state; GIF loads only after explicit Play and is removed on Stop.
- Both languages have no missing local image/script/stylesheet paths or duplicate IDs.
- No app behavior, credentials, paid API calls, commit, push or deployment changes.

## Dedicated Guitar pass

The final single-app design uses the full genuine C-major capture as the hero, all five CAGED captures in a keyboard-operable comparison bench, and the setup/scale-map pair in an instrument study. No new generated image or imitation product UI was introduced. The existing earlier recording is opt-in and retains its provenance label. See `DESIGN.md` for final rationale and evidence.

## Final editorial purpose

The latest user correction supersedes the earlier interaction-led composition.
Only `caged-c.png` is displayed as the public page's single App visual. Other
captures, GIF provenance and approved artwork remain preserved here but are not
repeated below the opening. Static musical notation in the essay is derived from
source pitch/MIDI data; it is not another App UI or third-party copied artwork.
See `RESEARCH.md` for the research-first claim ledger and `DESIGN.md` for final rationale.
