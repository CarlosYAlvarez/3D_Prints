# Chinese lattice window photo frame

A wall-hung red and black window that holds a landscape 12 × 8 in canvas print, measured at about 309 × 205 mm, 19.6 mm thick along the edges and 21.8 mm at the folded corners. Two shutters with a traditional geometric lattice open to show the picture, under a tiled roof that lifts off.

Print the [quick fit test](../chinese-window-fit-test/) before the full window.

## Files

| File | What it is |
|---|---|
| `index.html` | Interactive 3D viewer: choose the color of each part (brown, red, black, gold or dark green), open the shutters, take the window apart, see the filament per color, download the print files, read the assembly steps. It does not change dimensions. |
| `models/window_plate1_frame_left.3mf` | Frame, left half |
| `models/window_plate2_frame_right.3mf` | Frame, right half |
| `models/window_plate3_shutter.3mf`, `models/window_plate4_shutter.3mf` | The two shutters (mirror images) |
| `models/window_plate5_roof_and_small_parts.3mf` | Roof halves, pulls, roof keys and canvas wedges |
| `source/` | The CAD source (Partdown text files), for changing the design |

Open `index.html` in a browser (or through GitHub Pages). It needs no build step; three.js loads from a CDN.

## Main sizes (mm)

| Size | Value |
|---|---|
| Canvas pocket | 310 × 206 × 23.5 deep |
| Visible opening | 300 × 196 |
| Clear wall needed each side for open shutters | about 160 |
| Loaded weight | about 1.4 kg |

## Printing

- Bambu Lab P1S with an AMS, red and black PLA, 0.4 mm nozzle, 0.2 mm layers. No supports; add a brim to the roof halves only.
- The frame halves are 253 mm long on a 256 mm bed. Turn each one exactly 90° flat on the bed, so it clears the line the printer draws along the front edge. No brim; drag the AMS prime tower to open bed in front of or behind it.
- Print one canvas wedge first and try it in a slot with the canvas in. Its step (5.8 mm) is sized for the canvas above; if yours is thicker or thinner, change `step` in `source/wedge.part.txt`.
- About 566 g of red and 239 g of black, plus waste from color changes.
- The print files are set up as red and black. For other colors, assign your filaments to the parts in the slicer; the viewer shows how much of each you need.
- Glue the roof halves with both backs pressed flat on a table, so the front edges line up.
- Measure your canvas first, folded corners included. The pocket suits one up to about 309 × 205 × 22.5 mm.

## Hanging

- Two #8 × 1¼ in pan head screws in matching wall anchors. Check for cables and pipes before drilling.
- Keep it away from heat and strong sun: PLA softens at about 55 °C.
- The canvas pocket and wedges were tried with a real print and canvas. The stop in the roof joint was added after that print and is checked only in CAD. The glue, anchors and hinge pins are untested, and a hard shove on an open shutter could break a hinge. Have someone qualified check the design before you hang it.
