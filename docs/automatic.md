# Automatic bakery slicer design review

## Decision

Evaluate the [US JAC Varia 1000](https://www.jac-machines.com/us/varia-1000-etl) with **automatic claw** and whole-loaf mode. The locked cover, automatic grip, selectable thickness, cleanable surfaces and crumb collection match the intended workflow. This is a commercial reference. Actual grip reliability on flour-dusted rounds, throughput, jam response, washdown limits, accuracy and service costs need a dealer demonstration. Use [the quote checklist](../bakery-quote.csv). No US price or stock is confirmed.

The listing gives a 19.3 × 13.4 × 6.3 inch channel (about 490 × 340 × 160 mm), 507 lb and 208–230 V single phase. The US listing says 5–25 mm, while the [US brochure](https://www.jac-machines.com/us/downloadable/download/linkSample/link_id/770/#page=4) says 4–30 mm. All four proposed presets fit both. Ask for written confirmation by model revision. Check space for loading, unloading, cover opening, tray removal and technician access.

## Proposed design requirements

These targets are for evaluation and future design. They do not describe verified behavior of the JAC control system.

1. **One supervised cycle.** Staff load a cooled, unwrapped 600–1,500 g loaf, select 8/10/12/14 mm, close and deliberately start. No holding, repositioning or catching slices. Retain the sliced loaf in order for bagging. Prevent cutting unless the enclosure is locked. Prevent access until hazardous motion has ceased. Require a fresh start after loss of power or faults.
2. **Measure before gripping.** Record base-to-highest-ear height, widest diameter and length along feed. Start trials with a provisional 150–480 × 85–330 × 70–155 mm range. These limits are assumptions, including minimum grip size. Mass cannot predict oven spring. Screen out unstable, oversize or inadequately engaged loaves. Measure at least 20 examples across batches before freezing dimensions.
3. **Restrain without crushing.** Use a broad bottom support and compliant lateral support to prevent a round rolling. Locate elongated loaves along their long axis. A grip should accommodate taper and flour without depending on one hard squeeze. Require positive grip confirmation. Provide support on the exit side so a growing stack cannot lean into the cut.
4. **Separate feed from thickness.** Advance the loaf by a measured distance per slice. Allow travel speed to adapt to crust load while holding the distance constant. Independently compare actual loaf displacement against carriage motion to detect slip. At 300 mm width even 0.2° of yaw can produce 300 tan(0.2°) ≈ 1.05 mm of taper. Check both slice edges. Avoid forcing sticky dough through faster to maintain throughput.
5. **Plan the ends.** In the [planner](../automatic.html), n = floor((length − 2 × 18 mm) / target). Split the remainder equally between heels. This is an illustrative yield rule, not a verified grip clearance or JAC program. Confirm actual heel waste and minimum secure grip in trials.

## Faults, hygiene and service

|Risk|Design response to verify|
|---|---|
|Flour obscures sensor, loaf rolls or grip slips|Reject uncertain position or stop the cycle. Show the reason.|
|Heavy crust, blocked outlet, stalled travel|Monitor progress and overload. Stop safely on a fault. No repeated pushes or blind reversal.|
|Crumbs enter motion hardware|Separate food path from drive. Use sloped shedding surfaces and front drawer. Test at end of busy shift.|
|Missing tray, unlocked cover, power restoration|Inhibit start or enter safe stop. Require inspection and deliberate restart.|
|Wear or increasing taper|Log cut count, faults and thickness trend. Schedule approved service before drift worsens.|

Ask the supplier to demonstrate fault handling using approved diagnostic methods. Never deliberately jam a live cutter. Do not reach inside to clear a fault. Use the actual machine manual and the bakery's hazardous-energy isolation procedure. A software stop alone is insufficient for servicing. See [OSHA slicer guidance](https://www.osha.gov/sites/default/files/publications/OSHA3794.pdf).

**Routine cleaning target** — under ten minutes for trained staff to clear crumbs, clean accessible surfaces, reassemble and inspect, with no blade removal. Time three repetitions. Check below the guides, corners, grip and discharge after a flour-heavy batch. Verify sanitation and allergen controls separately. Specify smooth food-contact materials and no exposed hobby prints in the food path.

**Maintenance target** — front access to routine items, fault history, approved local service, written turnaround and spare availability. The [JAC guide §§7–8](https://www.jac-machines.com/pub/media/downloadable/files/link_samples/v/a/varia-v3-02-2021-light_5.pdf) assigns daily cleaning to trained staff and inspection at 25,000 cuts or at least annually to an approved agent. Confirm what the counter measures. At 20 cuts per loaf and 50 loaves per day, 25,000 individual cuts would be only 25 operating days. Get service costs before purchase.

## Bakery acceptance test

- Bring two shapes × three mass bands (near 600, 1,000 and 1,500 g) × four thicknesses × two loaves = 48 loaves. Include flour, crust variations and tall ears across batches. Start with the tallest round and longest loaf. Document rejected sizes instead of silently excluding them.
- Record [measurements](bakery-trial.csv) after safe unloading. Sample five interior slices spread from first to last, left and right at mid-height without squeezing. Per loaf require mean thickness within ±1 mm, at least four of five slice averages within ±1 mm, no individual average beyond ±2 mm, edge taper ≤2 mm, no torn or folded slices and no manual help. Record heel loss and full load-to-bag time.
- Require zero jams in the screen. For reliability, run 300 representative independent loaf cycles with zero jams, counting any unscheduled stop or required intervention after start as a failure. Under a constant independent failure probability, the one-sided 95% upper bound after zero failures is 1 − 0.05^(1/300) ≈ 0.994% per loaf. This does not guarantee jam-free operation. Track real shift performance and repeat after changes.
- Reject any unsafe access or unexpected restart immediately. Qualified personnel must validate guarding and safety functions independently before use. The planner only illustrates logic and ideal geometry.
