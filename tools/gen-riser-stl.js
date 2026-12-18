// Regenerate the default monitor-riser-leg STL from the same profile code the web UI uses.
// Usage (from repo root):
//   npm i three@0.128.0
//   node tools/gen-riser-stl.js monitor-riser-leg/index.html monitor-riser-leg/models
const fs = require('fs');
const path = require('path');
const THREE = require('three');

const [htmlPath, outDir] = process.argv.slice(2);
const html = fs.readFileSync(htmlPath, 'utf8');

// Default parameters: pull the DEF table out of index.html so the two never drift
const defSrc = html.match(/const DEF=(\[[\s\S]*?\]);/)[1];
const DEF = new Function('return ' + defSrc)();
const P = Object.fromEntries(DEF.map(d => [d[0], d[3]]));
P.truss = html.match(/DEFAULTS\.truss='(\w+)'/)[1];   // gusset style default from the page

// Profile code (clip / side / rect / area / profile) lives between these markers
const geo = html.split('/*GEO-START*/')[1].split('/*GEO-END*/')[0];
const { profile } = new Function('P', geo + ';return{profile}')(P);
const prof = profile();
if (prof.warn.length) console.log('Warnings:', prof.warn.join(' '));

// Outer rounded rectangle with the slot + truss bays as holes (same as shapeFrom() in the page)
const { W, H, holes } = prof, r = Math.min(P.radius, W / 2 - 1, H / 2 - 1), sh = new THREE.Shape();
sh.moveTo(r, 0); sh.lineTo(W - r, 0); sh.quadraticCurveTo(W, 0, W, r); sh.lineTo(W, H - r); sh.quadraticCurveTo(W, H, W - r, H);
sh.lineTo(r, H); sh.quadraticCurveTo(0, H, 0, H - r); sh.lineTo(0, r); sh.quadraticCurveTo(0, 0, r, 0);
holes.forEach(p => { const h = new THREE.Path(); h.moveTo(p[0].x, p[0].y); p.slice(1).forEach(q => h.lineTo(q.x, q.y)); h.closePath(); sh.holes.push(h); });

// Extrude along Z, so the leg lies flat on the bed as exported
const g = new THREE.ExtrudeGeometry(sh, { depth: P.depth, bevelEnabled: false, curveSegments: 8 });
const pos = (g.index ? g.toNonIndexed() : g).attributes.position.array, n = pos.length / 9;

// Binary STL: 80-byte header, uint32 count, then 50 bytes per triangle
const buf = Buffer.alloc(84 + 50 * n);
buf.write('monitor riser leg (defaults)'.padEnd(80), 0, 'ascii');
buf.writeUInt32LE(n, 80);
const a = new THREE.Vector3(), b = new THREE.Vector3(), c = new THREE.Vector3(), e1 = new THREE.Vector3(), e2 = new THREE.Vector3(), nm = new THREE.Vector3();
let o = 84;
for (let i = 0; i < n; i++) {
  a.fromArray(pos, i * 9); b.fromArray(pos, i * 9 + 3); c.fromArray(pos, i * 9 + 6);
  nm.crossVectors(e1.subVectors(b, a), e2.subVectors(c, a)).normalize();
  for (const v of [nm, a, b, c]) { buf.writeFloatLE(v.x, o); buf.writeFloatLE(v.y, o + 4); buf.writeFloatLE(v.z, o + 8); o += 12; }
  buf.writeUInt16LE(0, o); o += 2;
}

fs.mkdirSync(outDir, { recursive: true });
const file = path.join(outDir, `riser_leg_${W}x${H}x${P.depth}_slot${P.slot_height}.stl`);
fs.writeFileSync(file, buf);
console.log(`Wrote ${file} (${n} triangles, ${W} x ${H} x ${P.depth} mm)`);
