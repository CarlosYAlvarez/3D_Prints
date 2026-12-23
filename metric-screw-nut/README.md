# Metric screw and nut

A hex screw with an ISO metric thread and a nut that always matches it. The two parts export and print separately.

## Files

| File | What it is |
|---|---|
| `index.html` | Parametric editor: change dimensions, see a 3D preview with a cutaway, download each part as an STL or 3MF |
| `models/screw_M10x1.5x40.3mf` | The default screw |
| `models/nut_M10x1.5_h8.4.3mf` | The default nut, with 0.4 mm thread clearance |

Open `index.html` in a browser (or through GitHub Pages). It needs no build step; three.js loads from a CDN.

## Default parameters (mm)

| Parameter | Value |
|---|---|
| Size | M10 (M2 to M48) |
| Pitch | 1.5 coarse (fine and custom pitches available) |
| Length under the head | 40 |
| Head diameter, across flats | 16 (standard) |
| Head height | 6.4 (standard) |
| Nut height | 8.4 (standard) |
| Thread clearance | 0.4, added to the nut's thread diameter; the screw stays nominal |

## Printing

- Print the screw standing on its head and the nut flat, both as exported. Add a brim to long, thin screws.
- Start at 0.4 mm clearance with a 0.4 mm nozzle. Go up 0.1 mm if the pair binds, down 0.1 mm if it wobbles, and reprint only the nut.
- Pitches under 1 mm are very fine for filament printing.
- Layer lines run across the screw's shaft, so it is weakest when pulled or bent.
