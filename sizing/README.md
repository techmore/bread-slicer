# Café D · All-electric motor screen

**Hold the order.** Download [the ZIP](https://github.com/techmore/bread-slicer/archive/refs/heads/main.zip), extract it and open sizing/Motor.html in a WebGL2 browser. Use the force slider and watch the torque trace. Change to Electric feed to inspect both motions. [Candidate prices](budget.csv) are in USD for one build.

![Motor and drive sizing model](preview.png)

## Power and torque

The [VEVOR YB-31](https://www.vevor.com/cutters-slicers-c_10662/vevor-commercial-toast-bread-slicer-electric-bread-cutting-machine-1-2-slices-p_010215427431) 370 W label alone cannot establish a sourdough cutting load. [Oliver](https://www.oliver-packaging.com/product/front-load-slicer-2/) markets its 732-N for hard crust and the [manual](https://www.oliver-packaging.com/wp-content/uploads/2024/05/732-N-Front-Load-Bread-Slicer-User-Manual-052424.pdf#page=45) identifies a ½ hp knife drive. This is a better benchmark, but the feed, frames and loaves differ.

The [VEVOR SYT-0.5HP-4P-B34](https://www.vevor.com/general-purpose-nema-motors-c_14291/vevor-0-5-hp-electric-motor-1725rpm-air-compressor-motor-cw-ccw-rotation-5-8-inch-shaft-diameter-1-88inch-shaft-length-2-07n-m-torque-single-phase-tefc-cooling-115v-230v-56-frame-p_010877219323) is a provisional US 115/230 V 60 Hz motor, listed at $142.90. Availability labels conflict. At 1,725 rpm and 2.07 N·m, mechanical output is approximately 374 W. With a nominal 5:1 belt reduction and assumed 85% efficiency, 345 rpm and 8.80 N·m are available at the crank. Confirm continuous rating, loaded starting torque, thermal protection, guarding and application approval before selection. The old robotics drive components have no demonstrated rating at this power.

The theoretical model retains Rev C's 30 strips on two frames, each assumed 2 kg. It uses 20 W fixed crank loss, 1.5× peak torque reserve and no flywheel credit. These values are assumptions. The test values of 5–20 N represent hypothetical tangential resistance on each engaged blade, not measurements or a claimed sourdough range.

|Resistance per blade|Mean motor shaft W|Peak crank N·m|With reserve N·m|Screened motor rating W rounded up|
|---:|---:|---:|---:|---:|
|5 N|70|2.37|3.55|151|
|10 N|116|4.01|6.02|256|
|15 N|162|5.69|8.53|363|
|20 N|208|7.37|11.06|471|

At the stated assumptions the motor reaches the screening limit at 15.52–15.53 N per blade. Average shaft power alone misses the torque peaks. This limit is not a safe operating limit. The screen assumes rated speed, equal loading and constant tangential resistance while cutting. Startup, impact, binding and varying cross-section need separate validation.

## Calculation

Use SI units and crank angle θ. Each bank s = ±1 has r = s√128 mm, rod length L = 134 mm and guide offset e = s13 mm. Define u = r sin θ, v = r cos θ, d = e − v, h = √(L² − d²). Height is z = u + h. Then z′ = v − du/h, z″ = −u − (u² + dv)/h − (du)²/h³. Torque contributions are (NF/2)|z′| + m(g + ω²z″)z′ per bank. Add 20/ω once. Opposing frames reduce vibration but their cutting powers add.

At 345 rpm, each blade travels twice the 22.735 mm stroke per revolution, averaging 0.261 m/s. Mean motor shaft power = (NF × 0.26146 + 20) / 0.85. The screening rating is 1.5 × max absolute crank torque × ω / 0.85. The feed motor is independent and excluded from this power figure. Its speed and grip force have not been qualified. The animated feed profile is conceptual and slowed together with the crank. No cutting forces have been measured.

## What would settle the question

Ask a qualified equipment lab to log matched-speed idle and loaded crank torque and angular position on an enclosed test machine with comparable blades and feed. Record startup and worst crust penetration separately. Include fresh and worn blades, both shapes, cooled 600–1,500 g samples and the desired feed rate. Compare synchronized peak and duty-cycle RMS torque against manufacturer motor curves and confirm temperature after a representative shift. Use measured total crank torque directly without adding modeled inertia or losses again. Independently verify overload handling, safe stop, cleanability and [bakery guarding](https://www.osha.gov/laws-regs/regulations/standardnumber/1910/1910.263).

## Budget

The electric feed and guide subset carried over from [Rev C](../drive/candidates.csv) is $438.91. The new blade motor and one comparison blade case bring that to $764.42. A candidate start and emergency stop, one lock with key and a relay add $526.50. The $1,290.92 subtotal excludes transmission, bearings, frames, guard panels, sanitation hardware, AC controls, wiring, instrumentation, labor, freight and taxes. Neither the blade set nor the safety package is approved for this design. It is a budget comparison, not an order. There is no verified complete build below $1,000.

The drawing depicts simplified internal components for explanation. Belt clearance, pulley size, shaft loads, frame stiffness, materials and fasteners need a new engineering design. Do not use this viewer as a manufacturing drawing.

Run node check.cjs to verify the price math, the torque threshold and average work over a revolution. Rebuild with node bundle.cjs using three 0.188.0 and esbuild 0.28.2.
