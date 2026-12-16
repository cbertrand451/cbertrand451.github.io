import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import vm from 'node:vm';

const source = await readFile(new URL('../assets/pixel-transition.js', import.meta.url), 'utf8');

function harness({ reduced = false } = {}) {
  const events = {}, documentEvents = {}, viewportEvents = {}, frames = [];
  const rectangles = [], children = [];
  // The browser toolbar reduces innerHeight, but fixed large-viewport content
  // extends farther. Fractional bounds also exercise the last pixel row/column.
  const bounds = { width: 390.5, height: 844.5 };
  const context = {
    clearRect() { rectangles.length = 0; },
    fillRect(x, y, width, height) { rectangles.push({ x, y, width, height }); }
  };
  const documentElement = {
    dataset: {}, classList: { add() {} },
    append(canvas) { children.push(canvas); }
  };
  const document = {
    currentScript: { src: 'https://portfolio.test/assets/pixel-transition.js' },
    documentElement, fonts: { ready: Promise.resolve() },
    createElement() {
      return {
        style: {}, setAttribute() {}, getContext: () => context,
        getBoundingClientRect() {
          assert.ok(children.includes(this), 'measure after attaching the overlay');
          return bounds;
        },
        remove() { children.splice(children.indexOf(this), 1); }
      };
    },
    addEventListener(name, callback) { documentEvents[name] = callback; },
    querySelector() { return null; }
  };
  let destination;
  const sandbox = {
    document, URL, Event,
    location: { pathname: '/education/', hash: '', assign(url) { destination = url; } },
    history: { state: null }, innerWidth: 390, innerHeight: 664,
    matchMedia: () => ({ matches: reduced }),
    performance: { now: () => 0 },
    requestAnimationFrame(callback) { frames.push(callback); return frames.length; },
    cancelAnimationFrame() {}, setTimeout() { return 1; }, clearTimeout() {},
    addEventListener(name, callback) { events[name] = callback; },
    dispatchEvent() {},
    visualViewport: { addEventListener(name, callback) { viewportEvents[name] = callback; } }
  };
  sandbox.window = sandbox;
  vm.runInNewContext(source, sandbox);
  const covered = (x, y) => rectangles.some(rect =>
    x >= rect.x && x < rect.x + rect.width && y >= rect.y && y < rect.y + rect.height);
  return { sandbox, children, bounds, events, viewportEvents, documentEvents,
    covered, frames, destination: () => destination };
}

const mobile = harness();
const overlay = mobile.children[0];
assert.equal(overlay.width, 391);
assert.equal(overlay.height, 845);
assert.ok(mobile.covered(390, 844), 'arrival covers the expanded mobile viewport before content loads');
await mobile.documentEvents.DOMContentLoaded();
mobile.frames.shift()(0); // Start the reveal after readiness.
mobile.frames.shift()(200);
assert.ok(mobile.covered(390, 844), 'bottom stays hidden while the reveal wave is near the top');
mobile.bounds.height = 920.5;
mobile.viewportEvents.resize();
assert.equal(overlay.height, 921);
assert.ok(mobile.covered(390, 920), 'viewport growth redraws the unrevealed bottom immediately');
mobile.frames.shift()(850);
assert.equal(mobile.children.length, 0, 'completed reveal removes the overlay');
assert.equal(mobile.sandbox.document.documentElement.dataset.pixelReady, 'true');

mobile.sandbox.educationPixelTransition('/projects/');
mobile.frames.shift()(850);
assert.equal(mobile.destination(), '/projects/');
assert.ok(mobile.covered(390, 920), 'outgoing transition fully covers the screen before navigating');

const reduced = harness({ reduced: true });
assert.equal(reduced.children.length, 0);
reduced.sandbox.educationPixelTransition('/projects/');
assert.equal(reduced.destination(), '/projects/');
console.log('Pixel transition checks passed: expanded mobile viewport, resize during reveal, navigation, reduced motion.');
