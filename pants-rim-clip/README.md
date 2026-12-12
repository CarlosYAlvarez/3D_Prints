# Pants rim clip

A money-clip-style clip that grips the top rim of a pair of pants, with a loop on the outside for a carabiner. The front arm angles in toward the back arm, so the gap narrows and pinches the waistband; a flared tip lets it slide on.

## Files

| File | What it is |
|---|---|
| `index.html` | Parametric editor: change dimensions, see a live side profile and 3D preview, download an STL |
| `models/pants_rim_clip.3mf` | The default clip, ready to print |

Open `index.html` in a browser (or through GitHub Pages). It needs no build step; three.js and earcut load from a CDN.

## Default parameters (mm)

| Parameter | Value |
|---|---|
| Wall thickness `T` | 3 |
| Clip width `W` | 20 |
| Gap at the bend `GAP_TOP` | 5 |
| Gap at the pinch `GAP_TIP` | 1.1 |
| Back arm `L_BACK` | 35 |
| Front arm `L_FRONT` | 20 |
| Tip flare `FLARE` | 4 |
| Lock arm ratio `L_RATIO_LOCK` | off (when on, changing one arm scales the other) |
| Grip teeth `TEETH` | on: 5 teeth, 0.6 high, 2 pitch, centred on the pinch, tips pointing up |
| Loop width `LOOP_W` | 5, centred on the clip width |
| Hole diameter `LOOP_ID` | 10 |
| Ring wall `LOOP_WALL` | 2.6 |
| Loop position `LOOP_POS` | 0.15 (fraction of the front arm from the bend) |

## Printing

- The model is already oriented on its edge, so layer lines follow the bend. Don't lay it flat; it would snap at the U.
- PETG holds its spring better than PLA.
- 4+ walls or 100% infill. Add a brim.
- Enable supports (tree, auto) for the loop, which overhangs at mid-height.
- In the slice preview, check there is a visible gap between the teeth and the front arm at the pinch.
- The model is two overlapping solids (clip body and loop); the slicer merges them.
