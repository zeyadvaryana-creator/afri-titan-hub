(function(){window.afriHubModules=window.afriHubModules||{};window.afriHubModules["hub-u2-deals"]=function(env){with(env){
/* AFRI-TITAN Hub Stage 2: Closing Deals Suite (Upgrades 1 to 20) */
(function(){
var PORTS = [
 {name:'Durban', country:'South Africa', region:'Southern Africa', commodities:'Chrome, manganese, coal, general bulk', notes:'Main container and bulk export port'},
 {name:'Richards Bay', country:'South Africa', region:'Southern Africa', commodities:'Thermal coal, chrome, magnetite, ferroalloys', notes:'Major dry bulk export terminal'},
 {name:'Maputo', country:'Mozambique', region:'Southern Africa', commodities:'Chrome, ferrochrome, magnetite, coal', notes:'Key regional export route for Mpumalanga and Limpopo mines'},
 {name:'Saldanha Bay', country:'South Africa', region:'Southern Africa', commodities:'Iron ore, manganese, heavy mineral sands', notes:'Deep water bulk port'},
 {name:'Walvis Bay', country:'Namibia', region:'Southern Africa', commodities:'Copper, zinc, manganese, regional transit', notes:'West coast gateway for Zambia and DRC'},
 {name:'Beira', country:'Mozambique', region:'Southern Africa', commodities:'Coal, chrome, copper, grain', notes:'Corridor for Zimbabwe and Zambia'},
 {name:'Dar es Salaam', country:'Tanzania', region:'East Africa', commodities:'Copper, cobalt, agricultural bulk', notes:'East African transit port'},
 {name:'Mombasa', country:'Kenya', region:'East Africa', commodities:'Minerals, cement, agriculture, fuel', notes:'Main Kenyan deep water port'},
 {name:'Qingdao', country:'China', region:'Asia', commodities:'Iron ore, chrome, manganese, bauxite', notes:'Major Chinese dry bulk import hub'},
 {name:'Tianjin', country:'China', region:'Asia', commodities:'Chrome, manganese, copper, ferroalloys', notes:'Northern China import gateway'},
 {name:'Lianyungang', country:'China', region:'Asia', commodities:'Chrome, manganese, coal, alumina', notes:'Key bulk discharge port'},
 {name:'Rizhao', country:'China', region:'Asia', commodities:'Iron ore, coal, chrome, nickel ore', notes:'Shandong bulk terminal'},
 {name:'Fangcheng', country:'China', region:'Asia', commodities:'Manganese, coal, bauxite, sulphur', notes:'Southern China bulk port'},
 {name:'Paradip', country:'India', region:'Asia', commodities:'Thermal coal, chrome, iron ore, fertiliser', notes:'East coast India bulk port'},
 {name:'Mundra', country:'India', region:'Asia', commodities:'Coal, minerals, containers, agri bulk', notes:'West coast India commercial port'},
 {name:'Jebel Ali', country:'United Arab Emirates', region:'Middle East', commodities:'Metals, refined products, general cargo', notes:'Regional trading hub'},
 {name:'Rotterdam', country:'Netherlands', region:'Europe', commodities:'Coal, metals, ferroalloys, agri bulk', notes:'Main European bulk gateway'},
 {name:'Antwerp', country:'Belgium', region:'Europe', commodities:'Metals, copper, minerals, steel', notes:'Major European metals port'}
];

var INCOTERMS = {
 EXW: {title:'Ex Works', seller:'Makes goods ready at mine or warehouse.', buyer:'Pays all loading, trucking, export clearance, freight and insurance.', risk:'Transfers at seller gate.', tip:'High effort for buyer. Only use when logistics are already locked in.'},
 FCA: {title:'Free Carrier', seller:'Loads goods onto buyer transport and clears export.', buyer:'Pays main carriage, ocean freight and insurance.', risk:'Transfers when handed to first carrier.', tip:'Clean option for road or rail handovers.'},
 FOB: {title:'Free On Board', seller:'Delivers goods onto the vessel at load port and clears export.', buyer:'Pays ocean freight, marine insurance and discharge.', risk:'Transfers once goods are on board the ship.', tip:'Preferred AFRI-TITAN term with irrevocable LC at sight and SGS or Bureau Veritas at load port.'},
 CFR: {title:'Cost and Freight', seller:'Pays export clearance and ocean freight to destination port.', buyer:'Pays marine insurance and import clearance.', risk:'Transfers at load port once on board.', tip:'Make sure buyer carries marine insurance.'},
 CIF: {title:'Cost, Insurance and Freight', seller:'Pays export clearance, ocean freight and marine insurance to destination port.', buyer:'Pays discharge, import duties and inland haulage.', risk:'Transfers at load port once on board.', tip:'Preferred AFRI-TITAN delivered term with irrevocable LC at sight and SGS or Bureau Veritas.'},
 DAP: {title:'Delivered At Place', seller:'Delivers goods ready to unload at named place.', buyer:'Pays unloading and import duties.', risk:'Transfers at named destination.', tip:'Check destination country delays before quoting.'},
 DDP: {title:'Delivered Duty Paid', seller:'Pays everything including import taxes.', buyer:'Only unloads goods.', risk:'Transfers at buyer premises.', tip:'Avoid unless AFRI-TITAN has a verified local import partner.'}
};

function u2DealId(d, i){ return d.id || ('d_' + i + '_' + String(d.counterparty || '').toLowerCase().replace(/[^a-z0-9]+/g, '').slice(0, 12)); }
function u2Deals(){
 return (DATA.deals || []).map(function(d, i){ return Object.assign({}, d, {u2id: u2DealId(d, i)}); });
}
function u2DaysQuiet(d){
 var msgs = sharedList('u2_chat', d.u2id);
 var latest = String(d.lastUpdate || '').slice(0, 10);
 msgs.forEach(function(m){ var dt = String(m.at || '').slice(0, 10); if(dt > latest) latest = dt; });
 var st = sharedGet('u2_stage:' + d.u2id);
 if(st && st.at && st.at.slice(0, 10) > latest) latest = st.at.slice(0, 10);
 if(!/^d{4}-d{2}-d{2}$/.test(latest)) return null;
 return Math.max(0, daysBetween(latest, todayStr()));
}
function u2ChainBroken(id){
 var ch = sharedGet('u2_chain:' + id);
 if(!ch || !Array.isArray(ch.links)) return false;
 return ch.links.some(function(lk){
  if(lk.status === 'Quiet') return true;
  if(lk.lastDate && /^d{4}-d{2}-d{2}$/.test(lk.lastDate) && daysBetween(lk.lastDate, todayStr()) >= 7) return true;
  return false;
 });
}
function u2HealthScore(d){
 var score = 15;
 if(sharedGet('u2_ncnda:' + d.u2id) && sharedGet('u2_ncnda:' + d.u2id).signed) score += 20;
 if(sharedGet('u2_mandate:' + d.u2id) && sharedGet('u2_mandate:' + d.u2id).signed) score += 20;
 if(sharedGet('u2_lc:' + d.u2id) && sharedGet('u2_lc:' + d.u2id).ok) score += 20;
 if(sharedGet('u2_insp:' + d.u2id) && sharedGet('u2_insp:' + d.u2id).agency) score += 10;
 var nxt = (sharedGet('u2_next:' + d.u2id) && sharedGet('u2_next:' + d.u2id).text) || d.nextStep || '';
 if(nxt.trim()) score += 5;
 var q = u2DaysQuiet(d);
 if(q !== null && q <= 10) score += 10;
 if(q !== null && q > 10) score -= 15;
 if(u2ChainBroken(d.u2id)) score -= 20;
 if(d.doNotDeal) score = 0;
 return Math.max(1, Math.min(100, score));
}

/* Top alerts on Deals tab: #7 Broken chain alert and #20 Deal cold alert after 10 days */
onHub('tabTop', function(tab){
 if(tab !== 'deals' || !DATA) return '';
 var deals = u2Deals().filter(function(d){ return d.group !== 'Closed' && d.group !== 'On hold' && !d.doNotDeal; });
 var cold = deals.filter(function(d){ var q = u2DaysQuiet(d); return q !== null && q >= 10; });
 var broken = deals.filter(function(d){ return u2ChainBroken(d.u2id); });
 var out = '';
 if(cold.length){
  out += '<div class="warnbox"><b>Cold deal alert (10 or more days quiet):</b> ' + cold.length + ' active deals have had no contact for 10+ days (' +
   cold.slice(0, 5).map(function(d){ return esc(d.counterparty) + ' (' + u2DaysQuiet(d) + 'd)'; }).join(', ') + (cold.length > 5 ? ' and more' : '') + ').</div>';
 }
 if(broken.length){
  out += '<div class="warnbox"><b>Broken chain alert:</b> ' + broken.length + ' deals have a quiet link in the chain (' +
   broken.map(function(d){ return esc(d.counterparty); }).join(', ') + ').</div>';
 }
 return out;
});

/* ---------- Panel 1: Deal Room, Chain Map, Stage Timer, Next Step, Health Score, Lost and Won (1, 6, 7, 9, 10, 11, 12, 19, 20) ---------- */
hubAPI.u2DealRoomPanel = function(root){
 var deals = u2Deals();
 var selId = root.getAttribute('data-u2sel') || (deals[0] ? deals[0].u2id : '');
 var d = deals.filter(function(x){ return x.u2id === selId; })[0] || deals[0];
 if(!d){ root.innerHTML = '<div class="note">No deals loaded.</div>'; return; }
 var q = u2DaysQuiet(d);
 var score = u2HealthScore(d);
 var broken = u2ChainBroken(d.u2id);
 var nextRec = sharedGet('u2_next:' + d.u2id);
 var nextText = (nextRec && nextRec.text) || d.nextStep || '';
 var chats = sharedList('u2_chat', d.u2id).sort(function(a,b){ return String(a.at||'').localeCompare(String(b.at||'')); });
 var files = sharedList('u2_file', d.u2id);
 var chain = (sharedGet('u2_chain:' + d.u2id) || {}).links || [
  {role:'Buyer', name:'', status:'Active', lastDate:todayStr()},
  {role:'Buyer mandate', name:'', status:'Active', lastDate:todayStr()},
  {role:'AFRI-TITAN', name:'Zeyad and Lucky', status:'Active', lastDate:todayStr()},
  {role:'Seller mandate', name:'', status:'Active', lastDate:todayStr()},
  {role:'Seller or mine', name:'', status:'Active', lastDate:todayStr()}
 ];
 var ncndaDone = !!(sharedGet('u2_ncnda:' + d.u2id) && sharedGet('u2_ncnda:' + d.u2id).signed);
 var mandateDone = !!(sharedGet('u2_mandate:' + d.u2id) && sharedGet('u2_mandate:' + d.u2id).signed);
 var lcDone = !!(sharedGet('u2_lc:' + d.u2id) && sharedGet('u2_lc:' + d.u2id).ok);
 var lostList = sharedList('u2_lost');
 var wonList = sharedList('u2_won');

 var h = '<div class="note">Deal room, chain map, broken chain alert, stage timer, next step prompt, health score, lost deal reasons and won deal case studies.</div>';
 h += '<div class="card"><div class="row spread"><select id="u2dealsel" style="flex:1">' +
  deals.map(function(x){
   var dq = u2DaysQuiet(x);
   var sc = u2HealthScore(x);
   return '<option value="' + esc(x.u2id) + '"' + (x.u2id === d.u2id ? ' selected' : '') + '>' + esc(x.counterparty) + ' | ' + esc(x.commodity || '') + ' | Health ' + sc + '/100' + (dq !== null && dq >= 10 ? ' | COLD ' + dq + 'd' : '') + '</option>';
  }).join('') + '</select></div>';

 /* #9 Stage timer, #19 Health score, #20 Cold alert */
 h += '<div class="row" style="margin-top:8px;gap:6px;flex-wrap:wrap">' +
  '<span class="chip ' + (score >= 70 ? 'green' : score >= 45 ? 'gold' : 'red') + '">Health ' + score + '/100</span>' +
  '<span class="chip ' + (q !== null && q >= 10 ? 'red' : q !== null && q >= 7 ? 'gold' : 'green') + '">Stage timer: ' + (q === null ? 'No date' : q + ' days since update') + '</span>' +
  '<span class="chip">' + esc(d.group || 'Active') + '</span>' +
  (broken ? '<span class="chip red">Broken chain alert</span>' : '') + '</div>';

 /* Deal protection checkboxes */
 h += '<div class="row" style="margin-top:8px;gap:12px;flex-wrap:wrap">' +
  '<label class="hubinline"><input type="checkbox" id="u2chkncnda"' + (ncndaDone ? ' checked' : '') + '> Mutual NCNDA signed</label>' +
  '<label class="hubinline"><input type="checkbox" id="u2chkmand"' + (mandateDone ? ' checked' : '') + '> Signed written mandate on file (unlocks LOI, ICPO and FCO)</label>' +
  '<label class="hubinline"><input type="checkbox" id="u2chklc"' + (lcDone ? ' checked' : '') + '> Irrevocable LC at sight confirmed</label></div>';

 /* #10 Next step prompt */
 h += '<div style="margin-top:10px"><b>Next step prompt</b>' + (!nextText.trim() ? ' <span class="chip red">Missing next step</span>' : '') +
  '<div class="row" style="margin-top:4px"><input id="u2nextinp" value="' + esc(nextText) + '" placeholder="One concrete next step for this deal" style="flex:1">' +
  '<button type="button" class="btn small primary" id="u2savenext">Save next step</button></div></div>';

 /* #1 Deal room chat and files */
 h += '<div class="grid2" style="margin-top:10px"><div><b>Deal room chat (' + chats.length + ')</b>' +
  '<div style="max-height:170px;overflow:auto;border:1px solid #e2e8f0;border-radius:8px;padding:6px;margin:4px 0">' +
  (chats.length ? chats.map(function(c){ return '<div class="hubitem"><b>' + esc(memberName(c.by) || '') + '</b> <span class="note">' + esc((c.at || '').slice(0, 16).replace('T', ' ')) + '</span><div>' + esc(c.text) + '</div></div>'; }).join('') : '<div class="note">No messages yet.</div>') +
  '</div><div class="row"><input id="u2chatmsg" placeholder="Add deal update" style="flex:1"><button type="button" class="btn small primary" id="u2sendchat">Post</button></div></div>' +
  '<div><b>Deal files and links (' + files.length + ')</b>' +
  '<div style="max-height:170px;overflow:auto;border:1px solid #e2e8f0;border-radius:8px;padding:6px;margin:4px 0">' +
  (files.length ? files.map(function(f){ return '<div class="hubitem"><b>' + esc(f.title) + '</b> <span class="note">' + esc(f.ref || '') + '</span></div>'; }).join('') : '<div class="note">No files listed yet.</div>') +
  '</div><div class="row"><input id="u2ftitle" placeholder="File name (for example Signed NCNDA)" style="flex:1"><input id="u2fref" placeholder="Folder or Drive link" style="flex:1"><button type="button" class="btn small" id="u2addfile">Add</button></div></div></div></div>';

 /* #6 Chain map + #7 Broken chain alert */
 h += '<div class="card"><h3>Chain map</h3><div class="note">Track every party in the chain. Any link marked Quiet or silent for 7+ days triggers a Broken Chain Alert.</div>' +
  '<table class="mini"><thead><tr><th>Link</th><th>Party name</th><th>Status</th><th>Last contact</th></tr></thead><tbody>' +
  chain.map(function(lk, idx){
   return '<tr><td><b>' + esc(lk.role) + '</b></td>' +
    '<td><input data-u2cn="' + idx + '" value="' + esc(lk.name || '') + '" placeholder="Name"></td>' +
    '<td><select data-u2cs="' + idx + '">' + ['Active','Waiting','Quiet'].map(function(st){ return '<option' + (lk.status === st ? ' selected' : '') + '>' + st + '</option>'; }).join('') + '</select></td>' +
    '<td><input type="date" data-u2cd="' + idx + '" value="' + esc(lk.lastDate || '') + '"></td></tr>';
  }).join('') + '</tbody></table><button type="button" class="btn small primary" id="u2savechain" style="margin-top:6px">Save chain map</button></div>';

 /* #11 Lost deal reason picker + #12 Won deal case study */
 h += '<div class="grid2"><div class="card"><h3>Lost deal reason picker (' + lostList.length + ')</h3>' +
  '<select id="u2lostreason"><option>Price too high</option><option>Broken chain</option><option>Buyer failed vetting</option><option>Supplier had no mandate</option><option>Asked for upfront fee</option><option>LC terms rejected</option><option>Went quiet</option><option>Other</option></select>' +
  '<input id="u2lostnote" placeholder="What we learned" style="margin-top:6px">' +
  '<button type="button" class="btn small" id="u2savelost" style="margin-top:6px">Record lost reason for this deal</button>' +
  (lostList.length ? '<div style="margin-top:8px">' + lostList.slice(-5).reverse().map(function(x){ return '<div class="hubitem"><b>' + esc(x.counterparty) + '</b> <span class="chip red">' + esc(x.reason) + '</span><div class="note">' + esc(x.note || '') + '</div></div>'; }).join('') + '</div>' : '') + '</div>' +
  '<div class="card"><h3>Won deal case studies (' + wonList.length + ')</h3>' +
  '<div class="grid2"><input id="u2wonvol" placeholder="Volume (for example 25,000 MT)"><input id="u2wonmar" placeholder="Margin achieved"></div>' +
  '<input id="u2wonstory" placeholder="What made this deal close smoothly" style="margin-top:6px">' +
  '<button type="button" class="btn small primary" id="u2savewon" style="margin-top:6px">Save won case study</button>' +
  (wonList.length ? '<div style="margin-top:8px">' + wonList.slice(-5).reverse().map(function(x){ return '<div class="hubitem"><b>' + esc(x.counterparty) + '</b> <span class="chip green">Won</span><div class="note">' + esc(x.commodity || '') + ' | ' + esc(x.volume || '') + ' | ' + esc(x.margin || '') + '</div><div>' + esc(x.story || '') + '</div></div>'; }).join('') + '</div>' : '') + '</div></div>';

 root.innerHTML = h;

 byId('u2dealsel').addEventListener('change', function(){ root.setAttribute('data-u2sel', this.value); hubAPI.u2DealRoomPanel(root); });
 byId('u2chkncnda').addEventListener('change', function(){ sharedSet('u2_ncnda:' + d.u2id, 'u2_ncnda', {signed:this.checked}, d.u2id, false); hubAPI.u2DealRoomPanel(root); });
 byId('u2chkmand').addEventListener('change', function(){ sharedSet('u2_mandate:' + d.u2id, 'u2_mandate', {signed:this.checked}, d.u2id, false); toast(this.checked ? 'Signed mandate recorded. LOI, ICPO and FCO unlocked.' : 'Mandate unchecked. Offers locked.'); hubAPI.u2DealRoomPanel(root); });
 byId('u2chklc').addEventListener('change', function(){ sharedSet('u2_lc:' + d.u2id, 'u2_lc', {ok:this.checked}, d.u2id, false); hubAPI.u2DealRoomPanel(root); });
 byId('u2savenext').addEventListener('click', function(){
  sharedSet('u2_next:' + d.u2id, 'u2_next', {text:(byId('u2nextinp').value || '').trim()}, d.u2id, true);
  sharedSet('u2_stage:' + d.u2id, 'u2_stage', {at:new Date().toISOString()}, d.u2id, false);
  toast('Next step saved'); hubAPI.u2DealRoomPanel(root);
 });
 byId('u2sendchat').addEventListener('click', function(){
  var txt = (byId('u2chatmsg').value || '').trim(); if(!txt) return;
  sharedSet('u2_chat:' + hubId(), 'u2_chat', {text:txt, at:new Date().toISOString()}, d.u2id, false);
  hubAPI.u2DealRoomPanel(root);
 });
 byId('u2addfile').addEventListener('click', function(){
  var title = (byId('u2ftitle').value || '').trim(); if(!title){ toast('Enter file name'); return; }
  sharedSet('u2_file:' + hubId(), 'u2_file', {title:title, ref:(byId('u2fref').value || '').trim(), at:new Date().toISOString()}, d.u2id, false);
  hubAPI.u2DealRoomPanel(root);
 });
 byId('u2savechain').addEventListener('click', function(){
  var links = chain.map(function(lk, idx){
   return {
    role: lk.role,
    name: (root.querySelector('[data-u2cn="' + idx + '"]').value || '').trim(),
    status: root.querySelector('[data-u2cs="' + idx + '"]').value,
    lastDate: root.querySelector('[data-u2cd="' + idx + '"]').value
   };
  });
  sharedSet('u2_chain:' + d.u2id, 'u2_chain', {links:links}, d.u2id, false);
  toast('Chain map saved'); hubAPI.u2DealRoomPanel(root);
 });
 byId('u2savelost').addEventListener('click', function(){
  sharedSet('u2_lost:' + hubId(), 'u2_lost', {counterparty:d.counterparty, commodity:d.commodity||'', reason:byId('u2lostreason').value, note:(byId('u2lostnote').value||'').trim(), at:todayStr()}, d.u2id, false);
  toast('Lost deal reason recorded'); hubAPI.u2DealRoomPanel(root);
 });
 byId('u2savewon').addEventListener('click', function(){
  var story = (byId('u2wonstory').value || '').trim(); if(!story){ toast('Enter what made the deal close'); return; }
  sharedSet('u2_won:' + hubId(), 'u2_won', {counterparty:d.counterparty, commodity:d.commodity||'', volume:(byId('u2wonvol').value||'').trim(), margin:(byId('u2wonmar').value||'').trim(), story:story, at:todayStr()}, d.u2id, false);
  toast('Won case study saved'); hubAPI.u2DealRoomPanel(root);
 });
};

/* ---------- Panel 2: Documents, NCNDA, LOI/ICPO/FCO, LC Checker, SGS/BV Booking (2, 3, 4, 5) ---------- */
hubAPI.u2DocsPanel = function(root){
 var deals = u2Deals();
 var selId = root.getAttribute('data-u2docdeal') || (deals[0] ? deals[0].u2id : '');
 var d = deals.filter(function(x){ return x.u2id === selId; })[0] || deals[0];
 var mandateUnlocked = !!(d && sharedGet('u2_mandate:' + d.u2id) && sharedGet('u2_mandate:' + d.u2id).signed);
 var sigText = ME === 'zeyad' ? DATA.signoff : ['Kind regards', me().name, 'AFRI-TITAN RESOURCES (PTY) LTD', me().email, 'afri-titan.co.za'].join('\n');

 var h = '<div class="note">One tap NCNDA sender, mandate gated LOI, ICPO and FCO builders, LC wording checker and SGS or Bureau Veritas booking note. All generated documents carry the AFRI-TITAN CONFIDENTIAL watermark.</div>';

 /* #2 One tap NCNDA sender */
 h += '<div class="card"><h3>One tap NCNDA sender</h3>' +
  '<div class="grid2"><input id="u2nco" value="' + esc(d ? d.counterparty : '') + '" placeholder="Counterparty registered name"><input id="u2nreg" placeholder="Company registration number"></div>' +
  '<div class="grid2" style="margin-top:6px"><input id="u2nsigner" placeholder="Signer full name and title"><input id="u2ncomm" value="' + esc(d ? (d.commodity || '') : '') + '" placeholder="Commodity"></div>' +
  '<div class="hubactions" style="margin-top:6px"><button type="button" class="btn small primary" id="u2ncgen">Generate NCNDA email and cover</button><button type="button" class="btn small" id="u2nccopy">Copy</button><button type="button" class="btn small" id="u2ncdl">Download watermarked file</button></div>' +
  '<textarea id="u2ncout" rows="5" style="margin-top:6px"></textarea></div>';

 /* #3 LOI, ICPO and FCO builders gated by signed mandate */
 h += '<div class="card"><h3>LOI, ICPO and FCO builders (mandate protected)</h3>' +
  '<select id="u2docdealsel">' + deals.map(function(x){
   var ok = !!(sharedGet('u2_mandate:' + x.u2id) && sharedGet('u2_mandate:' + x.u2id).signed);
   return '<option value="' + esc(x.u2id) + '"' + (d && x.u2id === d.u2id ? ' selected' : '') + '>' + esc(x.counterparty) + (ok ? ' (Mandate signed)' : ' (LOCKED, no mandate)') + '</option>';
  }).join('') + '</select>';
 if(!mandateUnlocked){
  h += '<div class="warnbox" style="margin-top:8px"><b>Locked by company rule:</b> No offer, LOI, ICPO or FCO may be issued without a signed written mandate. Tick "Signed written mandate on file" in the Deal Room first.</div>';
 }else{
  h += '<div class="grid2" style="margin-top:6px"><select id="u2doctype"><option value="LOI">Letter of Intent (LOI)</option><option value="ICPO">Irrevocable Corporate Purchase Order (ICPO)</option><option value="FCO">Full Corporate Offer (FCO)</option></select>' +
   '<input id="u2docqty" placeholder="Quantity and grade (for example 25,000 MT Chrome 40 to 42%)"></div>' +
   '<div class="grid2" style="margin-top:6px"><input id="u2docprice" placeholder="Price USD per MT and Incoterm (FOB or CIF)"><input id="u2docport" placeholder="Load or discharge port"></div>' +
   '<div class="hubactions" style="margin-top:6px"><button type="button" class="btn small primary" id="u2docgen">Build watermarked document</button><button type="button" class="btn small" id="u2doccopy">Copy</button><button type="button" class="btn small" id="u2docdl">Download</button></div>' +
   '<textarea id="u2docout" rows="6" style="margin-top:6px"></textarea>';
 }
 h += '</div>';

 /* #4 LC wording checker */
 h += '<div class="card"><h3>LC wording checker</h3>' +
  '<div class="note">Checks that the LC is irrevocable, at sight, payable to AFRI-TITAN RESOURCES (PTY) LTD, and has no prohibited terms.</div>' +
  '<textarea id="u2lcin" rows="4" placeholder="Paste draft LC wording here"></textarea>' +
  '<button type="button" class="btn small primary" id="u2lcchk" style="margin-top:6px">Check LC wording</button>' +
  '<div id="u2lcout" style="margin-top:8px"></div></div>';

 /* #5 SGS or Bureau Veritas booking note */
 h += '<div class="card"><h3>SGS or Bureau Veritas inspection booking note</h3>' +
  '<div class="grid2"><select id="u2inspag"><option value="SGS">SGS</option><option value="Bureau Veritas">Bureau Veritas</option></select>' +
  '<input id="u2inspcomm" value="' + esc(d ? (d.commodity || '') : '') + '" placeholder="Commodity and grade"></div>' +
  '<div class="grid2" style="margin-top:6px"><input id="u2inspqty" placeholder="Tonnage (for example 10,000 MT)"><input id="u2inspport" placeholder="Port or mine location"></div>' +
  '<div class="grid2" style="margin-top:6px"><input type="date" id="u2inspdate" value="' + todayStr() + '"><input id="u2inspspec" placeholder="Required tests (for example moisture, grade, sizing)"></div>' +
  '<div class="hubactions" style="margin-top:6px"><button type="button" class="btn small primary" id="u2inspgen">Build booking note</button><button type="button" class="btn small" id="u2inspcopy">Copy</button></div>' +
  '<textarea id="u2inspout" rows="5" style="margin-top:6px"></textarea></div>';

 root.innerHTML = h;

 byId('u2docdealsel').addEventListener('change', function(){ root.setAttribute('data-u2docdeal', this.value); hubAPI.u2DocsPanel(root); });

 byId('u2ncgen').addEventListener('click', function(){
  var co = (byId('u2nco').value || 'Counterparty').trim();
  var reg = (byId('u2nreg').value || '[Registration number]').trim();
  var sgn = (byId('u2nsigner').value || '[Authorised signer]').trim();
  var cm = (byId('u2ncomm').value || 'commodities').trim();
  byId('u2ncout').value = '=== AFRI-TITAN CONFIDENTIAL ===\nDate: ' + todayStr() + '\nMutual NCNDA Cover and Request\n\nCounterparty: ' + co + ' (Reg: ' + reg + ')\nAuthorised signer: ' + sgn + '\nCommodity: ' + cm + '\n\nDear ' + co + ' team,\n\nBefore sharing any buyer or seller names, prices or documents, please complete and sign our mutual NCNDA. Payment on any agreed transaction is strictly by irrevocable letter of credit at sight payable to AFRI-TITAN RESOURCES (PTY) LTD with SGS or Bureau Veritas inspection. We never pay or request upfront fees.\n\n' + sigText;
 });
 byId('u2nccopy').addEventListener('click', function(){ copyText(byId('u2ncout').value); });
 byId('u2ncdl').addEventListener('click', function(){
  var txt = byId('u2ncout').value; if(!txt){ toast('Generate the NCNDA first'); return; }
  download('AFRI-TITAN-CONFIDENTIAL-NCNDA-' + todayStr() + '.txt', txt, 'text/plain');
 });

 if(mandateUnlocked){
  byId('u2docgen').addEventListener('click', function(){
   var tp = byId('u2doctype').value;
   var qty = (byId('u2docqty').value || '[Quantity and grade]').trim();
   var pr = (byId('u2docprice').value || '[Price and Incoterm]').trim();
   var pt = (byId('u2docport').value || '[Port]').trim();
   var isPrec = /gold|platinum|palladium|rhodium|pgm/i.test(qty + ' ' + (d ? d.commodity : ''));
   byId('u2docout').value = '=== AFRI-TITAN CONFIDENTIAL ===\n' + tp + ' DRAFT (Signed written mandate verified on file)\nDate: ' + todayStr() + '\nCounterparty: ' + (d ? d.counterparty : '') + '\nCommodity and quantity: ' + qty + '\nPrice and term: ' + pr + '\nPort: ' + pt + '\nPayment: Irrevocable Letter of Credit at sight, payable to AFRI-TITAN RESOURCES (PTY) LTD only. No upfront fees, deposits, guarantees or escrow.\nInspection: SGS or Bureau Veritas at loading port.' + (isPrec ? '\nNote: For gold and PGM, AFRI-TITAN acts as introducer only.' : '') + '\n\n' + sigText;
  });
  byId('u2doccopy').addEventListener('click', function(){ copyText(byId('u2docout').value); });
  byId('u2docdl').addEventListener('click', function(){
   var txt = byId('u2docout').value; if(!txt){ toast('Build the document first'); return; }
   download('AFRI-TITAN-CONFIDENTIAL-' + byId('u2doctype').value + '-' + todayStr() + '.txt', txt, 'text/plain');
  });
 }

 byId('u2lcchk').addEventListener('click', function(){
  var txt = (byId('u2lcin').value || '').toLowerCase();
  if(!txt.trim()){ toast('Paste LC wording first'); return; }
  var issues = [], passes = [];
  if(txt.indexOf('irrevocable') >= 0) passes.push('Irrevocable confirmed'); else issues.push('Missing word: irrevocable');
  if(txt.indexOf('at sight') >= 0) passes.push('At sight confirmed'); else issues.push('Missing payment timing: at sight');
  if(txt.indexOf('afri-titan resources') >= 0) passes.push('Payable to AFRI-TITAN RESOURCES (PTY) LTD'); else issues.push('Beneficiary must be AFRI-TITAN RESOURCES (PTY) LTD');
  ['revocable','usance','deferred','personal account','upfront','deposit','escrow','advance payment','cash transfer','bank transfer'].forEach(function(bad){
   if(txt.indexOf(bad) >= 0) issues.push('RED FLAG term found: ' + bad);
  });
  byId('u2lcout').innerHTML = (issues.length
   ? '<div class="warnbox"><b>Fix before accepting (' + issues.length + '):</b><ul>' + issues.map(function(i){ return '<li>' + esc(i) + '</li>'; }).join('') + '</ul></div>'
   : '<div class="infobox"><b>LC wording passes core AFRI-TITAN checks.</b></div>') +
   (passes.length ? '<div class="note">Passed: ' + esc(passes.join(' | ')) + '</div>' : '');
 });

 byId('u2inspgen').addEventListener('click', function(){
  var ag = byId('u2inspag').value;
  var cm = (byId('u2inspcomm').value || 'Commodity').trim();
  var qt = (byId('u2inspqty').value || '[Tonnage]').trim();
  var pt = (byId('u2inspport').value || '[Port or mine]').trim();
  var dt = byId('u2inspdate').value || todayStr();
  var sp = (byId('u2inspspec').value || 'Standard weight, moisture and chemical grade analysis').trim();
  if(d) sharedSet('u2_insp:' + d.u2id, 'u2_insp', {agency:ag, date:dt}, d.u2id, false);
  byId('u2inspout').value = '=== AFRI-TITAN CONFIDENTIAL ===\nINSPECTION BOOKING NOTE (' + ag + ')\nDate: ' + todayStr() + '\nInspector: ' + ag + ' (approved agency)\nCommodity: ' + cm + '\nTonnage: ' + qt + '\nLocation: ' + pt + '\nTarget inspection date: ' + dt + '\nScope: ' + sp + '\nCertificate required: Weight, quality and moisture certificate for irrevocable LC at sight presentation.\n\n' + sigText;
 });
 byId('u2inspcopy').addEventListener('click', function(){ copyText(byId('u2inspout').value); });
};

/* ---------- Panel 3: Pricing, Margin, Counter Offer, Commission Split, Shipping, Ports, Incoterms, Currency (8, 13, 14, 15, 16, 17, 18) ---------- */
hubAPI.u2CalcPanel = function(root){
 var h = '<div class="note">Counter offer helper, margin calculator, commission split sheet, FOB and CIF shipping estimator, port picker, Incoterm explainer and USD, ZAR, EUR and CNY converter.</div>';

 /* #13 Counter offer helper + #18 Margin calculator */
 h += '<div class="card"><h3>Counter offer helper and margin calculator</h3>' +
  '<div class="grid2"><label>Buy price (USD/MT)<input type="number" id="u2buy" value="120" step="0.5"></label>' +
  '<label>Target sell price (USD/MT)<input type="number" id="u2sell" value="155" step="0.5"></label>' +
  '<label>Tonnage (MT)<input type="number" id="u2mt" value="10000" step="100"></label>' +
  '<label>Inland and port costs (USD/MT)<input type="number" id="u2portc" value="12" step="0.5"></label>' +
  '<label>Ocean freight and insurance (USD/MT)<input type="number" id="u2ocean" value="10" step="0.5"></label>' +
  '<label>SGS or BV and LC fees (USD/MT)<input type="number" id="u2fees" value="3" step="0.25"></label></div>' +
  '<button type="button" class="btn small primary" id="u2calcbtn" style="margin-top:8px">Calculate margin and counter offer</button>' +
  '<div id="u2calcout" style="margin-top:8px"></div></div>';

 /* #8 Commission split sheet */
 h += '<div class="card"><h3>Commission split sheet</h3>' +
  '<div class="note">Paid only after cleared funds from irrevocable LC at sight. Never pay upfront commissions.</div>' +
  '<div class="grid2"><label>Total commission pool (USD)<input type="number" id="u2cpool" value="50000"></label>' +
  '<label>USD to ZAR rate<input type="number" id="u2czar" value="18.20" step="0.05"></label></div>' +
  '<div class="grid2" style="margin-top:6px"><label>AFRI-TITAN share (%)<input type="number" id="u2cs1" value="50"></label>' +
  '<label>Buyer side share (%)<input type="number" id="u2cs2" value="25"></label>' +
  '<label>Seller side share (%)<input type="number" id="u2cs3" value="25"></label>' +
  '<label>Other party share (%)<input type="number" id="u2cs4" value="0"></label></div>' +
  '<button type="button" class="btn small primary" id="u2csbtn" style="margin-top:6px">Calculate split</button>' +
  '<div id="u2csout" style="margin-top:8px"></div></div>';

 /* #14 FOB and CIF shipping estimator + #15 Port picker */
 h += '<div class="card"><h3>FOB and CIF shipping cost estimator and port picker</h3>' +
  '<div class="note">Estimates use your entered rates (placeholder defaults shown; replace with live carrier quotes).</div>' +
  '<div class="grid2"><select id="u2loadp">' + PORTS.filter(function(p){ return p.region.indexOf('Africa') >= 0; }).map(function(p){ return '<option>' + esc(p.name + ' (' + p.country + ')') + '</option>'; }).join('') + '</select>' +
  '<select id="u2discp">' + PORTS.filter(function(p){ return p.region.indexOf('Africa') < 0; }).map(function(p){ return '<option>' + esc(p.name + ' (' + p.country + ')') + '</option>'; }).join('') + '</select></div>' +
  '<div class="grid2" style="margin-top:6px"><label>Tonnage (MT)<input type="number" id="u2smt" value="25000"></label>' +
  '<label>Mine to port haulage (USD/MT)<input type="number" id="u2shaul" value="22"></label>' +
  '<label>Port handling and loading (USD/MT)<input type="number" id="u2shand" value="8"></label>' +
  '<label>Ocean freight (USD/MT)<input type="number" id="u2socean" value="26"></label>' +
  '<label>Cargo value (USD/MT for insurance)<input type="number" id="u2sval" value="150"></label>' +
  '<label>SGS or BV inspection (USD total)<input type="number" id="u2sinsp" value="3500"></label></div>' +
  '<button type="button" class="btn small primary" id="u2shipbtn" style="margin-top:6px">Estimate FOB and CIF</button>' +
  '<div id="u2shipout" style="margin-top:8px"></div>' +
  '<details style="margin-top:8px"><summary>Port reference directory (' + PORTS.length + ' African and Asian ports)</summary>' +
  '<table class="mini" style="margin-top:6px"><thead><tr><th>Port</th><th>Country</th><th>Main commodities</th><th>Notes</th></tr></thead><tbody>' +
  PORTS.map(function(p){ return '<tr><td><b>' + esc(p.name) + '</b></td><td>' + esc(p.country) + '</td><td>' + esc(p.commodities) + '</td><td>' + esc(p.notes) + '</td></tr>'; }).join('') +
  '</tbody></table></details></div>';

 /* #16 Incoterm explainer */
 h += '<div class="card"><h3>Incoterm explainer</h3>' +
  '<div class="hubactions">' + Object.keys(INCOTERMS).map(function(k){ return '<button type="button" class="btn small" data-u2inc="' + k + '">' + k + '</button>'; }).join('') + '</div>' +
  '<div id="u2incout" class="infobox" style="margin-top:8px">Tap any Incoterm above to see who pays what and where risk moves.</div></div>';

 /* #17 USD, ZAR, EUR and CNY converter */
 h += '<div class="card"><h3>Currency converter (USD, ZAR, EUR and CNY)</h3>' +
  '<div class="grid2"><input type="number" id="u2fxamt" value="100000" step="100">' +
  '<select id="u2fxfrom"><option value="USD">USD</option><option value="ZAR">ZAR</option><option value="EUR">EUR</option><option value="CNY">CNY</option></select></div>' +
  '<div class="hubactions" style="margin-top:6px"><button type="button" class="btn small primary" id="u2fxcalc">Convert</button><button type="button" class="btn small" id="u2fxrefresh">Refresh free live rates</button></div>' +
  '<div id="u2fxout" style="margin-top:8px"></div></div>';

 root.innerHTML = h;

 function runCalc(){
  var buy = num(byId('u2buy').value), sell = num(byId('u2sell').value), mt = Math.max(1, num(byId('u2mt').value));
  var cost = buy + num(byId('u2portc').value) + num(byId('u2ocean').value) + num(byId('u2fees').value);
  var profitMt = sell - cost, totalProfit = profitMt * mt;
  var marginPct = sell > 0 ? (profitMt / sell * 100) : 0;
  var walkAway = cost * 1.03;
  var floorPrice = cost * 1.06;
  var recOffer = Math.max(sell, cost * 1.12);
  byId('u2calcout').innerHTML = '<div class="infobox"><b>All in cost:</b> USD ' + fmt(cost, 2) + '/MT<br>' +
   '<b>Net profit:</b> USD ' + fmt(profitMt, 2) + '/MT | Total: <b>USD ' + fmt(totalProfit, 0) + '</b> (' + fmt(marginPct, 1) + '% margin)<br>' +
   '<b>Recommended counter offer:</b> USD ' + fmt(recOffer, 2) + '/MT | <b>Floor price:</b> USD ' + fmt(floorPrice, 2) + '/MT | <b>Walk away price:</b> USD ' + fmt(walkAway, 2) + '/MT</div>';
 }
 byId('u2calcbtn').addEventListener('click', runCalc);
 runCalc();

 byId('u2csbtn').addEventListener('click', function(){
  var pool = num(byId('u2cpool').value), rate = num(byId('u2czar').value) || 18.2;
  var s1 = num(byId('u2cs1').value), s2 = num(byId('u2cs2').value), s3 = num(byId('u2cs3').value), s4 = num(byId('u2cs4').value);
  var sum = s1 + s2 + s3 + s4;
  var rows = [['AFRI-TITAN', s1], ['Buyer side', s2], ['Seller side', s3], ['Other party', s4]].filter(function(r){ return r[1] > 0; });
  byId('u2csout').innerHTML = (Math.abs(sum - 100) > 0.01 ? '<div class="warnbox">Total percentage is ' + fmt(sum, 1) + '%. It must equal 100%.</div>' : '') +
   '<table class="mini"><thead><tr><th>Party</th><th>Share</th><th>USD</th><th>ZAR</th></tr></thead><tbody>' +
   rows.map(function(r){ var u = pool * r[1] / 100; return '<tr><td>' + esc(r[0]) + '</td><td>' + fmt(r[1], 1) + '%</td><td>USD ' + fmt(u, 2) + '</td><td>ZAR ' + fmt(u * rate, 2) + '</td></tr>'; }).join('') +
   '</tbody></table>';
 });

 byId('u2shipbtn').addEventListener('click', function(){
  var mt = Math.max(1, num(byId('u2smt').value));
  var haul = num(byId('u2shaul').value), hand = num(byId('u2shand').value), oc = num(byId('u2socean').value);
  var val = num(byId('u2sval').value), insp = num(byId('u2sinsp').value);
  var insMt = val * 0.002;
  var fobMt = haul + hand + (insp / mt);
  var cifMt = fobMt + oc + insMt;
  byId('u2shipout').innerHTML = '<div class="infobox"><b>Route:</b> ' + esc(byId('u2loadp').value) + ' to ' + esc(byId('u2discp').value) + '<br>' +
   '<b>FOB logistics estimate:</b> USD ' + fmt(fobMt, 2) + '/MT (Total USD ' + fmt(fobMt * mt, 0) + ')<br>' +
   '<b>CIF logistics estimate (includes 0.2% insurance):</b> USD ' + fmt(cifMt, 2) + '/MT (Total USD ' + fmt(cifMt * mt, 0) + ')</div>';
 });

 Array.from(root.querySelectorAll('[data-u2inc]')).forEach(function(b){
  b.addEventListener('click', function(){
   var k = b.getAttribute('data-u2inc'), x = INCOTERMS[k];
   byId('u2incout').innerHTML = '<b>' + k + ' (' + esc(x.title) + ')</b><br><b>Seller:</b> ' + esc(x.seller) + '<br><b>Buyer:</b> ' + esc(x.buyer) + '<br><b>Risk:</b> ' + esc(x.risk) + '<br><b>AFRI-TITAN note:</b> ' + esc(x.tip);
  });
 });

 var fxRates = {USD:1, ZAR:18.2, EUR:0.92, CNY:7.25, source:'Fallback reference rates (click Refresh for live free rates)', date:todayStr()};
 try { var cachedFx = JSON.parse(localStorage.getItem('afriFxCache.v1') || 'null'); if(cachedFx && cachedFx.ZAR) fxRates = cachedFx; } catch(e){}
 function renderFx(){
  var amt = num(byId('u2fxamt').value), from = byId('u2fxfrom').value;
  var usd = amt / (fxRates[from] || 1);
  byId('u2fxout').innerHTML = '<div class="infobox"><b>' + fmt(amt, 2) + ' ' + from + '</b> = ' +
   ['USD','ZAR','EUR','CNY'].map(function(c){ return '<b>' + c + ' ' + fmt(usd * (fxRates[c] || 1), 2) + '</b>'; }).join(' | ') +
   '<div class="note" style="margin-top:4px">Source: ' + esc(fxRates.source) + ' (' + esc(fxRates.date) + ')</div></div>';
 }
 byId('u2fxcalc').addEventListener('click', renderFx);
 byId('u2fxrefresh').addEventListener('click', function(){
  fetch('https://open.er-api.com/v6/latest/USD').then(function(r){ return r.json(); }).then(function(d){
   if(d && d.rates && d.rates.ZAR){
    fxRates = {USD:1, ZAR:d.rates.ZAR, EUR:d.rates.EUR, CNY:d.rates.CNY, source:'ExchangeRate API (free open feed)', date:(d.time_last_update_utc || todayStr()).slice(0, 16)};
    try { localStorage.setItem('afriFxCache.v1', JSON.stringify(fxRates)); } catch(e){}
    renderFx(); toast('Live rates updated');
   }
  }).catch(function(){ toast('Offline. Showing saved reference rates.'); });
 });
 renderFx();
};
})();

}};})();
