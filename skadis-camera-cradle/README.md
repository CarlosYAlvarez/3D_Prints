# SKÅDIS camera cradle

A one-piece cradle that holds a small camera upright on an IKEA SKÅDIS pegboard, with the lens facing out between two front posts. The camera drops in from above, with no screw.

It is sized for a Canon PowerShot G7 X Mark III with a UURig base plate and a Neewer lens ring fitted.

## Files

| File | What it is |
|---|---|
| `index.html` | Interactive 3D viewer: lift the camera out, hide the camera or pegboard, download the print files, read the steps. It does not change dimensions. |
| `models/skadis_mount_fit_test.3mf` | Print first: the three hooks and the clips, to try on your board. About 20 g |
| `models/skadis_camera_loop_test.3mf` | The opening the camera drops into, to check its fit. About 12 g |
| `models/skadis_camera_cradle.3mf` | The cradle. About 117 g plus supports |
| `source/` | The CAD source (Partdown text files), for changing the design |
| `source/fit-test/` | The CAD source of the two test pieces |

Open `index.html` in a browser (or through GitHub Pages). It needs no build step; three.js loads from a CDN.

## Main sizes (mm)

| Size | Value |
|---|---|
| Camera with base plate and lens ring, measured | 110.96 wide × 68.33 high (plus dials) × 45.91 deep |
| Room inside the cradle | 114 wide, so about 3 of play side to side and up to 4 front to back |
| Front posts | 56 high |
| Board gap in the hooks | 5.1 |
| Pegboard slots | 5 × 15, 40 apart in a row, rows 20 apart and offset by 20 |
| Cradle | 120 wide × 88 high × 67 deep, hooks included |

The base plate's depth was estimated from photos, not measured with calipers.

## Printing

- Bambu Lab P1S, 0.4 mm nozzle, PLA, 0.2 mm layers, 5 walls, 30% infill.
- Keep the cradle and the mount test standing on end, as they load. The layers then run along the hooks. Printed flat, the hooks and clips could snap off.
- Both need supports (tree) and an outer brim of about 5 mm. The brim is not saved in the files, so set it in the slicer.
- Peel the supports off gently around the clips, which are 1.6 mm thick, and clean the hooks.

## Hanging and using it

- To hang it, tilt the bottom out about 30°, feed the three hooks up into their slots, then swing the bottom in until the clips click.
- To take it down, take the camera out, then pull the bottom edge toward you near the clips.
- Lower the camera straight down, and check that it sits flat before you let go.
- Never lift or pull the cradle by a post.
- Keep it away from heat and strong sun: PLA softens at about 55 °C.

## What has been tested

- **Printed and tried:** the mount fit test fits a real board and feels sturdy. An earlier loop with the same opening fit the camera a little loosely, as intended.
- **Simulated only:** strength. The target was 3 times the load. Most cases passed, but 50 N on one post alone reached only 1.8 times.
- **Not tested:** the full cradle under load, real knocks, and the pegboard's own wall mounting.

Before it holds a camera, hang about 1.5 kg in it for a few days and give it gentle bumps, and have someone qualified check the setup. Tie the camera strap through an end hole as a backup, since nothing stops the camera lifting out.

## Credit

The shape of the snap hooks follows "Skadis Easy Hooks" by Kong 3D on MakerWorld. That model's own files are not included here, because its license is the Standard Digital File License.
