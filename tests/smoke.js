// Smoke test of tools/step-viewer.html in the installed Chrome (needs internet for the CDN scripts).
// Optional: node smoke.js path/to/real-export.glb  -> also loads and measures that file.
const assert = require('assert');
const fs = require('fs');
const path = require('path');
const { pathToFileURL } = require('url');
const { chromium } = require('playwright-core');

const viewer = pathToFileURL(path.join(__dirname, '..', 'tools', 'step-viewer.html')).href;

// Two dancers whose rigs hang from ONE shared node; A stands at x=-1, B at x=+1.
// A's left arm shakes and so does one finger of B (fingers must not count as jitter).
function makeGlb() {
  const scene = new THREE.Group(), root = new THREE.Group(); root.name = 'RootNode'; scene.add(root);
  const tracks = [], times = Array.from({ length: 61 }, (_, k) => k / 30);
  for (const [id, x] of [['A', -1], ['B', 1]]) {
    const bone = (name, parent, pos) => { const b = new THREE.Bone(); b.name = id + name; b.position.set(...pos); parent.add(b); return b; };
    const hips = bone('_hips', root, [x, 1, 0]);
    const bones = [hips];
    for (const [side, s] of [['L', -1], ['R', 1]]) {
      const foot = bone('_foot' + side, hips, [.1 * s, -.9, 0]);
      const toe = bone('_toe' + side, foot, [0, -.08, .1]);
      bones.push(foot, toe);
    }
    const arm = bone('_arm', hips, [.3, .5, 0]), finger = bone('_handIndex1', arm, [.3, 0, 0]);
    bones.push(arm, finger);
    const g = new THREE.BoxGeometry(.2, .6, .2), n = g.attributes.position.count;
    g.setAttribute('skinIndex', new THREE.Uint16BufferAttribute(new Array(n * 4).fill(0), 4));
    g.setAttribute('skinWeight', new THREE.Float32BufferAttribute(Array.from({ length: n * 4 }, (_, i) => i % 4 ? 0 : 1), 4));
    const mesh = new THREE.SkinnedMesh(g, new THREE.MeshStandardMaterial()); mesh.name = 'mesh' + id;
    root.add(mesh); scene.updateMatrixWorld(true); mesh.bind(new THREE.Skeleton(bones));
    tracks.push(new THREE.VectorKeyframeTrack(hips.name + '.position', times, times.flatMap(() => [x, 1, 0])));
    const shaky = id === 'A' ? arm : finger, p = shaky.position;
    tracks.push(new THREE.VectorKeyframeTrack(shaky.name + '.position', times, times.flatMap((_, k) => [p.x, p.y + (k % 2) * .02, p.z])));
  }
  return new Promise((ok, no) => new THREE.GLTFExporter().parse(scene,
    buf => ok(Array.from(new Uint8Array(buf))), no, { binary: true, animations: [new THREE.AnimationClip('t', 2, tracks)] }));
}

// x of the first key of each root position track in an exported GLB
function hipsX(buf) {
  const n = buf.readUInt32LE(12), json = JSON.parse(buf.slice(20, 20 + n)), bin = buf.slice(28 + n);
  const out = {}, a = json.animations[0];
  for (const c of a.channels) {
    const name = json.nodes[c.target.node].name;
    if (c.target.path !== 'translation' || !name.endsWith('_hips')) continue;
    const acc = json.accessors[a.samplers[c.sampler].output], view = json.bufferViews[acc.bufferView];
    out[name] = bin.readFloatLE((view.byteOffset || 0) + (acc.byteOffset || 0));
  }
  return out;
}

(async () => {
  const browser = await chromium.launch({ channel: 'chrome', args: ['--enable-unsafe-swiftshader'] });
  try {
    const page = await browser.newPage({ acceptDownloads: true });
    const errors = [];
    page.on('pageerror', e => errors.push(e.message));
    await page.goto(viewer);
    await page.waitForSelector('#export:not([hidden])');

    const glb = Buffer.from(await page.evaluate(makeGlb));
    await page.setInputFiles('#file', { name: 'two.glb', mimeType: 'model/gltf-binary', buffer: glb });
    await page.waitForFunction(() => document.querySelectorAll('#figs label').length === 2);
    console.log('ok  two dancers detected');

    const rows = async () => { await page.click('#qc'); return page.$$eval('#qcout tr', t => t.slice(1).map(r => [...r.cells].map(c => c.textContent))); };
    const [a, b] = await rows();
    assert(parseFloat(a[1]) > 3, 'A jitter ' + a[1]);
    assert.strictEqual(parseFloat(b[1]), 0, 'finger noise counted: ' + b[1]);
    assert.strictEqual(parseFloat(a[2]), 0, 'foot slide ' + a[2]);
    console.log('ok  jitter and foot slide (A ' + a[1] + ', B ' + b[1] + ')');

    const exported = async () => {
      const [d] = await Promise.all([page.waitForEvent('download'), page.click('#export')]);
      const zip = fs.readFileSync(await d.path());
      const data = await page.evaluate(async bytes => {
        const z = await JSZip.loadAsync(new Uint8Array(bytes));
        return Array.from(await Object.values(z.files)[0].async('uint8array'));
      }, Array.from(zip));
      return hipsX(Buffer.from(data));
    };
    assert.deepStrictEqual(await exported(), { A_hips: -1, B_hips: 1 });
    console.log('ok  export downloads outside Claude');
    await page.click('#swap');
    assert.deepStrictEqual(await exported(), { A_hips: 1, B_hips: -1 });
    console.log('ok  swap exchanges rigs under a shared node');
    await page.click('#undo');
    assert.deepStrictEqual(await exported(), { A_hips: -1, B_hips: 1 });
    console.log('ok  undo');

    // library, served over http with a stand-in catalogue (the real folder is left alone)
    await page.route('http://viewer.test/**', route => {
      const p = new URL(route.request().url()).pathname;
      if (p === '/library/index.json') return route.fulfill({ json: [{ file: 'two steps.glb', name: 'Two', license: 'CC BY' }] });
      if (p === '/library/two%20steps.glb') return route.fulfill({ body: glb });
      return route.fulfill({ path: path.join(__dirname, '..', 'tools', 'step-viewer.html'), contentType: 'text/html' });
    });
    await page.goto('http://viewer.test/');
    await page.click('#libbtn');
    await page.click('#lib button');
    await page.waitForFunction(() => document.querySelectorAll('#figs label').length === 2);
    assert.strictEqual(await page.textContent('#tag'), 'Two · CC BY');
    console.log('ok  library lists and loads a step');

    // every entry of the real catalogue must load
    await page.unroute('http://viewer.test/**');
    await page.route('http://viewer.test/**', route => {
      const p = decodeURIComponent(new URL(route.request().url()).pathname);
      const file = path.join(__dirname, '..', 'tools', p === '/' ? 'step-viewer.html' : p);
      return fs.existsSync(file) ? route.fulfill({ path: file, ...(p === '/' && { contentType: 'text/html' }) }) : route.fulfill({ status: 404 });
    });
    await page.goto('http://viewer.test/');
    await page.click('#libbtn');
    const count = require('../tools/library/index.json').length;
    if (count) await page.waitForSelector('#lib button');
    assert.strictEqual(await page.locator('#lib button').count(), count);
    for (let i = 0; i < count; i++) {
      await page.locator('#lib button').nth(i).click();
      await page.waitForFunction(() => document.getElementById('tag').textContent && !document.getElementById('msg').textContent);
      console.log('ok  library file loads: ' + await page.textContent('#tag'));
    }

    // ?file=<id>&t=<seconds> opens a library step directly
    if (count) {
      const url = page.url();
      assert(url.includes('?file='), url);
      await page.goto(url);
      await page.waitForFunction(() => document.getElementById('tag').textContent && !document.getElementById('tag').textContent.startsWith('Sample') && !document.getElementById('msg').textContent);
      console.log('ok  direct link ' + new URL(url).search);
      await page.goto(url + '&t=3.5');
      await page.waitForFunction(() => document.getElementById('time').textContent.startsWith('3.50 /'));
      assert.strictEqual(await page.textContent('#play'), 'Play');
      await page.click('#fwd');
      await page.waitForFunction(() => location.search.endsWith('&t=3.53'));
      await page.click('#play');
      await page.waitForFunction(() => !location.search.includes('t=3'));
      console.log('ok  time parameter opens paused and follows the timeline');
      await page.click('#clear');
      assert(!page.url().includes('file='), page.url());
    }
    await page.goto('http://viewer.test/?file=nope');
    await page.waitForFunction(() => document.getElementById('msg').textContent.includes('No step'));
    console.log('ok  unknown id is reported');

    const real = process.argv[2];
    if (real) {
      await page.click('#clear');
      await page.setInputFiles('#file', real);
      await page.waitForFunction(() => document.querySelectorAll('#figs label').length > 0);
      console.log('real file: ' + (await page.$$('#figs label')).length + ' dancer(s) ' + JSON.stringify(await rows()));
    }
    assert.deepStrictEqual(errors, []);
    console.log('PASS');
  } finally {
    await browser.close();
  }
})().catch(e => { console.error('FAIL', e.message); process.exit(1); });
