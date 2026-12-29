import csv,html
from pathlib import Path
s="""<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Café 48 · Cost plan</title>
<style>body{margin:4% auto;max-width:910px;padding:0 4%;font:16px/1.5 system-ui;background:#f8f7f2;color:#153942}h1{font-size:40px;letter-spacing:-1px}a,b{color:#076b60}table{width:100%;border-collapse:collapse;font-variant-numeric:tabular-nums}td{padding:10px 4px;border-bottom:1px solid #c9d6d1}td:last-child{text-align:right;font-weight:600}output{display:block;font-size:24px;font-weight:650;padding:12px;background:#d5e8df}small{display:block;color:#455c62}input{width:20px;height:20px;accent-color:#096f64}h2{margin-top:36px} @media(max-width:600px){table{font-size:13px}}</style>
<b>CAFÉ 48 &nbsp; / &nbsp; US DOLLARS &nbsp; / &nbsp; REV A</b><h1>Build cost planner</h1>
<p>Supplier price snapshot • December 29, 2026. Links open seller pages. Stock, shipping, tax, local availability and compatibility need confirmation. No order will be placed.</p>
<h2>01 &nbsp; Dry mockup</h2><p>Select materials you need. Base and tape assume you have filament, tools and a printer. Acrylic simulates a window. Aluminum is an optional finish sample.</p><table>"""
for f in ['materials','catalog']:
    if f=='catalog':s+='''<h2>02 &nbsp; Powered concept · hold for review</h2><p>13 candidate products from AutomationDirect. Quantities are per prototype. No safety system or complete drive package has been validated.</p><table>'''
    for i,r in enumerate(csv.DictReader(open(f+'.csv'))):
        name=r.get('Item',r.get('Candidate'))
        key=r.get('Scope',r.get('SKU'))
        check=f'<td><input type="checkbox" aria-label="{name}" value="{r["Extended_USD"]}" {"checked" if i<2 else ""}></td>' if f=='materials' else ''
        s+=f'<tr>{check}<td><a href="{html.escape(r["Product_url"])}">{name}</a><small>{key}</small></td><td>{r["Qty"]} × ${float(r["Unit_USD"]):,.2f}</td><td>${float(r["Extended_USD"]):,.2f}</td></tr>'
    s+='</table>'
    if f=='materials':s+='<output id="subtotal"></output>'
s+='<output>Catalog subtotal &nbsp; $2,227</output><h2>03 &nbsp; Unquoted custom work</h2><p>Planning assumptions only. Replace each allowance with a written quotation.</p><table>'
for r in csv.DictReader(open('allowances.csv')):
    s+=f'<tr><td>{r["Scope"]}<small>{r["Basis_unquoted"]}</small></td><td>${int(r["Low_USD"]):,}–${int(r["High_USD"]):,}</td></tr>'
s+='''</table><output>Hardware &nbsp; $9,277–$19,177<br>Including assumed labor &nbsp; $14,277–$34,177</output>
<p>Totals include catalog parts once. Separate dry mockup, formal certification, redesigns, commercial installation, taxes and freight are excluded.</p>
<script>function update(){document.querySelector('output').textContent='Selected mockup materials   $'+Array.from(document.querySelectorAll('input:checked')).reduce((n,x)=>n+Number(x.value),0).toFixed(2)}document.onchange=update;update()</script></html>'''
Path('cost.html').write_text(s)
