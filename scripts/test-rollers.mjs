// Run against `npm run dev -- --port 3015` with:
// ego-browser nodejs < scripts/test-rollers.mjs
// This script uses Ego Lite's injected browser API; no browser dependencies needed.
const name = 'Improve Frankie Guitar roller interaction';
const existing = (await listTaskSpaces()).find(space => space.name === name);
const task = await taskSpace(existing?.id ?? name);
const page = (await task.pages())[0] ?? task.page('p1');
await page.goto('http://localhost:3015');

const assert = (condition, message) => { if (!condition) throw new Error(message); };
const state = () => page.evaluate(() => {
    const e = document.querySelectorAll('[role=listbox]')[1];
    const r = e.getBoundingClientRect();
    const active = e.querySelector('[aria-selected=true]');
    const index = [...e.children].indexOf(active);
    return { x: r.x, y: r.y, w: r.width, h: r.height, index,
        scroll: e.scrollLeft, outerScroll: e.parentElement.parentElement.parentElement.scrollTop,
        selectedText: window.getSelection().toString(),
        centerError: Math.abs(active.offsetLeft + active.offsetWidth / 2 - e.scrollLeft - e.clientWidth / 2),
        count: e.children.length };
});
const settledAt = index => page.waitForFunction(index => {
    const e = document.querySelectorAll('[role=listbox]')[1];
    const active = e.querySelector('[aria-selected=true]');
    return [...e.children].indexOf(active) === index &&
        Math.abs(active.offsetLeft + active.offsetWidth / 2 - e.scrollLeft - e.clientWidth / 2) < 2;
}, index, { timeout: 4000 });

let b = await state();
await page.mouse.move(b.x + b.w / 2, b.y + b.h / 2);
await page.mouse.wheel(0, 120);
await settledAt(1);
console.log('PASS: vertical mouse wheel selects the next chord quality');

b = await state();
await page.mouse.move(b.x + b.w / 2, b.y + b.h / 2);
await page.mouse.down();
await page.mouse.move(b.x + b.w / 2 - 100, b.y + b.h / 2);
await page.mouse.up();
await settledAt(2);
assert(!(await state()).selectedText, 'Dragging selected page text');
console.log('PASS: mouse drag selects and centers a chord without selecting text');

b = await state();
await page.mouse.click(b.x + b.w / 2 + 90, b.y + b.h / 2);
await settledAt(3);
console.log('PASS: clicking the next visible option selects it');

await page.press('loc=role:listbox[name="Chord Modulation"]', 'ArrowLeft');
await settledAt(2);
await page.press('loc=role:listbox[name="Chord Modulation"]', 'End');
await settledAt(b.count - 1);
await page.mouse.wheel(0, 120);
assert((await state()).index === b.count - 1, 'Wheel moved past the last option');
await page.press('loc=role:listbox[name="Chord Modulation"]', 'Home');
await settledAt(0);
console.log('PASS: keyboard selection and first/last option boundaries');

// Trackpad-style small deltas must accumulate rather than snap back each event.
b = await state();
await page.mouse.move(b.x + b.w / 2, b.y + b.h / 2);
for (let i = 0; i < 6; i++) await page.mouse.wheel(10, 0);
await settledAt(1);
assert((await state()).outerScroll === b.outerScroll, 'Roller scrolled the surrounding controls');
console.log('PASS: small horizontal deltas accumulate and do not scroll outer controls');

await page.waitForFunction(() => {
    const e = document.querySelectorAll('[role=listbox]')[1];
    const active = e.querySelector('[aria-selected=true]');
    return [active.previousElementSibling, active.nextElementSibling].every(e => Number(getComputedStyle(e).opacity) >= 0.5);
});
const opacity = await page.evaluate(() => {
    const e = document.querySelectorAll('[role=listbox]')[1];
    const active = e.querySelector('[aria-selected=true]');
    return [active.previousElementSibling, active.nextElementSibling].map(e => Number(getComputedStyle(e).opacity));
});
assert(opacity.every(value => value >= 0.5), 'Adjacent options are too faint');
console.log('PASS: both adjacent options remain visible');
console.log({ taskSpaceId: task.spaceId, result: 'All desktop roller checks passed' });
