# Guitar companion page maintenance / Guitar 背景文章维护

The public page explains the music and implementation behind the deployed App.
It is not a duplicate App interface or an installation tutorial.

## Source map

- `site/RESEARCH.md`: the research-first per-claim ledger, primary sources,
  implementation lines, inferences and unknowns. Recheck it when engine behavior changes.
- `site/landing.py`: independent EN/Chinese essay copy and static knowledge figures.
  It replaces the legacy marketing main after the original build supplies metadata,
  approved brand assets and family navigation.
- `site/landing.css`: standalone editorial typography, rhythm, light/dark tokens
  and phone layout. Its URL is content-hashed.
- `site/DESIGN.md`: final purpose, narrative and validation.
- `site/project.json`: source repository, App URL, route metadata and retained
  historical introduction/capture information. Current public essay copy is in `landing.py`.
- `site/build.py`: standard-library build entry point, still emits `/` and `/zh/`.

`guitar.js`, `demo.js`, `recording.js` and the old screenshot/GIF assets are retained
as source history but are not loaded by the final public essay. The public `main`
contains exactly one App image and no App controls, tabs, galleries or GIF player.

## The one App visual

The opening uses `site/assets/caged-c.png`, an authentic current instrument view:
C Major, Standard tuning, capo 0, C badge, `x 3 2 0 1 0`. Its current dimensions
are 1480×1259. It is presented intact with its capture-state caption, not rebuilt
from HTML shapes. Refresh it when the actual visual interface changes.

Other captures remain for provenance, not repeated public display:

| Asset | Actual state |
| --- | --- |
| `caged-a.png` | C major, A form: `x 3 5 5 5 3` |
| `caged-g.png` | C major, G form: `8 7 5 5 5 8` |
| `caged-e.png` | C major, E form: `8 10 10 9 8 8` |
| `caged-d.png` | C major, D form: `x x 10 12 13 12` |
| `scale-map.png` | Major (Ionian), full chord map, interval labels |
| `setup.png` | Instrument setup controls |
| `demo.gif` | Earlier genuine recorded interaction; compressed/retimed |

`ASSET-INVENTORY.md` records original sources and the initial collection.
Do not refresh README banners incidentally; their pipeline/provenance is separate.
No credentials or private data are required for this visual.

## Content accuracy

Recheck `utils/chordEngine.ts` before changing the search explanation. In particular,
keep exact CAGED recognition separate from partial similarity scoring, preserve
its standard-interval assumption, and do not claim every alternate-tuning result
gets a major-form letter. The bounded recursive search and fingering constraints
are heuristics, not a guarantee of exhaustiveness or comfort.

The two pitch-sequence examples use standard MIDI tuning from `utils/audioEngine.ts`
and the documented open-C/A-form-C fret arrays. If those inputs change, recalculate
the note/octave sequences. Playback uses real-guitar samples from Mohammed Alkooheji’s Acoustic Guitar
Notes Dataset (CC BY-SA 4.0); see `public/audio/guitar/README.md` for attribution. Third-party learning links supply musical context; they do not establish
an invented project origin story.

## Brand and build

Use `docs/readme/assets/frankie.svg` as the approved header/footer signature. Keep
product naming separate. The header uses the original SVG as a CSS mask; dark
mode preserves contrast. Favicons, App URL and family links remain in the existing build.

```sh
python3 site/build.py
python3 -m http.server 8080 --directory _site --bind 127.0.0.1
```

Review `/` and `/zh/`, desktop and 390/320px phone widths, light/dark/reduced-motion,
heading rhythm, primary App link, the one real image, source citations, and static
`#caged`, `#use`, `#start` anchors. Ensure `main img` count remains one, with zero
App controls and no loaded frontend scripts. The Pages workflow publishes `_site/`;
App deployment is separate. Do not include unrelated working-tree changes.
