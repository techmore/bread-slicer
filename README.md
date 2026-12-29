# Café D · Electric motor and torque study

[Calculations and candidate prices](sizing/README.md) · [Download the project ZIP](https://github.com/techmore/bread-slicer/archive/refs/heads/main.zip)

Open **sizing/Motor.html** after extracting the ZIP. The ½ hp blade motor is a candidate only. Actual loaf loads are unmeasured and the complete build exceeds the target budget with these selections.

![Sensitivity analysis](sizing/preview.png)

---

# Café C · Electric drive study

[Two-motor mechanism and evidence](drive/README.md) · [17 supplier lines](drive/candidates.csv) · [Download ZIP](https://github.com/techmore/bread-slicer/archive/refs/heads/main.zip)

Open **drive/Drive.html** in the extracted folder. Electric motors provide both the sawing and feeding motions. The mechanism is a simulation. A working automatic slicer under $1,000 is still unverified.

![Electric drive](drive/drive.png)

---

# Café B · Stationary-loaf redesign

[3D model and under-$1,000 feasibility review](bench/README.md) · [Download project](https://github.com/techmore/bread-slicer/archive/refs/heads/main.zip)

Open **bench/Cafe-B.html** from the extracted ZIP. The new model explores fixed-spacing cassettes. A complete powered machine under the cap is still unverified.

![Café B](bench/preview.png)

---

# Café 48 · Automatic sourdough slicer

[3D assembly and design review](compact/README.md) · [Plywood mockup and prints](compact/materials.md) · [Download ZIP](https://github.com/techmore/bread-slicer/archive/refs/heads/main.zip)

![Café 48 assembly](compact/assembly.png)

Extract the ZIP and open **compact/explore.html** for the offline 3D viewer and **compact/cost.html** for the US cost planner. The custom design is at the layout stage. Only the unpowered dry-fit prototype is ready for a trial build.

## Commercial benchmark and trial plan

**Bakery requirements** — 600–1,500 g rounds and long loaves. Load once, choose thickness and run the enclosed cycle without holding the bread. Supervision required. No purchase approved or made.

[Design and acceptance tests](docs/automatic.md) · [Commercial quote checklist](bakery-quote.csv) · [Bakery trial log](docs/bakery-trial.csv) · [Download project](https://github.com/techmore/bread-slicer/archive/refs/heads/main.zip)

Open **automatic.html** from the extracted folder to try sample loaf sizes, select thickness and explore fault responses. It is a planning tool. The commercial candidate is the [JAC Varia 1000 with automatic claw](https://www.jac-machines.com/us/varia-1000-etl). Verify performance with your bread before ordering.

---

## Archived manual-feed study

The FS-250, order.csv, index.html and printed model below are retained for comparison only. **Do not order these for the hands-free requirement or motorize the manual carriage.**


For a US home kitchen, start with the **NESCO FS-250** if the loaf fits with the guard in place and a maximum nominal slice of **14.29 mm** is enough. It is electrically driven and manually fed. For a 16 mm toast slice, rule it out. For a wide boule, establish capacity first.

[View the actual machine and photos](https://www.nesco.com/product/180-watt-food-slicer-w-8-7-blade-fs-250/) · [Order CSV](order.csv) · [Download project](https://github.com/techmore/bread-slicer/archive/refs/heads/main.zip)

Open **index.html** from the extracted folder for an interactive top view, yield calculator and five-slice test. No install needed.

![Original blade-free mechanism model](docs/model.svg)

## What the evidence supports

- [NESCO's listing](https://www.nesco.com/product/180-watt-food-slicer-w-8-7-blade-fs-250/) names bread as a use, specifies a 180 W motor, 8.7 inch serrated blade and 9/16 inch maximum setting, and shows the assembled appliance. These are manufacturer claims.
- A [Walmart verified purchase review](https://www.walmart.com/ip/39367359) by katrina, October 7, 2023, reports successful homemade bread slicing. This is a single user report in the indexed reviews. The retailer rotates the reviews it displays. Loaf size, feed force and thickness error were unreported.
- The [manufacturer's linked manual](https://www.nesco.com/wp-content/uploads/2025/11/FS-250-CUG_7-24-25_Lo-Res.pdf) shows the parts and operating procedure on PDF pages 3–5. The [older guide](https://www.nesco.com/wp-content/uploads/2023/01/FS-250-8.7-Electric-Food-Slicer-CUG.pdf#page=4) shows 0–12. The linked revision shows P–15. Both quote the same maximum. Read the guide supplied with your unit and calibrate by measuring bread.
- No appliance or print has been physically tested in this project. There is no OEM CAD, independent accuracy certification or validated custom motor and blade assembly here. The prints are an original, separate experiment in positioning.

## US shopping list

Supplier pages checked December 29, 2026. Prices exclude tax and delivery. Both listings showed in stock. Recheck at checkout.

|Order|Item|Qty|USD|
|---|---|---:|---:|
|Powered appliance|[NESCO FS-250](https://www.nesco.com/product/180-watt-food-slicer-w-8-7-blade-fs-250/) complete unit, US 120 V AC|1|139.99|
|Optional print supply|[Printed Solid Jessie black PLA](https://www.printedsolid.com/products/jessie-pla-1-75mm-x-1kg-black?variant=39502749433941) PS-JPLA-Bl-175, 1.75 mm, 1 kg|1|24.99|
|Both|||164.98|

**Before ordering**, measure the widest, tallest and longest loaf you intend to use. Ask [NESCO](https://www.nesco.com/) to confirm the usable carriage stroke and maximum loaf dimensions with the slicing guard engaged. The listing's overall dimensions and blade diameter do not establish this. Confirm local voltage and that the complete carriage, guard and blade are supplied. Check applicable recalls with the [CPSC](https://www.cpsc.gov/Recalls). No separate blade or motor purchase is needed. No order was placed.

Assume you have a suitable plate, a metric rule, and, for printing only, a compatible FDM printer. One spool covers the nominal model volume at an assumed PLA density of 1.24 g/cm³ (about 461 g even at full density before waste). A single color works. The illustration uses color to distinguish parts.

## First principles

1. **Geometry.** The support plate establishes the end of the loaf. Its offset from the blade plane is the ideal thickness g. A 9/16 inch offset is 14.2875 mm. A 240 mm usable length at 12 mm yields at most 20 nominal portions in a lossless model. Keep the guarded handling allowance out of the usable length.
2. **Alignment.** Across 120 mm, a 0.5° tilt produces 120 tan(0.5°) ≈ 1.05 mm of taper. This example explains why the two edges of each slice matter even when the average looks right. A consistent taper suggests checking seating and feed. A soft crumb can rebound after compression.
3. **Cutting.** The serrations concentrate contact at the teeth. For diameter D = 0.22098 m, each revolution sweeps πD ≈ 0.694 m. At N rpm the edge travels 0.01157 N m/s. Tangential power is force × speed. The 180 W rating alone gives neither loaded speed nor mechanical output. It cannot size a replacement motor or predict crust performance.
4. **Capacity.** The hub, shroud, plate and stroke limit the useful opening. A 221 mm disc does not imply a 221 mm loaf fits. A bigger motor cannot solve a stroke limit. Forcing a tall loaf or removing the guard defeats the design.

## Powered test plan

Follow the supplied manual in full. Use only a fully assembled unit on a dry, stable surface with the original carriage and slicing guard throughout. Keep hands away from the edge, including during coast-down. Never fit printed components to the machine. The linked guide limits continuous use to 10 minutes and calls for one hour of cooling before a second operation. Switch off, let motion cease, unplug and return the control to P as directed. Follow the manual for cleaning.

1. Check the appliance and confirm guarded fit before power-up. Stop for interference, loss of control, stalling, unusual vibration, damage or any need to bypass the guard.
2. Start with a cooled sandwich loaf and a 12 mm goal. Record the actual dial mark, loaf dimensions and crust type in [the blank log](docs/trial.csv). Take five consecutive slices at a single setting following the manual.
3. Away from the stopped and unplugged machine, measure both edges at mid-height without squeezing. Use the same settling time, e.g. 60 seconds per slice. Record tears and folded crust. For each slice calculate (left + right)/2 and absolute taper |left − right|.
4. Proposed pilot criteria are a mean within 1 mm of target, a maximum minus minimum slice average ≤2 mm, each taper ≤2 mm, no tearing and full guard use. The calculator evaluates the first two. Inspect the rest separately. A borderline result needs better measurements.
5. Repeat on a second loaf and on your intended crust style before assuming repeatability. A uniform bias warrants recalibration. Large scatter or tearing warrants stopping and reassessing suitability. These are project criteria, not product ratings or a safety certification.

## Print and assemble the experiment

The model demonstrates the feed and offset geometry by hand. It cannot slice. Keep it away from food, power tools and the appliance. Do not add a blade. No fasteners required.

- Print [track](cad/track.stl), [sled](cad/sled.stl), [dummy loaf](cad/dummy.stl) and [12 mm stop](cad/stop-12.stl) once each. Other stops are optional. Use millimetres, supplied orientation, flat face down. Suggested starting profile is a 0.4 mm nozzle, 0.2 mm layers, three walls, 15% infill and no supports. Allow bed margin around the 116 × 150 mm track. Check the preview for warping risk.
- Place the long stop flat against the tall right wall. The **28 mm** channel minus stop width sets the distance from the middle rail's outer edge to the stop. Mark the inserts by gap after printing.

|Target gap (mm)|8|10|12|14|
|---|---:|---:|---:|---:|
|Insert width (mm)|20|18|16|14|

- Drop the sled between the low rails with its high lip on the left. There is 0.4 mm nominal clearance per side. Put the dummy on it with its 68 mm length across the rails. Push the dummy gently against the insert, holding the loose insert in place. Move the sled over its 90 mm stroke. The dummy overhang beyond the middle rail represents a slice.
- Measure the gap at both ends, targeting ±0.5 mm, then try ten passes without binding or insert drift. These are pending checks. The optional [stair gauge](cad/comparator.stl) has 8/10/12/14 mm heights. Check with a ruler or calipers first. Use it for visual comparison beside a slice on a separate surface, without touching food.

## Reproduce

Run `python3 build.py` and `python3 illustrate.py` with Python 3.9+ in the repository root. No third-party modules. The generator checks triangle orientation, paired edges and volume after binary STL serialization. It checks nominal box interference at 91 integer positions × 4 stops. This excludes print errors, friction, flex, powered loads and user handling.
