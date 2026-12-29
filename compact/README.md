# Café 48 · Rev A

**Custom automatic sourdough slicer for a café.** Equipment layout for engineering review. The dry mockup can be made now. Hold all powered purchases until design review. No physical machine, food-contact qualification, safety validation or vendor quotation is represented here.

![Closed assembly](assembly.png)

[Interactive viewer](explore.html) · [STEP assembly](Cafe48.step) · [GLB](Cafe48.glb) · [169-item register](parts.csv) · [Cost planner](cost.html) · [Build the plywood mockup](materials.md)

On GitHub, download and extract [the ZIP](https://github.com/techmore/bread-slicer/archive/refs/heads/main.zip). Open compact/explore.html in a WebGL2 browser. The viewer works offline. Select a part to identify it, toggle groups, or switch views. The layout below separates modules for inspection. It does not show disassembly order.

![Exploded assembly](exploded.png)

## Design and limits

- The closed envelope is 1,140 × 567 × 468 mm (44.9 × 22.3 × 18.4 inches). Leave extra room for hands, open covers, ventilation, cables, drawer travel and servicing. These clearances need a site test. At this length the machine occupies a bakery counter. Reducing the allowed long loaf length is the first lever for narrowing it.
- Target cooled sourdough is 600–1,500 g, rounds and longs. Screen **actual** length 150–480 mm, width 85–330 mm and height 70–155 mm including ears. A round must fit the width limit. The minimum stable grip and maximum loadable shape remain unknown. The CAD sample is a 340 × 172 × 124 mm approximate loaf, shown at mid-cycle.
- Two independently moving paddles support the ends. The left axis advances the loaf by one preset (8, 10, 12 or 14 mm). The right follows to support the slices with low preload. Both stop during the cut. For a tapered loaf, pivoting compliant contact faces and measured force should limit crushing. The compliance mechanism needs detail design. The current rigid envelopes cannot demonstrate this behavior.
- A fixed central portal houses a vertically translating, side-supported reciprocating knife concept. The sample shows a blunt swept strip proxy parked 168 mm above the deck. The underside of the fixed bridge stays above the food. The deck slot is 8 mm wide. The ideal vertical stroke is 171 mm, ending 3 mm below deck height. These are envelope checks. Lateral saw motion, tension, load, fatigue, blade fracture containment, fastener interfaces and effective edge penetration are unresolved. The head requires specialist engineering.
- The 24–444 mm contact range on each side comes from the reserved offsets, rail ends and belt clamps. Start and finish with both ends supported. For length L reserve e = max(24, L − 444) mm per end. For target t, estimate floor((L − 2e)/t) slices and divide leftover length between heels. At 480 mm and 12 mm this means 34 slices and two 36 mm heels. The first cut requires the loaf to extend through the parked head. Test loading access, heel waste and retrieval with the blade-free mockup. A 480 mm loaf has very little loading margin.
- [Planner](../automatic.html) · [Bread test protocol](../docs/automatic.md) · [Blank trial log](../docs/bakery-trial.csv). These are proposed tests. A machine that handles one nominal loaf still has to prove repeatability across crusts, tapers and sizes.

## Failure management and sanitation

Plan for deliberate start after both covers and the head are secured. Monitor independent loaf travel against commanded position and paddle force. Use guarded stops on overload, unexpected slip, loss of feedback or blocked discharge. Inhibit automatic retries and restarts. Keep access prevented until hazard cessation has been verified. Do not clear an energized jam. Distinguish normal controls from independently validated safety functions. The E-stop, lid lock and relay selections alone do not establish a safety system.

The two top windows are intended for loading and removal. The crumb pan withdraws forward. Require the decks and paddle faces to lift out without entering a blade hazard. Detail a positive blade isolation method, tool-free retention, a continuous crumb barrier over the rear motion system, sealed sensor windows and cleanable joints. The current belt covers are partial. Verify drawer retention, shaft sealing, cleaning access and sanitation after a flour-heavy shift. The service cap requires an interlock. Confirm isolation procedures, guarding and training with a qualified machine builder. See [OSHA bakery equipment requirements](https://www.osha.gov/laws-regs/regulations/standardnumber/1910/1910.263) and [hazardous energy control](https://www.osha.gov/laws-regs/regulations/standardnumber/1910/1910.147).

## One-off budget in USD

|Scope|Amount|
|---|---:|
|13 linked catalog lines, 21 units|$2,227|
|Additional fabricated parts and integration hardware|$7,050–$16,950|
|Total hardware|$9,277–$19,177|
|Assumed engineering, assembly and testing, 50–150 h × $100|$5,000–$15,000|
|Planning total|**$14,277–$34,177**|

[Supplier links and extensions](catalog.csv) · [Unquoted allowances](allowances.csv) · [Separate dry-build options](materials.csv)

AutomationDirect US pages were checked for SKU, description and displayed price on December 29, 2026. No stock reservation, shipping, tax, certification, additional design iterations, site installation or dry mockup is included. The ranges are scenario inputs for comparison, not supplier estimates or guaranteed bounds. Reprice after the cutter, safety and sheet-metal quotes. A commercial slicer may cost less than a custom one-off.

**Before releasing orders**, verify CAD from component suppliers, actual current settings, thermal limits, motion torque under load, belt and encoder couplings, pulse interface, control and motion supply sizing, I/O expansion, enclosure clearances and service access. Verify mounting radius for [the KLTM key](https://cdn.automationdirect.com/static/specs/idemsolenoidss.pdf), lid retention, access during coast-down and safety architecture independently. The PLC is for process control only. Neither shaft position nor motor current alone measures loaf slip. No knife, drive motor for the head or safety circuit has been selected for fabrication.

## Files and checks

- CAD is an assembly of named solids including space reservations. Mounting holes, transmission details, wiring, detailed lift and saw internals, sealing, stiffening, sheet bends and fasteners are incomplete. Use the STEP for layout review only. The GLB uses Y up. The STEP uses Z up and millimetres.
- The Python build checked solid validity, static positive-volume intersections and conservative swept boxes for paddle travel and vertical knife displacement. No conflicts were reported at the modeled dimensions. Tests omit bread deformation, compliance, blade reciprocation, tolerances, dynamic loads, door opening and drawer removal. Guard strength and stop time require independent validation.
- Run from this directory with Python 3.12, cadquery 2.6.1 and trimesh 5.2.6. Run python design.py, python mock.py, python validate.py and python shopping.py in that order. For the offline viewer install three 0.188.0 and esbuild 0.28.2 with npm, then run node bundle.cjs. The generated viewer embeds the Three.js license. Renderings are captured separately.
