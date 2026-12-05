// Regenerate the default 3MF files from the same geometry code the web UI uses.
// Usage (from repo root):
//   npm i three@0.128.0
//   node tools/gen.js vinyl-wall-spindle/index.html vinyl-wall-spindle/models
const fs = require('fs');
const path = require('path');
globalThis.THREE = require('three');              // geometry uses THREE.ShapeUtils for face triangulation

const [htmlPath, outDir] = process.argv.slice(2);
const html = fs.readFileSync(htmlPath, 'utf8');

// The geometry/3MF code lives between these markers in index.html
const code = html.split('/*GEO-START*/')[1].split('/*GEO-END*/')[0];
const api = new Function(code + ';return{norm,buildBase,buildCap,to3mf,DEF}')();

const { P, N } = api.norm(api.DEF);                 // apply defaults + derived dimensions
if (N.length) console.log('Adjusted:', N.join(' '));

const base = api.buildBase(P).m;
const cap = api.buildCap(P).m;
const gap = P.flD / 2 + P.capD / 2 + 8;            // spacing between parts on the print plate

fs.mkdirSync(outDir, { recursive: true });
const out = (name, objs) => fs.writeFileSync(path.join(outDir, name), api.to3mf(objs));
out('vinyl_spindle_plate.3mf', [{ m: base, name: 'base' }, { m: cap, name: 'cap', tx: gap }]);
out('vinyl_spindle_base.3mf', [{ m: base, name: 'base' }]);
out('vinyl_spindle_cap.3mf', [{ m: cap, name: 'cap' }]);
console.log('Wrote 3MF files to', outDir);
