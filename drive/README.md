# Café C · Two electric axes

Open **Drive.html** locally. The interactive 3D viewer runs offline. Use **Electric feed** and drag the lower slider to the middle to see the advance. Pause and change the crank angle to inspect both connecting rods. The 17 links and extended prices are in the viewer and [CSV](candidates.csv).

![Gear drive](drive.png)
![Powered feed](feed.png)

## Architecture

This revision changes the arrangement of Café B. Electric motor 1 drives equal 60T spur gears, then a cross shaft and opposed eccentric pins. Two links move interleaved vertical frames. Motor 2 drives a belt slide along the direction of feed. The model represents a fixed 12 mm pitch and 30 strips with 29 pusher fingers. It illustrates a 298 mm long loaf, 150 mm across in the feed direction. It does not cover the former 480 mm target, all round loaves or selectable spacing. No feed relies on gravity, hand pressure or a hand crank.

The 0.8 module gears imply 48 mm pitch center spacing. The crank radius of √128 mm assumes points 8 mm off center in both directions. The link length of 134 mm is an illustrative joint-center spacing, assuming the 96 mm standoff plus 19 mm per end. Neither dimension has been verified against the part drawings. The pin joints, shaft retention, bearing housings, rail mounts, drive supports and comb need mechanical detail. Do not treat the modeled hub bolts as validated crank pins.

For a crank angle θ and bank sign s = ±1 the pin is at y = s r cos θ and z = s r sin θ relative to the shaft. The slider is at y = s × 13 mm. Its height is z + √(L² − (s × 13 − y)²). This keeps the link rigid. The offset gives 22.735 mm travel and slightly asymmetric acceleration. The 250 mm slide travel and 16 crank revolutions per animation cycle illustrate independent electric axes. The model does not simulate blade engagement, feed control, actual operating speed or fatigue.

## Purchase decision

**Do not order these as a complete build.** US listing checks on December 29, 2026 covered SKU, unit price and pack count. The 17 motion candidates total $660.83. Prices may change, and stock, tax and shipping are not guaranteed. Exclude all costs for the optional mockups from this comparison.

- The [motor](https://www.gobilda.com/5203-series-yellow-jacket-planetary-gear-motor-19-2-1-ratio-24mm-length-8mm-rex-shaft-312-rpm-3-3-5v-encoder/) has a 12 V, 312 rpm no-load rating and 24.3 kgf·cm stall torque. Under an ideal straight-line DC torque-speed curve the peak is 24.3 × 0.0980665 × 312 × 2π/60 ÷ 4 ≈ 19.5 W. No continuous power or sufficient crust-cutting force has been established. Treat it as a blade-free motion-study candidate.
- The [slide](https://www.gobilda.com/2-stage-viper-slide-kit-belt-driven-336mm-slides/) accepts the 5203 series. Its 120 mm/rev and 30 rpm feed motor imply a 60 mm/s no-load ceiling. Housing, carriage bending under off-center loads, pinch force, travel sensing and end stops remain unresolved.
- Both motors list 9.2 A stall current. The battery's 20 A fuse does not validate supply capacity, power distribution or protection. The Pico is a proposed process controller only. Logic levels, controller interfaces, encoder cables, regulated supply, branch protection, safety control and interlocks are unresolved. No real-machine control software is included.
- The [32-blade case](https://www.webstaurantstore.com/oliver-0797-0029-1set-blade-case/HP079700291SET.html) at $182.61 is a price comparison with no proven fit. That scenario leaves just $156.55 below $1,000 for all other items including frame fabrication, qualified blades and tensioning hardware if the proxy fails, food-contact bed, restraint, guarding, monitoring, wiring, labor and delivery. A functioning sub-$1,000 slicer is unverified.

## Donor and ultrasonic options

The [YB-31](https://www.vevor.com/cutters-slicers-c_10662/vevor-commercial-toast-bread-slicer-electric-bread-cutting-machine-1-2-slices-p_010215427431) bundle costs $549.99. It could only make economic sense as an intact matched system for a supported bread. The seller discourages sourdough, does not sell parts separately according to its Q&A and gives no confirmed spare blade SKU. The [same-name manual](https://d2v0huudrf11kh.cloudfront.net/1602889742477.pdf) is for a different voltage and machine envelope. No VEVOR shaft, frame, motor or guard has been assumed interchangeable. The drive shown here is independent. [Oliver's 732-N manual](https://www.oliver-packaging.com/wp-content/uploads/2024/05/732-N-Front-Load-Bread-Slicer-User-Manual-052424.pdf) illustrates commercial pulley and link mechanisms, not dimensions for this design.

[Branson](https://www.branson.emerson.com/is/content/emerson/en/corporate/branson/expertise-pages/ultrasonic-cutting/documents/broch-ultrasonic-cutting-branson-en-us.pdf) identifies hard crust as a viable ultrasonic application. [Dukane](https://documents.dukane.com/AppNote/An503.pdf) describes tuned horns. The [305 mm example](https://www.made-in-china.com/video-channel/rps-sonic_fdNGalXynJce_20kHz-1000W-305mm-Ultrasonic-Cutting-Machine-for-Cakes-Titanium-Blades.html) alone lists at $2,500–$5,000. Small ultrasonic vibration does not eliminate the through-cut axis.

The animation deliberately shows exposed internals. It is not an operating arrangement. No physical safety validation, load test or bakery qualification has occurred. See [OSHA bakery equipment](https://www.osha.gov/laws-regs/regulations/standardnumber/1910/1910.263). Use printed or wood parts solely for isolated fit studies. Machine guards, blade mounts, food-contact parts and automatic restart prevention require qualified design.

Rebuild with three 0.188.0 and esbuild 0.28.2 using node bundle.cjs. Run python3 check.py for price arithmetic and independent nominal trajectory checks.
