<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Café C · Electric drive lab</title>
<style>
*{box-sizing:border-box}body{font:15px/1.48 system-ui;margin:0 auto;max-width:1620px;color:#142f37;background:#f7f6f1}
header,section{padding:20px 3%}header,nav,.flex{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap}
h1,h2,h3,p{margin:0}h1{font-size:clamp(23px,3vw,35px);letter-spacing:-1.3px}h2{letter-spacing:-.6px}
small,summary{font-weight:700;color:#07655f;font-size:12px;letter-spacing:1px}a{color:#07655f}nav a{font-size:14px;text-decoration:none}
main{display:grid;grid-template-columns:minmax(0,1fr) 315px;border-block:1px solid #bccac9}
#stage{position:relative;height:clamp(560px,70vh,800px);background:radial-gradient(ellipse,#fff,#dce5e3);overflow:hidden}
canvas{display:block}#tabs,#tip{position:absolute;left:3%;right:3%;display:flex;gap:5px;flex-wrap:wrap}#tabs{top:14px}
#tip{bottom:12px;justify-content:space-between;pointer-events:none;font-size:13px}#err{position:absolute;top:44%;left:32%}
button,select{font:600 13px system-ui;color:#17343c;background:white;border:1px solid #becfcd;border-radius:7px;padding:9px 12px;cursor:pointer}button.chosen,#run{background:#105d59;color:white;border-color:#105d59}
aside{padding:18px 20px;background:white;display:grid;align-content:center;gap:10px}
#run{min-width:74px}p{color:#435d61;margin:8px 0}aside p{font-size:14px;min-height:57px;margin:0}
input{width:100%;accent-color:#106b63}.bar{height:7px;background:#eff0ec;border-radius:5px;margin-top:6px}.bar i{display:block;background:#cd7e19;height:7px;border-radius:5px}#bar1{background:#168b80}output{font-variant-numeric:tabular-nums;font-weight:700}hr{border:0;border-top:1px solid #ccd4d0;width:100%;margin:1px}
.note{color:#8b4308;background:#fff0d8;border-radius:7px;padding:11px;font-size:13px}
.cols{display:grid;grid-template-columns:1fr 1fr;gap:26px}table{border-collapse:collapse;width:100%;font-size:14px;background:white}td,th{border-bottom:1px solid #dce2de;text-align:right;padding:9px;font-variant-numeric:tabular-nums}td:nth-child(-n+2),th:nth-child(-n+2){text-align:left}th{color:#fff;background:#153b40}
details{margin-top:14px}summary{cursor:pointer;font-size:15px}.scroll{overflow-x:auto}section{border-bottom:1px solid #c8d2d0}
@media(max-width:820px){main,.cols{grid-template-columns:1fr}#stage{height:470px}button{padding:7px;font-size:12px}#tip{font-size:11px}aside{gap:9px}aside p{min-height:auto}}
</style>
<header><div><small>CAFÉ C &nbsp; / &nbsp; TWO ELECTRIC AXES</small><h1>How the blades move</h1></div><nav><a href="#parts">Parts &amp; prices</a><a href="#donor">VEVOR</a><a href="#sonic">Ultrasonic</a></nav></header>
<main><div id="stage"><div id="err">Loading · WebGL 2 required</div>
<div id="tabs"><button>Gear drive</button><button>Linkages</button><button>End view</button><button>Electric feed</button></div>
<div id="tip"><strong id="id">Select a part</strong><span>Drag to orbit · Scroll to zoom</span></div></div>
<aside><small>01 &nbsp; CRANKSHAFT</small><p id="help"></p>
<div class="flex"><button id="run">Pause</button><button id="reset">Zero</button><select id="rate" aria-label="Playback speed"><option value="8">8 rpm</option><option value="24" selected>24 rpm</option><option value="60">60 rpm</option></select></div>
<label>Crank angle &nbsp;<output id="deg"></output><input id="phase" type="range" min="0" max="359" step="1"></label>
<hr><small>02 &nbsp; FRAME DISPLACEMENT</small>
<div><div class="flex"><b>Amber · A</b><output id="d0"></output></div><div class="bar"><i id="bar0"></i></div></div>
<div><div class="flex"><b>Teal · B</b><output id="d1"></output></div><div class="bar"><i id="bar1"></i></div></div>
<div class="flex"><b>Electric feed</b><output id="travel"></output></div>
<input aria-label="Feed cycle" type="range" id="cycle" min="0" max="1000" value="0"><div class="note">Slow-motion concept. Covers omitted for visibility. No verified cutting load, safety system or machine price.</div>
</aside></main>
<section class="cols"><div><small>MECHANICAL PRINCIPLE</small><h2>Two motors, separate jobs</h2>
<p>The first motor drives two equal 60-tooth gears. The shaft rotates two crank pins half a turn apart. Pivoting rods move the amber and teal sliders in alternating strokes. The blades sit on those sliders.</p>
<p>The second motor moves a two-stage electric slide carrying a comb pusher. Its fingers occupy gaps between blade planes. The example uses 250 mm of travel for a 150 mm wide loaf. Automatic feed requires independent travel sensing, force limits and a safe stop.</p></div>
<div><small>WHAT THE ANIMATION PROVES</small><h2>Motion only</h2>
<p>Each 134 mm illustrative rod maintains its length. A nominal 11.31 mm crank radius produces about 22.7 mm of travel. The model accounts for rod angle and the 13 mm slider offset. Parts are simplified, including tooth profiles, hubs, feed carriage and finger clearances.</p>
<p>One illustrative cycle takes 16 crank rotations. Playback speed is separate from the motor rating. The bread is a rigid placeholder. No fracture, slip, jam, collision or load test has been performed.</p></div></section>
<section id="parts"><small>US CATALOG REVIEW · 29 DEC 2026</small><h2>$660.83 for electric motion candidates</h2>
<p>These are the motion components under evaluation. Prices and SKUs were checked. Stock, continuous torque, mounting, pin fit, electrical integration and food use remain unverified. No component list here is a working slicer order.</p>
<div class="scroll"><table><thead><tr><th>Candidate</th><th>Supplier SKU</th><th>Qty</th><th>Unit</th><th>Line</th></tr></thead><tbody>__ROWS__</tbody></table></div>
<p><b>Budget test.</b> A <a href="https://www.webstaurantstore.com/oliver-0797-0029-1set-blade-case/HP079700291SET.html">32-piece replacement set</a> costs $182.61. It is a comparison only. Compatibility with these frames is unknown. At that price the subtotal reaches $843.44 and leaves $156.55 below a strict $1,000 cap. The frame, food-contact parts, deck, enclosure, locks, sensing, guarding, protection, wiring, labor, freight and tax are missing.</p>
<details><summary>Why the electric drive remains unqualified</summary><p>The 312 rpm gearmotor has a published 24.3 kg·cm stall torque. An ideal linear torque-speed approximation gives about 19.5 W peak shaft power. Stall and free speed occur at different loads. Neither is a continuous rating. Even that ideal peak gives only about 0.65 W per strip across 30 strips before losses. Actual cutting force, peak loading and duty cycle need measurements. The motor is a motion-study candidate only.</p>
<p>The second motor's 30 rpm no-load speed and the slide's 120 mm per revolution imply 60 mm/s unloaded. These are not recommended feed settings. A microcontroller alone cannot protect the operator. Blade balance, feed restraint, isolation, overload monitoring, interlocks, stopping time and sanitation need qualified design and verification. See <a href="https://www.osha.gov/laws-regs/regulations/standardnumber/1910/1910.263">OSHA bakery machinery requirements</a>.</p></details></section>
<section class="cols"><div id="donor"><small>DONOR REVIEW</small><h2>Keep the YB-31 intact</h2>
<p><a href="https://www.vevor.com/cutters-slicers-c_10662/vevor-commercial-toast-bread-slicer-electric-bread-cutting-machine-1-2-slices-p_010215427431">VEVOR's $549.99 YB-31</a> lists 370 W, fixed 12 mm slices and 110–390 mm bread width. The seller discourages sourdough and says parts are not sold separately. The listing does not establish internal drive geometry. A <a href="https://d2v0huudrf11kh.cloudfront.net/1602889742477.pdf">same-model document</a> covers 220 V / 50 Hz and different dimensions.</p>
<p>This animation is an independent design, not a reconstruction of that machine. A head transplant would require matching its motor, bearings, guides, guards and frame. No donor fit or savings are established.</p></div>
<div id="sonic"><small>ALTERNATIVE ELECTRIC DRIVE</small><h2>Ultrasound reduces vibration travel</h2>
<p><a href="https://www.branson.emerson.com/is/content/emerson/en/corporate/branson/expertise-pages/ultrasonic-cutting/documents/broch-ultrasonic-cutting-branson-en-us.pdf">Branson</a> describes hard-crusted products as an application. A <a href="https://documents.dukane.com/AppNote/An503.pdf">tuned horn and generator</a> replace the crank's sawing motion. An electric axis must still move the cutting edge through the loaf or move the loaf past the edge.</p>
<p>A <a href="https://www.made-in-china.com/video-channel/rps-sonic_fdNGalXynJce_20kHz-1000W-305mm-Ultrasonic-Cutting-Machine-for-Cakes-Titanium-Blades.html">305 mm, 20 kHz example</a> is listed at $2,500–$5,000 per set. Longer blades need their own resonant design. No low-cost conversion of a standard bread blade was verified.</p></div></section>
<script>__JS__</script></html>
