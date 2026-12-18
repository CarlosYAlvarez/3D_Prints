# Monitor riser leg

A leg for a monitor riser or shelf. It is a rectangular frame with a slot along the top that holds a flat panel, such as a plywood board, and small triangular gussets in all four corners of the lower bay for stiffness. Print two or more and slide a board through their slots.

## Files

| File | What it is |
|---|---|
| `index.html` | Parametric editor: change dimensions in mm or inches (fractions like `3/4` or `1 1/2` work), including the top slot, see a live 3D model and a dimensioned front view, check the bed fit, download an STL |
| `models/riser_leg_218x160x30_slot18.stl` | The default leg, ready to print |

Open `index.html` in a browser (or through GitHub Pages). It needs no build step; three.js loads from a CDN.

To regenerate the default STL after changing the defaults in `index.html`:

```
npm i three@0.128.0
node tools/gen-riser-stl.js monitor-riser-leg/index.html monitor-riser-leg/models
```

## Default parameters (mm)

| Parameter | Value |
|---|---|
| Slot width `slot_width` | 200 (inside the frame) |
| Slot height `slot_height` | 18 (panel thickness plus clearance; the editor's panel buttons add 0.4) |
| Overall height `overall_height` | 160 |
| Leg thickness `depth` | 30 |
| Wall `wall` | 9 (outer frame and the divider under the slot) |
| Outer corner radius `radius` | 4 |
| Corner gussets `truss` | all (all four corners of the lower bay); or top (the two under the slot), or none |
| Gusset size `gusset` | 25 (length of each triangle's legs, 45°) |

The overall width is `slot_width + 2 × wall` (218 by default).

## Printing

- The STL lies flat, so the profile prints in the XY plane and the slot is open on both faces.
- Solid volume is about 286 cm³, roughly 355 g of PLA per leg at 100% infill; normal walls and 15–20% infill use far less.
- Measure your panel first. Real plywood is often thinner than its nominal size.
