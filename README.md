# boardscan
boardscan can analyse a photo of a circuit and itemise its components. It provides details about each component and where to buy it. It also describes how different parts of the circuit work.

## Snap to parts

After every scan, BoardScan looks for the real parts in the photo itself (on the phone, no AI): it
finds the board by its colour, ignores silver solder and white print, and picks out each solid part
body. Every AI box is then pulled onto the matching body nearby. Neighbouring parts vote on how far
the AI was out in each area, so a whole row drawn too low is put right together. Parts you've moved
by hand with **✥ Fix positions** are never changed. **🧲 Snap to parts** runs it again on any scan,
and **↶ Undo move** (in Fix positions) puts a snap back. It works on green, blue or red boards; on
black or white boards it leaves the AI's positions as they are.

## Solder side and schematic symbols

- **Symbols** draws every part as a schematic symbol (resistor, capacitor, diode, transistor, coil, crystal, fuse, or an outline for ICs and other parts) with its reference and value beside it.
- **Add solder-side photo** lets you photograph the underside of the board. You line the two photos up by tapping 4 or more matching spots on each side (board corners, mounting holes, legs of big parts). After that:
  - **⇆ Solder side** shows every part's marker or symbol on its pads underneath.
  - **See-through** lays the component side over the solder side, as if looking through the board.
  - Tapping a part shows a close-up of both its top and its pads.
  - **＋ Add part** works on the solder side too: tap a pad to identify the part above it.
- The alignment is worked out on the phone (no AI call, no cost) and is saved with the scan.
- The demo board includes a ready-made solder side, so this can be tried without a proxy.
