# Behind Frankie Guitar: research before composition

Researched 2026-12-02. This supersedes the earlier interaction-led marketing outline.
The user wants a companion essay, with one real app visual, then substantive musical
and implementation context. No new agent was delegated; the same Guitar agent
performed this research, following the user's one-agent-per-app instruction.

## Current-release audio supersession

Verified during the Pages release on 2026-12-02: the App audio implementation
changed after the original research snapshot. The original ledger below records
`6f47f99` faithfully, but its triangle-oscillator/low-pass synthesis subsection
and the corresponding “not a sampled guitar” limitation are historical and are
superseded for the current public page.

Current audio source:
[recorded-note engine at bb992bd](https://github.com/SonghaiFan/frankie-guitar/blob/bb992bd40f43e97c5b960aba6f93da0112349ce7/utils/audioEngine.ts).
Lines 7-10 define the unchanged standard MIDI basis and recorded range 38-80
(D2-G#5, 43 notes); lines 19-37 load decoded recordings; lines 48-52 calculate
MIDI pitch; lines 55-82 play buffers through a gain envelope, changing playback
rate for pitches beyond the recorded range; lines 96-113 schedule the chord.
This confirms sampled playback, not the earlier oscillator/filter signal chain.

[Recording provenance and licence](https://github.com/SonghaiFan/frankie-guitar/blob/bb992bd40f43e97c5b960aba6f93da0112349ce7/public/audio/guitar/README.md)
identifies Mohammed Alkooheji's Acoustic Guitar Notes Dataset, version 3, the
43 adapted steel-string recordings and CC BY-SA 4.0 terms. The public page's
MIDI/audio-engine citations now pin this release revision. The static voicing
note sequences remain valid because the MIDI basis and calculation are unchanged.
Chord-engine citations keep their original immutable source snapshot.

## Owning sources

Local source snapshot: `6f47f99c7d356496c0c5fdbbfea2f7eaab388f8d`.
The unrelated package-lock edit is not part of this research.

- [Chord engine](https://github.com/SonghaiFan/frankie-guitar/blob/6f47f99c7d356496c0c5fdbbfea2f7eaab388f8d/utils/chordEngine.ts)
- [Chord/tuning definitions](https://github.com/SonghaiFan/frankie-guitar/blob/6f47f99c7d356496c0c5fdbbfea2f7eaab388f8d/constants.ts)
- [Audio engine](https://github.com/SonghaiFan/frankie-guitar/blob/6f47f99c7d356496c0c5fdbbfea2f7eaab388f8d/utils/audioEngine.ts)
- [D’Addario: A Guitarist’s Guide to the CAGED System](https://www.daddario.com/blogs/guitar/guitarists-guide-to-the-caged-system), sections “What is the CAGED System?”, “The CAGED Chord Shapes”, “Chord Transitions”.
- [Wolf Marshall / D’Addario C-A-G-E-D chart](https://www.daddario.com/globalassets/pdfs/guitar/caged_system.pdf), page 1. Its introduction and linked chord forms corroborate the system's organizing purpose. No chart artwork will be copied.
- [Fender: Standard Tuning: How EADGBE Came to Be](https://www.fender.com/articles/setup/standard-tuning-how-eadgbe-came-to-be), paragraphs describing the fourths/third tuning pattern. Historical anecdotes are not needed for this page.

## Claim ledger

| Claim | Evidence | Status | Page use |
| --- | --- | --- | --- |
| A major chord is encoded by pitch-class intervals 0, 4, 7 from its root. C major therefore uses C, E, G. | `constants.ts:75-79`; `chordEngine.ts:257-258` | Confirmed implementation; note-name result derived arithmetically | Explain chord identity before the visual shape. |
| A voicing is a particular distribution of chord tones across strings/registers, distinct from a fingering template. | Actual fret arrays plus `audioEngine.ts:15-17,35-44`; musical terminology explained in our own words | Conceptual explanation; examples computed from implementation | A small static pitch-sequence figure, not app controls. |
| Open C `x 3 2 0 1 0` sounds C3 E3 G3 C4 E4; A-form C `x 3 5 5 5 3` sounds C3 G3 C4 E4 G4 under standard tuning/no capo. | `audioEngine.ts:15-17,35-44`; the two actual captured fret arrays; independently calculated MIDI pitches | Confirmed arithmetic for these examples | Show same pitch-class identity with different arrangement. Do not use five screenshots. |
| CAGED is named after five open major-form families, useful for relating chord positions across the neck. It does not mean only five chord names exist. | D’Addario article named sections; Wolf Marshall chart page 1 | Confirmed primary teaching sources | Compact musical context, tied immediately to the engine's five templates. |
| Standard tuning runs E A D G B E. Adjacent intervals are 5,5,5,4,5 semitones, including a major third between G and B. | Fender tuning article; `constants.ts:33-36`; `chordEngine.ts:111-127` | Confirmed | Explain why a standard-tuning shape assumes a particular geometry. |
| A uniform transposition or capo preserves the adjacent interval pattern; retuning individual strings may not. | `chordEngine.ts:264-265` and interval differences `111-127,189-204`; `constants.ts:34-42` | Direct algebraic inference, explicitly treated as such | Explain capo versus alternate tuning without a setup tutorial. |
| The engine first builds a set of target pitch classes, optionally including a chosen bass pitch class. | `chordEngine.ts:246-265` | Confirmed | First part of constraint-search explanation. |
| Each string gets only matching frets plus mute; open-string pitch is evaluated after capo. Search uses relative frets up to min(15,22-capo). | `chordEngine.ts:267-291` | Confirmed | A short readable equation replaces exhaustive option lists. |
| Recursive search prunes missing-note coverage, chosen bass on the first sounding string, fret span, open-string compatibility and simplified finger-count constraints. All target notes must be covered. | `chordEngine.ts:294-396` | Confirmed | Explain the implementation as a constraint search. Do not say it proves physical playability. |
| Search is bounded by 10,000 recursive visits, so the result is not a guaranteed enumeration of every possible fingering. | `chordEngine.ts:296-310` | Confirmed | An explicit limitation, useful technical substance. |
| The subset pass removes a candidate when another candidate keeps its sounding frets and adds strings. Sorting then uses position, root/form preference, fretted-note count, span, pattern score, sounding strings and interior mutes. | `chordEngine.ts:401-497` | Confirmed | Distinguish pruning/ranking from musical judgment; not a learned recommendation model. |
| CAGED score and letter badge use different tests. Score allows partial matching; the badge requires exact offsets and exact muted strings for one of the five major-form templates, with a root at its anchor. Both require 5,5,5,4,5 adjacent intervals. | `chordEngine.ts:70-102,106-181,184-239,499-510` | Confirmed | Important implementation nuance. Avoid calling all useful voicings CAGED-badged. |
| Alternate tunings can generate voicings even when no CAGED letter is assigned. | `generateChords` has no standard-tuning gate; only CAGED functions do: `246-396` vs `127,204` | Confirmed source inference | Clearly separate general voicing generation from major-form recognition. |
| Sound is synthesized with Web Audio: MIDI-derived frequency, triangle oscillator, low-pass filter and gain envelope. Strumming schedules strings with 40ms index spacing. | `audioEngine.ts:7-17,35-79,85-103`; Fretboard playback calls `components/Fretboard.tsx:230-234` | Confirmed | Close the technical essay with sound as a second representation, not a recording claim. |
| The bass constraint checks the first sounding string's pitch class, not a general frequency-aware proof of the lowest note under every unusual tuning. | `chordEngine.ts:334-340` vs `audioEngine.ts:35-44` | Confirmed implementation detail; implication is inference | Keep wording precise. Avoid overclaiming arbitrary-tuning acoustics. |

## Unknowns and boundaries

- No evidence establishes an author's origin story, a historical invention claim, or a promise that this method is best for every guitarist. None will be invented.
- The search's ergonomics are heuristics. No biomechanical model, user-hand measurements, or human performance study was found.
- The app uses source-defined interval formulas and deterministic search/ranking, not an AI chord recommendation model.
- Synthesized playback is not a sampled real guitar or a physical string simulation. The tuning-to-MIDI adjustment normalizes pitch-class differences within +/-6 semitones; no broad claim of correct octaves for every imaginable tuning is made.
- General CAGED learning can extend to scales and other chord qualities; this app's exact letter templates are specifically the five major forms. The page will state that implementation boundary.

## Recommendation for this Pages site

The deployed app already teaches its controls by interaction. The Pages site should
add the missing explanation: how pitch classes become movable geometry, then how
geometry becomes a bounded search and a synthesized sound.

Recommended structure:

1. One immersive, genuine app photograph-like capture and one app link, with generous space.
2. “A chord is not a shape”: an original static two-voicing pitch figure, derived from the source's tuning/MIDI arrays.
3. “Why C-A-G-E-D connects”: primary-source musical context and the standard-tuning interval pattern, with a precise recognition boundary.
4. “From harmony to a search problem”: the real enumerate/prune/filter/rank pipeline, limitations included.
5. “A note becomes a frequency”: concise synthesis explanation and source links, without a playback imitation.

Remove the screenshot workbench, setup tabs, GIF player, tutorial controls and
repeated app galleries from the public page. Keep capture provenance files in the
repository. Preserve EN/ZH, approved brand identity, existing metadata/routes and
useful old anchors as static section targets.
