# Frankie Guitar / Project guide

[← README](../README.md)

Complete setup, behavior and technical notes. Unless stated otherwise, run commands from the repository root.

A beautiful, wood-themed guitar chord finder application built with React, TypeScript, and Vite.

## Features

- **Chord Discovery**: Explore a vast library of chords by selecting root notes, qualities (Major, Minor, 7th, etc.), and bass notes (slash chords).
- **Interactive Fretboard**: Visual representation of chord voicings on a realistic-looking guitar neck.
- **Customizable Settings**:
  - **Tunings**: Support for Standard, Drop D, Double Drop D, DADGAD, Open D, Open G, and Open E.
  - **Capo**: Adjustable capo position (0-12 frets).
  - **Left-Handed Mode**: Mirror the fretboard for left-handed players.
- **Chord Variations**: Browse through multiple voicings for any given chord to find the one that fits your playing style.
- **Scale Visualization**: Toggle "Show Scale" to see all available notes for the selected chord across the entire fretboard.
- **Responsive Design**: Optimized for both desktop and mobile devices.

## Getting started

### Prerequisites

- Node.js (v18 or higher recommended)
- npm or yarn

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/SonghaiFan/frankie-guitar.git
   cd frankie-guitar
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open your browser and navigate to `http://localhost:5173` (or the port shown in your terminal).

## Project notes

### Tech Stack

- **Framework**: [React 19](https://react.dev/)
- **Build Tool**: [Vite](https://vitejs.dev/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: Tailwind CSS

### Project Structure

- `App.tsx`: Main application component.
- `components/`: UI components (Fretboard, Controls, WoodGrain).
- `utils/chordEngine.ts`: Logic for generating chord shapes and calculating intervals.
- `constants.ts`: Definitions for chord types, tunings, and theme colors.
- `types.ts`: TypeScript interfaces and type definitions.

## Development

```sh
npm run build
```

Banner sources and update instructions: [README artwork](readme/README.md).

## License

Application code is licensed under the MIT License. Guitar recordings are from
[Mohammed Alkooheji’s Acoustic Guitar Notes Dataset](https://www.kaggle.com/datasets/mohammedalkooheji/guitar-notes-dataset),
licensed under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/).
See [recording credits and processing details](../public/audio/guitar/README.md).

Playback uses 43 recorded steel-string pitches (D2–G#5), decoded and cached with
Web Audio. Capo and alternate tunings use the corresponding MIDI pitch; notes
outside the recorded range pitch-shift the nearest recording. Chords retain the
40 ms low-to-high strum. The first load downloads about 1 MB of samples; playback
errors show a retry message above the fretboard.
