# Build the full-size dry mockup first

This inexpensive model checks the counter footprint, loading reach and loaf envelope. It has no cutter, motor or food-contact use. Use cardboard or foam loaves. Never add a power head to this plywood fixture.

[15-solid mockup STEP](DryFit.step) · [Sheet cut coordinates](cuts.csv) · [Shopping links](materials.csv) · [Selectable cost planner](cost.html)

## Shopping options

|Purchase|Extended USD|
|---|---:|
|2 × [half-inch 2 × 4 ft birch plywood](https://www.homedepot.com/p/203504316)|79.84|
|1 × [layout tape](https://www.homedepot.com/p/100550611)|7.88|
|Optional [OPTIX acrylic 24 × 48 in](https://www.homedepot.com/p/202038048) for two windows|50.98|
|Optional [1 kg black PLA, 1.75 mm](https://www.printedsolid.com/products/jessie-pla-1-75mm-x-1kg-black?variant=39502749433941)|24.99|
|Optional [M-D aluminum 24 × 36 in](https://www.homedepot.com/p/202091743) for exterior samples|29.98|

The base costs **$87.72** with existing filament, tools and a printer. With windows it costs **$138.70**. Add a new spool for **$163.69**. Including the cosmetic metal sample brings the total to **$193.67**. US listing prices checked December 29, 2026. Local pricing, cutting, consumables, shipping and taxes may differ.

## Print first

The test profile assumes a 0.4 mm nozzle, 0.20 mm layers, three perimeters, 15–20% infill, flat orientation as supplied and no supports. Use the actual printer and filament manufacturer's profile. PLA is adequate for room-temperature fit checks. PETG is an alternative for clips that see repeated flexing. No print is a safety part.

|File|Qty|Use|
|---|---:|---|
|[Slot coupon](prints/slot-coupon.stl)|1|Check the panel thickness first|
|[Foot set](prints/foot-set.stl)|1 plate|Eight supports on a 213 × 110 × 36 mm plate|
|[Single foot](prints/panel-foot.stl)|8 instead of the set|For a smaller bed or replacements|
|[Pull](prints/pull-mockup.stl)|1 optional|Exterior handle study, 148 × 30 × 29 mm|
|[Badge](prints/badge-blank.stl)|1 optional|Exterior blank, 155 × 42 × 4 mm|

A [Bambu Lab H2D](https://cdn1.bambulab.com/documentation/h2d/en/H2D_Laser_Full_Combo_20250305.pdf#page=34) has sufficient nominal build volume even in dual-nozzle mode (300 × 320 × 325 mm). Printer identity is unconfirmed. Slice locally and inspect the preview. Do not use machine-specific G-code from an unknown profile. At 1.24 g/cm³, the coupon, eight feet, badge and pull together represent about 329 g at solid density before waste.

The slot is 13.3 mm wide for assumed 12.7 mm stock. Measure your panel with calipers. If it wobbles or binds, set T to the measured thickness in mock.py and regenerate mock.py then validate.py. Trial the coupon before printing the full plate. Do not scale the entire design to fix a slot.

## Fit check

1. Use two dry panels with at least 1,200 × 600 mm of usable area. Cut one 1,140 × 520 floor and four 220 × 520 upright panels per cuts.csv. The two 110 × 182 paddle blanks are loose templates. The layout provides 4 mm gaps. Confirm tool kerf, square edges and sheet size first.
2. Mark the board centerline 570 mm from the left. Mark upright centers at 27, 495, 645 and 1,113 mm from the left. Place two feet per upright, centered 60 and 460 mm from the front. Test on a flat bench. Secure against tipping before handling. Tape is for layout only.
3. Test the two optional 492 × 518 clear panels over the left and right bays, centered 261 and 879 mm from the left. These are loose window templates. Remove them before moving the model. The fixture omits the raised undercarriage, working hinges and head. Allow 132 mm deck height and additional opening space when checking the real counter.
4. Lift out the two central uprights and their feet for the pass-through test. Mark the central cutting plane with tape. Slide foam blocks and loose templates by hand. Try a 330 mm diameter round, a 480 mm long loaf and the tallest actual profile. Log contact points and whether loading and unloading require an awkward tilt. This checks reach only.
5. Record actual minimum and maximum dimensions across 20 cooled loaves before committing the cut metal. The upper envelope is a design hypothesis.

## Materials for a powered machine

|Area|Design choice|Reason|
|---|---|---|
|Counter and cabinet mockup|Bare plywood, or coated for appearance on a dry display|Cheap and easy to revise. Sealing does not qualify plywood as a hygienic machine structure.|
|Exterior appearance|Thin aluminum sample over a nonworking panel|Lets you judge finish and fingerprints. Hem or deburr exposed edges.|
|Production decks and drawer|Quote removable formed 304 stainless, starting at 1.5 mm for supported decks and 1 mm for pan|Smooth, inspectable and removable. Verify support deflection, cleanability and finish before specifying final gauges.|
|Structural frame|Engineered folded and reinforced metal with a rigid cutter load path|Thin cosmetic stock and plywood cannot be assumed to contain a failed blade or carry cyclic loads.|
|Moving faces|Documented food-contact elastomer on removable stainless carriers|Choose against actual cleaning chemicals. Avoid gaps that trap crumbs.|
|Transparent enclosure|Framed, impact-tested polycarbonate assembly|The acrylic price is for the dry window only. CAD thickness is provisional. Verify retention, containment and chemical compatibility.|
|Printed polymer|Coupons, handles for evaluation, templates and dry fixtures|Keep prints out of the loaf path, powered drive, structural guards and interlocks.|

Review [FDA Food Code §§4-101 and 4-202](https://www.fda.gov/media/164194/download) with the local regulator for the intended use. Require documented material suitability and a validated cleaning process. No material selection by itself makes this machine approved.
