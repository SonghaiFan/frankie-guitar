import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import { transformSync } from 'esbuild';

const code = transformSync(readFileSync(new URL('../utils/audioEngine.ts', import.meta.url), 'utf8'), {
  loader: 'ts', format: 'cjs', define: { 'import.meta.env.BASE_URL': '"/"' }
}).code;

function setup() {
  const starts = [], urls = [], module = { exports: {} };
  let fail = false, resumeCount = 0;
  const param = () => ({ setValueAtTime() {}, linearRampToValueAtTime() {}, cancelScheduledValues() {}, setTargetAtTime() {} });
  class Context {
    state = 'suspended'; currentTime = 10; destination = {};
    resume() { resumeCount++; this.state = 'running'; return Promise.resolve(); }
    decodeAudioData(data) { return Promise.resolve({ duration: 2, midi: data }); }
    createGain() { return { gain: param(), connect() {}, disconnect() {} }; }
    createBufferSource() {
      return { playbackRate: { setValueAtTime(v) { this.value = v; } }, connect() {}, disconnect() {}, stop() {},
        start(when) { starts.push({ midi: this.buffer.midi, rate: this.playbackRate.value, when }); } };
    }
  }
  vm.runInNewContext(code, { module, exports: module.exports, window: { AudioContext: Context }, fetch: async url => {
    urls.push(url);
    const ok = !fail; fail = false;
    return { ok, status: ok ? 200 : 503, arrayBuffer: async () => Number(url.match(/(\d+)\.mp3$/)[1]) };
  }});
  return { engine: module.exports, starts, urls, failNext: () => { fail = true; }, resumes: () => resumeCount };
}

const tuning = [4, 9, 2, 7, 11, 4];
{
  const t = setup();
  await t.engine.playChord([-1, 3, 2, 0, 1, 0], tuning);
  assert.deepEqual(t.starts.map(n => n.midi), [48, 52, 55, 60, 64]);
  assert.deepEqual(t.starts.map(n => Number((n.when - 10).toFixed(2))), [0.04, 0.08, 0.12, 0.16, 0.2]);
  assert.equal(t.resumes(), 1);
  await t.engine.playNote(0, 0, [2, 9, 2, 7, 11, 4]);
  assert.equal(t.starts.at(-1).midi, 38); // Drop D
  await t.engine.playNote(5, 2, tuning, 3);
  assert.equal(t.starts.at(-1).midi, 69); // A4, high E + capo 3 + fret 2
  await t.engine.playNote(5, 22, tuning);
  assert.equal(t.starts.at(-1).midi, 80);
  assert.equal(t.starts.at(-1).rate, 2 ** (6 / 12));
  const count = t.starts.length;
  await t.engine.playNote(0, -1, tuning);
  assert.equal(t.starts.length, count);
}
{
  const t = setup();
  await Promise.all([t.engine.preloadAudio(), t.engine.preloadAudio()]);
  assert.equal(t.urls.length, 43); // StrictMode/preload deduplication
  await t.engine.playChord([0, 0, 0, 0, 0, 0], tuning);
  assert.equal(t.urls.length, 43);
}
{
  const t = setup(); t.failNext();
  await assert.rejects(t.engine.playNote(0, 0, tuning), /HTTP 503/);
  await t.engine.playNote(0, 0, tuning);
  assert.equal(t.starts.length, 1); // Failed loads are retryable
}
{
  const t = setup();
  await Promise.all([t.engine.playChord([0, 0, 0, 0, 0, 0], tuning), t.engine.playChord([-1, 3, 2, 0, 1, 0], tuning)]);
  assert.deepEqual(t.starts.map(n => n.midi), [48, 52, 55, 60, 64]); // Latest pending chord wins
}
console.log('Audio checks passed: C strum, mute, Drop D, capo, upper range, cache, retry, pending-chord cancellation.');
