<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Café D · Motor sizing</title>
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

<header><div><small>CAFÉ D &nbsp; / &nbsp; TWO ELECTRIC AXES</small><h1>Blade motor sizing</h1></div><nav><a href="#parts">Parts &amp; prices</a><a href="#analysis">Analysis</a></nav></header>
<main><div id="stage"><div id="err">Loading · WebGL 2 required</div>
<div id="tabs"><button>5:1 drive</button><button>Linkages</button><button>End view</button><button>Electric feed</button></div>
<div id="tip"><strong id="id">Select a part</strong><span>Drag to orbit · Scroll to zoom</span></div></div>
<aside><small>ASSUMPTIONS · NO LOAF TEST YET</small>
<label>Resistance per blade &nbsp; <output id="fv"></output><input type="range" id="force" min="0" max="30" step=".5" value="10"></label>
<label>Blades engaged &nbsp; <output id="nv"></output><input type="range" id="engaged" min="2" max="30" step="2" value="30"></label>
<label>Moving mass per frame &nbsp; <output id="mv"></output><input type="range" id="mass" min=".5" max="6" step=".25" value="2"></label>
<label>Transmission efficiency &nbsp; <output id="ev"></output><input type="range" id="eff" min="60" max="95" value="85"></label>
<div class="flex">Mean shaft power <output id="power"></output></div>
<div class="flex">Peak crank torque <output id="peak"></output></div>
<div class="flex">RMS crank torque <output id="rms"></output></div>
<div class="flex">Motor rating screen <output id="size"></output></div>
<div class="flex">Available at crank <output id="avail"></output></div>
<div class="note" id="result"></div>
<svg viewBox="0 0 360 111" width="100%" aria-label="Torque over one crank turn. Dashed amber line shows available torque divided by 1.5.">
<path d="M0 96H360" stroke="#abc"/><path id="limit" d="M0 0H360" stroke="#d28226" stroke-width="2" stroke-dasharray="6 4"/><polyline id="path" fill="none" stroke="#007768" stroke-width="2.6"/><path id="cursor" d="M0 4V104" stroke="#203d40" stroke-width="2"/>
</svg><small>TEAL · TORQUE &nbsp; / &nbsp; DASH · LIMIT ÷ 1.5</small>
</aside></main>
<section class="cols"><div><div class="flex"><button id="run">Pause</button><button id="reset">Zero</button><select id="rate" aria-label="Playback"><option value="15">15 rpm preview</option><option value="30" selected>30 rpm preview</option><option value="90">90 rpm preview</option></select></div>
<p id="help"></p>
<label>Crank angle <output id="deg"></output><input type="range" id="phase" min="0" max="359"></label>
<label>Feed cycle <output id="travel"></output><input type="range" id="cycle" min="0" max="1000"></label>
<div class="flex">Frame A <output id="d0"></output> Frame B <output id="d1"></output></div><div id="bar0"></div><div id="bar1"></div></div>
<div><small>FIXED CALCULATION SPEED · 345 RPM</small><h2>Can a half-horsepower motor do it?</h2>
<p>The <a href="https://www.vevor.com/general-purpose-nema-motors-c_14291/vevor-0-5-hp-electric-motor-1725rpm-air-compressor-motor-cw-ccw-rotation-5-8-inch-shaft-diameter-1-88inch-shaft-length-2-07n-m-torque-single-phase-tefc-cooling-115v-230v-56-frame-p_010877219323">VEVOR SYT-0.5HP-4P-B34</a> lists 2.07 N·m at 1,725 rpm. A nominal 5:1 drive multiplies torque and reduces speed. The 3D motion is slowed for visibility. Both the crank and the loaf feed are electric. The 12 V controller in the budget is for the feed only.</p>
<p>Resistance means force parallel to the sawing stroke. The default 10 N is an illustrative test case. The <a href="https://www.oliver-packaging.com/product/front-load-slicer-2/">Oliver 732-N</a> handles crusty loaves and its <a href="https://www.oliver-packaging.com/wp-content/uploads/2024/05/732-N-Front-Load-Bread-Slicer-User-Manual-052424.pdf#page=45">wiring diagram</a> specifies ½ hp. This supports the motor class without proving the load on our geometry.</p></div></section>
<section id="analysis" class="cols"><div><small>VIRTUAL WORK · 1,440 SAMPLES PER TURN</small><h2>From resistance to torque</h2>
<p>The two crank pins are opposite on an 11.314 mm radius. Each 134 mm rod drives a slider offset by 13 mm. The 22.735 mm stroke gives 0.261 m/s mean absolute edge speed, peaking near 0.416 m/s. For N equally loaded blades at F newtons, mean cutting power = N × F × 0.261. The model adds 20 W of assumed running losses at the crank, then divides by transmission efficiency.</p>
<p>For each slider, calculate height z from rod length and crank angle θ. Derivatives are with respect to θ in radians. Instantaneous crank torque is the sum of (NF/2) |z′| + m(g + ω²z″)z′ for both frames, plus 20/ω. Mean motor shaft power uses mean torque × ω / efficiency. Peak torque × 1.5 × ω / efficiency is a conservative rating screen without flywheel credit. It is not electrical input power.</p></div>
<div><small>VALIDATION STILL NEEDED</small><h2>Measure before ordering</h2>
<p>Record tangential force versus position on a guarded instrumented test rig using the intended serration, blade tension, speed and feed. Include the toughest cooled crusts, soft centers and worn blades across both rounds and long loaves. Alternatively measure crank torque and speed on a comparable guarded slicer under load and at idle. Do not add modeled losses again to measured total torque.</p>
<p>Test simultaneous crust engagement, startup, thermal duty, stopping and jams. The simplified model omits shaft and rod inertia, impact, belt slip, variable contact, enclosure loads and startup. Equal load sharing and the 1.5 reserve are assumptions. The motor requires new rated drive hardware. No reuse of the previous light-duty shaft or hubs is assumed. Covers and support structure are omitted from this motion illustration.</p></div></section>
<section id="parts"><small>US PRICE CHECK · DECEMBER 29, 2026</small><h2>$1,290.92 in candidate parts before fabrication</h2>
<p>Motion and guide allowance $438.91 + motor $142.90 + comparison blades $182.61 + example operator and guard controls $526.50. The motor listing shows conflicting stock labels. No stock, fit or duty guarantee. The blade pack is a price proxy only. These controls are one incomplete example, not a mandated selection or validated safety circuit.</p>
<div class="scroll"><table><thead><tr><th>Item</th><th>Listing</th><th>Qty</th><th>Each</th><th>Total</th></tr></thead><tbody>__ROWS__</tbody></table></div>
<p>Remaining items include pulleys, belt, shafts, bearings, custom frames, motor protection, electrical enclosure, guarding, sanitary surfaces, load sensing, wiring, freight, tax and labor. The budget cannot be closed under $1,000 with these selections. For bakery use review <a href="https://www.osha.gov/laws-regs/regulations/standardnumber/1910/1910.263">OSHA bakery equipment requirements</a> with a qualified builder.</p></section>
<script>__JS__</script></html>
