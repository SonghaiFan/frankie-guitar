# Behind the notes: Guitar's companion essay

Designed and researched by the same dedicated Guitar agent, 2026-12-02.

## Purpose

The deployed app already explains its controls through use. This page now adds
what the app cannot communicate through controls alone: how pitch classes become
movable shapes, how tuning gives those shapes a geometry, and how the actual
implementation searches and sounds them.

This final purpose supersedes the interaction-led landing draft. The public page
has exactly one genuine App image at its beginning and one primary App link. It
has no recreated CAGED selector, setup tabs, GIF player, screenshot gallery or
step-by-step UI tutorial. Existing capture/provenance files remain in the repo.

## Research before layout

`site/RESEARCH.md` was written before this composition. Its per-claim ledger
separates implementation facts, musical context, arithmetic inference and
unknowns. Owning sources are the chord engine at immutable commit
`6f47f99c7d356496c0c5fdbbfea2f7eaab388f8d`, the current recorded-note audio
engine at `bb992bd40f43e97c5b960aba6f93da0112349ce7`, D’Addario's CAGED teaching and
Fender's standard-tuning explanation. No invented founder story is included.

The reader story is:

- The same C/E/G pitch-class identity can have different octave arrangements.
- CAGED connects familiar major-form families within standard-tuning geometry.
- The code enumerates matching string/fret options, prunes, filters and ranks.
- A second representation turns string/fret choices into recorded-note playback.

Exact badge recognition is distinguished from the softer ranking score. The
search budget and ergonomic heuristics are explained as implementation choices,
not advertised as exhaustive search or universal fingering judgment. Alternate
tuning generation is distinguished from major-form badge recognition.

## Editorial design

The real maple/walnut palette and approved signature preserve the instrument's
identity. The page follows system light/dark preference. A single immersive
capture anchors the opening; ample space then creates a clear shift into reading.

The body uses a wide outer margin with quiet sticky chapter headings and a
readable prose column. On narrow screens that collapses into a single continuous
article. Source links sit near their claims rather than in a remote bibliography.
The conclusion gives the reader a musical connection, not another sales section.

Three original static knowledge figures support reasoning without duplicating
App UI:

1. Two pitch sequences, calculated from the actual MIDI basis and documented C
   voicings, reduce to the same C/E/G pitch classes.
2. E–A–D–G–B–E alongside 5/5/5/4/5 makes the tuning assumption visible.
3. Pitch → recording → playback rate → envelope gives the audio paragraph a small
   signal-chain summary.

These figures are typography/HTML, not imitation product controls or copied
third-party chart artwork. No new library or JavaScript runtime is loaded.
Browser-native anchor navigation remains, with reduced-motion scroll behavior.

## Preserved contracts

- EN `/` and Chinese `/zh/`, canonical/alternate metadata and approved brand assets.
- The existing build command, app URL, source URL, family navigation and footer.
- Useful `#main`, `#caged`, `#use` and `#start` anchors, now static essay sections.
- Screenshot source provenance and all unrelated package-lock changes.

## Validation

- Standalone Python build and `git diff --check` pass.
- EN light and Chinese dark/reduced-motion at 1440, 390 and 320px: no document
  overflow or broken images.
- Every tested state has exactly one `main img`, zero App controls/tabs and zero
  loaded frontend scripts.
- Both documents have one H1, unique IDs, local assets and valid local anchors.
- Source citations resolve to researched primary documents or immutable code paths.
- Browser captures and metrics: `visual-review/2026-12-02/guitar-story/`.

Lighthouse is not installed; no performance score is claimed. No App behavior,
model call, credential, commit, push or deployment is part of this change.
