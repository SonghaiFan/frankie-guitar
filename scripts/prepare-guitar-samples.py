#!/usr/bin/env python3
"""Prepare licensed web samples from Kaggle's guitar-notes-dataset v3 ZIP.

Usage: python3 scripts/prepare-guitar-samples.py /path/to/download.zip
Requires ffmpeg. Uses only Python's standard library.
"""
import array
import hashlib
import io
import json
from pathlib import Path
import re
import subprocess
import sys
import tempfile
import wave
import zipfile

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / 'public/audio/guitar'
PITCHES = {'C': 0, 'D': 2, 'E': 4, 'F': 5, 'G': 7, 'A': 9, 'B': 11}


def prepare(archive):
    OUT.mkdir(parents=True, exist_ok=True)
    manifest = []
    with zipfile.ZipFile(archive) as dataset, tempfile.TemporaryDirectory() as tmp:
        folders = sorted({n.split('/')[1] for n in dataset.namelist()})
        for note in folders:
            letter, sharp, octave = re.fullmatch(r'([A-G])(sharp)?(\d)', note).groups()
            midi = 12 * (int(octave) + 1) + PITCHES[letter] + bool(sharp)
            # Steel strings, picked, normal sustain. Two first takes are ~3 semitones flat.
            take = {'A4': 13, 'Asharp4': 7}.get(note, 1)
            source = f'Guitar Dataset/{note}/{note}-{take}-spn.wav'
            raw = dataset.read(source)
            with wave.open(io.BytesIO(raw)) as wav:
                assert wav.getnchannels() == 1 and wav.getsampwidth() == 2
                rate = wav.getframerate()
                samples = array.array('h', wav.readframes(wav.getnframes()))
            if sys.byteorder != 'little':
                samples.byteswap()
            peak = max(abs(v) for v in samples)
            assert peak > 100, f'Silent sample: {source}'
            # Remove leading silence, keeping 3 ms before the first meaningful attack.
            onset = next(i for i, v in enumerate(samples) if abs(v) >= peak * 0.06)
            start = max(0, onset - int(rate * 0.003))
            samples = samples[start:]
            # Remove DC offset, set a consistent peak, and soften file boundaries.
            mean = sum(samples) / len(samples)
            scale = 0.8 * 32767 / max(abs(v - mean) for v in samples)
            attack, release = int(rate * 0.001), int(rate * 0.08)
            for i, v in enumerate(samples):
                envelope = min(1, i / attack, (len(samples) - 1 - i) / release)
                samples[i] = round((v - mean) * scale * envelope)
            if sys.byteorder != 'little':
                samples.byteswap()
            wav_path = Path(tmp) / 'note.wav'
            with wave.open(str(wav_path), 'wb') as wav:
                wav.setparams((1, 2, rate, 0, 'NONE', 'not compressed'))
                wav.writeframes(samples.tobytes())
            output = OUT / f'{midi}.mp3'
            subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(wav_path),
                            '-codec:a', 'libmp3lame', '-b:a', '96k',
                            '-map_metadata', '-1', str(output)], check=True)
            manifest.append({'midi': midi, 'note': note.replace('sharp', '#'),
                             'file': output.name, 'source': source,
                             'sourceSha256': hashlib.sha256(raw).hexdigest(),
                             'trimmedStartSeconds': round(start / rate, 6)})
    manifest.sort(key=lambda item: item['midi'])
    assert [item['midi'] for item in manifest] == list(range(38, 81))
    (OUT / 'manifest.json').write_text(json.dumps({
        'title': 'Acoustic Guitar Notes Dataset', 'creator': 'Mohammed Alkooheji',
        'source': 'https://www.kaggle.com/datasets/mohammedalkooheji/guitar-notes-dataset',
        'version': 3, 'license': 'CC BY-SA 4.0',
        'licenseUrl': 'https://creativecommons.org/licenses/by-sa/4.0/',
        'changes': 'Selected steel-string picked normal notes; trimmed leading silence, removed DC offset, normalized peaks, faded boundaries, encoded as mono 96 kbps MP3.',
        'samples': manifest}, indent=2) + '\n')
    print(f'{len(manifest)} samples; {sum(p.stat().st_size for p in OUT.glob("*.mp3")):,} bytes')


if __name__ == '__main__':
    prepare(sys.argv[1])
