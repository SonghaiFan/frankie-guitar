/** Recorded acoustic guitar notes. See public/audio/guitar/README.md for credits. */
let audioCtx: AudioContext | null = null;
const buffers = new Map<number, Promise<AudioBuffer>>();
const voices = new Map<number, { source: AudioBufferSourceNode; gain: GainNode }>();
const requests = Array(6).fill(0) as number[];

const BASE_MIDI_NOTES = [40, 45, 50, 55, 59, 64];
const STANDARD_OFFSETS = [4, 9, 2, 7, 11, 4];
const MIN_SAMPLE = 38; // D2
const MAX_SAMPLE = 80; // G#5

const getAudioContext = () => {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
  }
  return audioCtx;
};

const sampleMidi = (midi: number) => Math.max(MIN_SAMPLE, Math.min(MAX_SAMPLE, midi));

const loadSample = (ctx: AudioContext, midi: number): Promise<AudioBuffer> => {
  const note = sampleMidi(midi);
  let pending = buffers.get(note);
  if (!pending) {
    pending = fetch(`${import.meta.env.BASE_URL}audio/guitar/${note}.mp3`)
      .then(response => {
        if (!response.ok) throw new Error(`Guitar sample ${note}: HTTP ${response.status}`);
        return response.arrayBuffer();
      })
      .then(data => ctx.decodeAudioData(data))
      .catch(error => {
        buffers.delete(note); // A later tap can retry a failed request.
        throw error;
      });
    buffers.set(note, pending);
  }
  return pending;
};

/** Decode once in advance so a first tap does not wait for the network. */
export const preloadAudio = () => {
  const ctx = getAudioContext();
  return Promise.all(Array.from({ length: MAX_SAMPLE - MIN_SAMPLE + 1 }, (_, i) =>
    loadSample(ctx, MIN_SAMPLE + i)
  ));
};

const getMidiNote = (stringIdx: number, fret: number, tuning: number[], capo: number) => {
  let diff = tuning[stringIdx] - STANDARD_OFFSETS[stringIdx];
  while (diff > 6) diff -= 12;
  while (diff < -6) diff += 12;
  return BASE_MIDI_NOTES[stringIdx] + diff + capo + fret;
};

const startNote = (ctx: AudioContext, buffer: AudioBuffer, stringIdx: number, midi: number, when: number) => {
  // A new pluck damps the previous note on this string, while other strings ring.
  const previous = voices.get(stringIdx);
  if (previous) {
    previous.gain.gain.cancelScheduledValues(when);
    previous.gain.gain.setTargetAtTime(0, when, 0.008);
    previous.source.stop(when + 0.04);
  }
  const source = ctx.createBufferSource();
  const gain = ctx.createGain();
  source.buffer = buffer;
  // All recorded pitches play directly. Extend the upper fretboard with the nearest sample.
  const rate = 2 ** ((midi - sampleMidi(midi)) / 12);
  source.playbackRate.setValueAtTime(rate, when);
  const duration = buffer.duration / rate;
  gain.gain.setValueAtTime(0, when);
  gain.gain.linearRampToValueAtTime(0.18, when + 0.002);
  gain.gain.setValueAtTime(0.18, when + Math.max(0.002, duration - 0.05));
  gain.gain.linearRampToValueAtTime(0, when + duration);
  source.connect(gain);
  gain.connect(ctx.destination);
  voices.set(stringIdx, { source, gain });
  source.onended = () => {
    source.disconnect();
    gain.disconnect();
    if (voices.get(stringIdx)?.source === source) voices.delete(stringIdx);
  };
  source.start(when);
};

export const playNote = async (stringIdx: number, fret: number, tuningOffsets: number[], capo = 0) => {
  if (fret < 0) return;
  const ctx = getAudioContext();
  // Resume during the user gesture (before awaiting network/decode).
  const resumed = ctx.state === 'suspended' ? ctx.resume() : Promise.resolve();
  const ticket = ++requests[stringIdx];
  const midi = getMidiNote(stringIdx, fret, tuningOffsets, capo);
  const [buffer] = await Promise.all([loadSample(ctx, midi), resumed]);
  if (requests[stringIdx] === ticket) startNote(ctx, buffer, stringIdx, midi, ctx.currentTime);
};

export const playChord = async (frets: number[], tuningOffsets: number[], capo = 0) => {
  const ctx = getAudioContext();
  const resumed = ctx.state === 'suspended' ? ctx.resume() : Promise.resolve();
  // Reserve all strings, including muted strings, to cancel older pending plucks.
  const tickets = requests.map((_, i) => ++requests[i]);
  const notes = frets.flatMap((fret, stringIdx) => fret < 0 ? [] : [{
    stringIdx, midi: getMidiNote(stringIdx, fret, tuningOffsets, capo)
  }]);
  const [loaded] = await Promise.all([
    Promise.all(notes.map(note => loadSample(ctx, note.midi))), resumed
  ]);
  const now = ctx.currentTime;
  notes.forEach((note, i) => {
    if (requests[note.stringIdx] === tickets[note.stringIdx]) {
      startNote(ctx, loaded[i], note.stringIdx, note.midi, now + note.stringIdx * 0.04);
    }
  });
};
