# Café B · A lower-cost mechanism to test

[Download the standalone 3D model](https://raw.githubusercontent.com/techmore/bread-slicer/main/bench/Cafe-B.html) or save Cafe-B.html from the project ZIP and open it in a WebGL2 browser. It runs locally. Select cutaway, adjust the stroke and inspect a round and a long loaf. The budget tool treats missing quotes as unknown.

![Assembly](preview.png)

## Why change the design?

Rev A had $2,227 in catalog electronics and motion parts. Of that, $744 was motors, drives, encoders and end sensors for two translation axes. The HMI alone added $393. Most of the previous five-figure estimate was unquoted custom engineering, fabrication and labor. It was a planning scenario, not a measured minimum cost.

B holds a loaf still. A matched bed supports it while two opposing blade groups descend together. For a small café this trades software-defined pitch for a service change of matched parts. The mechanical spacing sets the pitch. It does not guarantee accuracy in a soft or moving loaf. This approach removes both horizontal axes. It increases the simultaneous cutting load. A wide 480 mm loaf at 12 mm can encounter 39 blades. Even if one tooth penetrates easily, many simultaneous crust contacts can stall or flatten the loaf. Changing to 8 mm increases the count to 59. A 14 mm frame uses 35.

The nominal envelope is 624 × 512 × 500 mm. Compared with the previous 1,140 × 567 mm footprint this is about 51% less counter area. It excludes access for opening, loading, servicing and ventilation. The 480 mm long sample almost fills the chamber. Weight alone does not establish fit. A nominal end slice may be too thin to survive cutting.

## What is actually priced?

US listings reviewed December 29, 2026. No binding quotes, physical trials or orders.

|Option|Price seen|Reason to hold|
|---|---:|---|
|[VEVOR YB-31](https://www.vevor.com/cutters-slicers-c_10662/vevor-commercial-toast-bread-slicer-electric-bread-cutting-machine-1-2-slices-p_010215427431)|$549.99|Seller advises against sourdough in Q&A. Fixed 12 mm.|
|[VEVOR MQ32](https://www.vevor.com/commercial-bread-and-cheese-slicer-c_44735/vevor-electric-bread-slicer-370w-bread-slicing-machine-die-cast-aluminum-countertop-bread-cutter-machine-for-12mm-slice-thickness-commercial-home-use-for-bakeries-restaurants-120v-p_010533573250)|$889.90|Hard bread excluded in specifications despite more favorable reviews. Fixed 12 mm.|
|[Used Oliver 797-32 lead](https://www.machinio.com/listings?country=united-states&region=arizona&search=oliver+bread+slicer)|$750 asking|Phoenix dealer listing can expire. [OEM manual](https://www.oliver-packaging.com/wp-content/uploads/2024/02/797-32-797-48-797-PB-Gravity-Feed-Bread-Slicer-User-Manual-081020.pdf#page=14) describes intervention for the last loaf. Not validated for one loaf hands-free.|
|[Oliver 32-blade set](https://www.webstaurantstore.com/oliver-0797-0029-1set-blade-case/HP079700291SET.html)|$182.61|Comparison only. No approved fit for this concept. Two packs cost $365.22.|

The design has no verified complete powered BOM under $1,000. At the comparison price the remaining strict ceiling is $634.77 for the head mechanism, chassis, food path, guards, safety system, power, sensing, labor, delivery and tax combined. A used intact automatic machine that passes a demonstration is the best budget opportunity. Confirm one unattended-feed cycle with staff present, supported loaf dimensions, crust performance, local service, thickness, guards, cleaning and total delivered cost before committing. Do not retrofit an existing slicer to bypass its safety controls.

## Full-size dry fit

Reuse the [slot test](../compact/prints/slot-coupon.stl) and four [feet](../compact/prints/panel-foot.stl). Use foam forms and no cutting equipment on this fixture. On [two project panels](https://www.homedepot.com/p/203504316) cut the floor 624 × 472 and loose deck 492 × 344 from panel one, with the long edges end-to-end. Cut two 460 × 320 sides from panel two. Allow kerf. Center the loose template on the floor. Set the sides 544 mm apart on center using two feet each, 340 mm apart. Secure the mockup against tipping. No powered components or actual blades belong on this rig. Tape marks the intended cut lines only.

Two sheets $79.84 + [tape](https://www.homedepot.com/p/100550611) $7.88 = $87.72, or $112.71 with [a spool](https://www.printedsolid.com/products/jessie-pla-1-75mm-x-1kg-black?variant=39502749433941). Existing tools and printer assumed. This is separate from the machine budget.

## Model limits

The assembly is a kinematic illustration. Blade seating, restraint, lift and saw internals, structural joints, cover opening, force control, braking and lock monitoring remain to be engineered. Animation timing is arbitrary. There is no collision certification, anti-jam or sanitation claim. Require a guarded stop on loss of motion, overload or grip, no automatic restart, safe isolation before service and independent review under [OSHA bakery equipment rules](https://www.osha.gov/laws-regs/regulations/standardnumber/1910/1910.263). Retain the [trial protocol](../docs/automatic.md) for any finished machine.

Rebuild the HTML with three 0.188.0 and esbuild 0.28.2 installed locally, then run node bundle.cjs.
