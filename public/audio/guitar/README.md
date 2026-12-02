# Guitar recording credits

Acoustic Guitar Notes Dataset by **Mohammed Alkooheji**:
https://www.kaggle.com/datasets/mohammedalkooheji/guitar-notes-dataset

Dataset version: **3** (2024-04-03).

These recordings and their adapted audio files are licensed under **Creative
Commons Attribution-ShareAlike 4.0 International (CC BY-SA 4.0)**:
https://creativecommons.org/licenses/by-sa/4.0/

Changes made for Frankie Guitar: selected one normally sustained, picked
steel-string recording per pitch (43 notes, D2–G#5); trimmed leading silence,
removed DC offset, normalized peaks, faded the boundaries, and encoded as mono
96 kbps MP3. Playback pitch-shifts the nearest boundary sample for notes outside
this range. No endorsement by the dataset creator is implied.

The first takes labelled A4 and A#4 sound approximately three semitones flat;
takes 13 and 7 respectively were selected after pitch checks.

`manifest.json` identifies every original source file and its SHA-256 checksum.
Regenerate the assets with Python 3 and ffmpeg:

```sh
python3 scripts/prepare-guitar-samples.py /path/to/guitar-notes-dataset.zip
```

The project's MIT code licence does not replace the audio's CC BY-SA licence.
