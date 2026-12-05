# Vinyl wall spindle

A wall-mounted spindle that holds a bare vinyl record by its centre hole. The base screws to the wall, the record slides on, and a cap pushes onto the tip. The record can still spin.

## Files

| File | What it is |
|---|---|
| `index.html` | Parametric editor: change dimensions, preview in 3D, download 3MF files as a zip |
| `models/vinyl_spindle_plate.3mf` | Base and cap together on one plate (default 12" LP size) |
| `models/vinyl_spindle_base.3mf` | Base only |
| `models/vinyl_spindle_cap.3mf` | Cap only |

Open `index.html` in a browser (or through GitHub Pages). It needs no build step; three.js loads from a CDN for the preview, and the 3MF export runs in the page.

## Design

- **Spindle:** 7.0 mm for LPs (hole is 7.24 mm +0.09), so the record turns freely. A preset covers 7" singles with the 38.2 mm large hole.
- **Pads:** a raised pad on the base and on the cap. The record touches only these, not the screw heads.
- **Cap:** pushes onto a 4 mm pin at the spindle tip and stops against the spindle shoulder, so the free play stays fixed. Three crush ribs inside the cap grip the pin.
- **Mounting:** two countersunk screws one above the other (4.2 mm holes for #8 / M4), or set screws to 0 for mounting tape.

## Printing

- Base: wall side down. Cap: small pad down. No supports.
- PLA or PETG, 0.2 mm layers, 4 walls, 30% infill.
- Print the cap first to check the fit. If it's loose, raise "Crush rib height" by about 0.05 mm.

## Regenerating the default models

```sh
npm i three@0.128.0
node tools/gen.js vinyl-wall-spindle/index.html vinyl-wall-spindle/models
```
