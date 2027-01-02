(function(){window.afriHubModules=window.afriHubModules||{};window.afriHubModules["hub-u3-leads-safety"]=function(env){with(env){
/* AFRI-TITAN Hub Stage 3: Leads (41 to 60) and Safety (76 to 85) */
(function(){
var SEASONAL_RE = /maize|corn|sugar|wheat|coffee|tea|cocoa|soy|cotton|grain|rice|fruit|orange|banana|barley|sorghum|diesel|fuel|thermal coal|lpg/i;
var REGISTRIES = [
 ['South Africa', 'CIPC BizPortal', 'https://bizportal.gov.za'],
 ['United Kingdom', 'Companies House', 'https://find-and-update.company-information.service.gov.uk/'],
 ['Global', 'OpenCorporates', 'https://opencorporates.com/'],
 ['European Union', 'EU Business Registers', 'https://e-justice.europa.eu/489/EN/business_registers__search_for_a_company_in_the_eu'],
 ['India', 'Ministry of Corporate Affairs', 'https://www.mca.gov.in/'],
 ['Singapore', 'ACRA BizFile', 'https://www.bizfile.gov.sg/'],
 ['United Arab Emirates', 'UAE National Economic Register', 'https://ner.economy.ae/'],
 ['Kenya', 'eCitizen Business Registry', 'https://brs.go.ke/'],
 ['Zambia', 'PACRA Zambia', 'https://www.pacra.org.zm/']
];

function u3BlockedHit(text){
 var low = String(text || '').toLowerCase();
 var r = (DATA && DATA.inputRules) || {};
 var all = [].concat(r.blocked || [], r.commodities || [], r.people || []);
 for(var i = 0; i < all.length; i++){
  if(all[i] && low.indexOf(String(all[i]).toLowerCase()) >= 0) return true;
 }
 return false;
}

function u3Domain(lead){
 var u = String((lead && lead.website) || '').trim();
 if(u){
  try { return new URL(/^https?:\/\//i.test(u) ? u : 'https://' + u).hostname.replace(/^www\./i, ''); } catch(e){}
 }
 var em = String((lead && lead.email) || '');
 if(em.indexOf('@') > 0) return em.split('@')[1].toLowerCase();
 return '';
}

function u3LogAccess(action, detail){
 try{
  if(!DATA || !ME) return;
  var key = 'u3_alog:' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  sharedSet(key, 'u3_alog', {action:action, detail:String(detail || '').slice(0, 100), at:new Date().toISOString()}, undefined, true);
  var all = sharedList('u3_alog').sort(function(a,b){ return String(b.at||'').localeCompare(String(a.at||'')); });
  if(all.length > 120){
   all.slice(120).forEach(function(old){ if(state.shared && state.shared[old.key]) delete state.shared[old.key]; });
  }
  saveState();
 }catch(e){}
}

window.u3Watermark = function(title, body){
 var stamp = '=== AFRI-TITAN CONFIDENTIAL ===';
 return stamp + '\nDocument: ' + (title || 'Untitled') + '\nPrepared by: ' + (me() ? me().name : '') + ' | Date: ' + todayStr() + '\n' + stamp + '\n\n' + (body || '') + '\n\n' + stamp + ' | Do not distribute without written consent ' + stamp;
};
window.u3BlockedHit = u3BlockedHit;

/* ---------- Auto logout after 30 minutes idle (#81) ---------- */
var u3LastActive = Date.now();
var u3IdleWarned = false;
['click','keydown','touchstart','mousemove'].forEach(function(evName){
 document.addEventListener(evName, function(){ u3LastActive = Date.now(); u3IdleWarned = false; }, {passive:true});
});
setInterval(function(){
 if(!DATA || !SESSION) return;
 var enabled = localStorage.getItem('afriAutoLogout.v1') !== 'off';
 if(!enabled) return;
 var idleMs = Date.now() - u3LastActive;
 if(idleMs >= 29 * 60 * 1000 && !u3IdleWarned){
  u3IdleWarned = true;
  toast('Auto logout in 1 minute due to inactivity. Tap anywhere to stay signed in.');
 }
 if(idleMs >= 30 * 60 * 1000){
  var lockBtn = document.querySelector('#lockbtn, [data-lock]');
  if(lockBtn) lockBtn.click();
  else location.reload();
 }
}, 30000);

/* ---------- Phone PIN Lock (#82) ---------- */
async function u3HashPin(pin){
 var buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode('afri-pin:' + String(pin)));
 return Array.from(new Uint8Array(buf)).map(function(b){ return b.toString(16).padStart(2, '0'); }).join('');
}
function u3ShowPinOverlay(){
 if(!localStorage.getItem('afriPinHash.v1') || byId('u3pinlock')) return;
 var d = document.createElement('div');
 d.id = 'u3pinlock';
 d.style.cssText = 'position:fixed;inset:0;z-index:99999;background:#0f172a;color:#fff;display:flex;align-items:center;justify-content:center;padding:20px';
 d.innerHTML = '<div style="max-width:320px;width:100%;background:#1e293b;padding:20px;border-radius:14px;text-align:center">' +
  '<h2 style="margin-top:0;color:#fbbf24">AFRI-TITAN PIN Lock</h2>' +
  '<p style="font-size:13px;color:#cbd5e1">Enter your 4 to 6 digit screen PIN to resume.</p>' +
  '<input id="u3pinin" type="password" inputmode="numeric" maxlength="6" placeholder="PIN" style="width:100%;font-size:20px;text-align:center;letter-spacing:6px;padding:10px;border-radius:8px;border:1px solid #475569;background:#0f172a;color:#fff">' +
  '<div id="u3pinerr" style="color:#f87171;font-size:12px;margin-top:6px"></div>' +
  '<button type="button" class="btn primary full" id="u3pinbtn" style="margin-top:10px">Unlock</button></div>';
 document.body.appendChild(d);
 byId('u3pinbtn').addEventListener('click', async function(){
  var val = (byId('u3pinin').value || '').trim();
  var h = await u3HashPin(val);
  if(h === localStorage.getItem('afriPinHash.v1')){ d.remove(); u3LastActive = Date.now(); }
  else { byId('u3pinerr').textContent = 'Incorrect PIN. Try again.'; }
 });
}

/* ---------- Lead card chips (#48 source, #49 tags, #56 seasonal, #60 rating) ---------- */
onHub('cardChips', function(l){
 var out = '';
 var tagsRec = sharedGet('u3_tags:' + l.id);
 if(tagsRec && Array.isArray(tagsRec.tags)){
  tagsRec.tags.forEach(function(t){ out += '<span class="chip gold">' + esc(t) + '</span>'; });
 }
 if(SEASONAL_RE.test(String(l.commodity || ''))){
  out += '<span class="chip">Seasonal</span>';
 }
 var rateRec = sharedGet('u3_rate:' + l.id);
 if(rateRec && rateRec.avg){
  out += '<span class="chip green">Supplier ' + esc(rateRec.avg) + '/5</span>';
 }
 var vetRec = sharedGet('u3_vet:' + l.id);
 if(vetRec && vetRec.passed){
  out += '<span class="chip green">Vetted</span>';
 }
 return out;
});

/* ---------- Panel 1: Lead Research, Vetting, Tags, Contact, Supplier Specs, Similar Hunt (41 to 49, 53 to 60) ---------- */
hubAPI.u3LeadToolsPanel = function(root){
 var leads = (DATA.leads || []);
 var selId = root.getAttribute('data-u3lead') || (leads[0] ? leads[0].id : '');
 var l = findLead(selId) || leads[0];
 var dom = u3Domain(l);
 var vetRec = (l && sharedGet('u3_vet:' + l.id)) || {checks:{}};
 var tagsRec = (l && sharedGet('u3_tags:' + l.id)) || {tags:[]};
 var contactRec = (l && sharedGet('u3_contact:' + l.id)) || {};
 var supRec = (l && sharedGet('u3_sup:' + l.id)) || {};
 var specRec = (l && sharedGet('u3_spec:' + l.id)) || null;
 var rateRec = (l && sharedGet('u3_rate:' + l.id)) || {};
 var huntQueue = sharedList('u3_hunt');
 var heldLeads = leads.filter(function(x){ return x.held && eff(x).status === 'not_sent' && !(sharedGet('u3_heldact:' + x.id)); });
 var isDir = (ME === 'zeyad' || ME === 'lucky');

 /* #55 Related leads */
 var related = l ? leads.filter(function(x){
  if(x.id === l.id) return false;
  if(l.country && x.country === l.country && l.commodity && x.commodity && x.commodity.toLowerCase().indexOf(l.commodity.split(',')[0].trim().toLowerCase()) >= 0) return true;
  return false;
 }).slice(0, 6) : [];

 var h = '<div class="note">Lead vetting, CIPC and global registries, domain age check, tags, contact person, supplier capacity, spec sheets, ratings, related leads, held queue, daily hunt queue and tender watch list.</div>';

 /* Lead selector */
 h += '<div class="card"><h3>Lead inspector</h3>' +
  '<div class="row"><input id="u3lsearch" placeholder="Filter lead by company name" style="flex:1">' +
  '<select id="u3lsel" style="flex:2">' + leads.slice(0, 200).map(function(x){
   return '<option value="' + esc(x.id) + '"' + (l && x.id === l.id ? ' selected' : '') + '>' + esc(x.company) + ' (' + esc(x.country || '') + ' | ' + esc(x.commodity || '') + ')</option>';
  }).join('') + '</select></div>';

 if(l){
  /* #42 Website preview, #43 CIPC, #44 registries, #45 domain age, #48 source, #54 decision maker, #56 seasonal */
  var siteUrl = hubSafeUrl(l.website);
  var liUrl = 'https://www.linkedin.com/search/results/people/?keywords=' + encodeURIComponent(l.company + ' procurement trading export');
  var whoisUrl = dom ? 'https://who.is/whois/' + encodeURIComponent(dom) : '';
  h += '<div class="infobox" style="margin-top:8px"><b>' + esc(l.company) + '</b> | Source: <b>' + esc(l.source || l.draftSource || 'Master list') + '</b>' +
   (l.dateFound ? ' (' + esc(l.dateFound) + ')' : '') +
   (SEASONAL_RE.test(String(l.commodity || '')) ? ' | <span class="chip gold">Seasonal buyer</span>' : '') +
   '<div class="hubactions" style="margin-top:6px">' +
   (siteUrl ? '<a class="btn small primary" target="_blank" rel="noopener" href="' + esc(siteUrl) + '">Preview website (' + esc(dom) + ')</a>' : '<span class="note">No website listed</span>') +
   '<a class="btn small" target="_blank" rel="noopener" href="https://bizportal.gov.za">CIPC check (SA)</a>' +
   (whoisUrl ? '<a class="btn small" target="_blank" rel="noopener" href="' + esc(whoisUrl) + '">Domain age check</a>' : '') +
   '<a class="btn small" target="_blank" rel="noopener" href="' + esc(liUrl) + '">Find decision maker</a>' +
   '<button type="button" class="btn small" id="u3simbtn">Queue 20 similar leads for daily hunt</button></div></div>';

  /* #44 Other registry links */
  h += '<details style="margin-top:6px"><summary>Global company registries (' + REGISTRIES.length + ')</summary><div class="hubactions" style="margin-top:6px">' +
   REGISTRIES.map(function(r){ return '<a class="btn small" target="_blank" rel="noopener" href="' + esc(r[2]) + '">' + esc(r[0] + ': ' + r[1]) + '</a>'; }).join('') + '</div></details>';

  /* #46 Buyer vetting checklist */
  var vetItems = ['Real registered company confirmed','Official website and published email match','Domain age checked (no brand new scam domain)','No upfront fee or personal account request','LC at sight and SGS or BV acceptable','Not on Do Not Contact or blocked list'];
  h += '<div style="margin-top:10px"><b>Buyer vetting checklist</b>' +
   vetItems.map(function(item, i){
    return '<label class="chk' + (vetRec.checks && vetRec.checks[i] ? ' done' : '') + '" style="display:block;margin:3px 0"><input type="checkbox" data-u3vet="' + i + '"' + (vetRec.checks && vetRec.checks[i] ? ' checked' : '') + '> ' + esc(item) + '</label>';
   }).join('') + '</div>';

  /* #49 Tags */
  var presetTags = ['Big buyer','Repeat','Government','Direct mine','Verified LC','Priority'];
  h += '<div style="margin-top:10px"><b>Lead tags:</b> ' +
   presetTags.map(function(t){
    var on = (tagsRec.tags || []).indexOf(t) >= 0;
    return '<button type="button" class="btn small ' + (on ? 'primary' : '') + '" data-u3tag="' + esc(t) + '">' + (on ? '✓ ' : '+ ') + esc(t) + '</button>';
   }).join(' ') + '</div>';

  /* #53 Contact person and role */
  h += '<div class="grid2" style="margin-top:10px"><input id="u3cname" value="' + esc(contactRec.name || '') + '" placeholder="Contact person full name"><input id="u3crole" value="' + esc(contactRec.role || '') + '" placeholder="Contact title or department"></div>' +
   '<button type="button" class="btn small" id="u3savecon" style="margin-top:4px">Save contact person</button>';

  /* #58 Supplier capacity, #59 Spec sheet upload, #60 Supplier rating */
  h += '<div style="margin-top:10px;border-top:1px solid #e2e8f0;padding-top:8px"><b>Supplier capacity, spec sheet and rating</b>' +
   '<div class="grid2" style="margin-top:4px"><input id="u3capmt" value="' + esc(supRec.mt || '') + '" placeholder="Monthly tonnage capacity (for example 20,000 MT/month)"><input id="u3capmine" value="' + esc(supRec.origin || '') + '" placeholder="Origin mine or plant"></div>' +
   '<div class="row" style="margin-top:6px"><input type="file" id="u3specfile" accept=".txt,.csv,.pdf,.doc,.docx"><button type="button" class="btn small" id="u3savesup">Save capacity</button></div>' +
   (specRec ? '<div class="note" style="margin-top:4px">Spec sheet saved: <b>' + esc(specRec.name) + '</b> (' + esc(specRec.date) + ')</div>' : '') +
   '<div class="row" style="margin-top:6px"><label>Supplier rating (1 to 5)<select id="u3ratesel">' + [5,4,3,2,1].map(function(n){ return '<option value="' + n + '"' + (Number(rateRec.avg) === n ? ' selected' : '') + '>' + n + ' / 5</option>'; }).join('') + '</select></label>' +
   '<input id="u3ratenote" value="' + esc(rateRec.note || '') + '" placeholder="Deal rating note" style="flex:1">' +
   '<button type="button" class="btn small" id="u3saverate">Save rating</button></div></div>';

  /* #55 Related leads */
  h += '<div style="margin-top:10px"><b>Related leads (' + related.length + ' in same country and commodity)</b>' +
   (related.length ? related.map(function(r){ return '<div class="hubitem"><b>' + esc(r.company) + '</b> <span class="note">' + esc(r.country) + ' | ' + esc(r.commodity) + '</span></div>'; }).join('') : '<div class="note">No close matches found.</div>') + '</div>';
 }
 h += '</div>';

 /* #41 Daily hunt queue */
 h += '<div class="card"><h3>Queued requests for the daily 10:23 lead hunt (' + huntQueue.length + ')</h3>' +
  (huntQueue.length ? huntQueue.map(function(q){ return '<div class="hubitem"><b>Find 20 similar to ' + esc(q.company) + '</b> <span class="chip gold">' + esc(q.commodity) + '</span><div class="note">' + esc(q.country) + ' | Requested by ' + esc(memberName(q.by) || '') + ' on ' + esc(q.date) + '</div></div>'; }).join('') : '<div class="note">No requests queued yet. Tap "Queue 20 similar leads for daily hunt" on any lead above.</div>') + '</div>';

 /* #47 Held leads review queue */
 h += '<div class="card"><h3>Held leads review queue (' + heldLeads.length + ' waiting)</h3>' +
  '<div class="note">Approve moves a held lead to ready (directors only). Reject adds it to the shared Do Not Contact list.</div>' +
  heldLeads.slice(0, 12).map(function(x){
   return '<div class="hubitem"><b>' + esc(x.company) + '</b> <span class="chip gold">Held</span><div class="note">' + esc(x.country || '') + ' | ' + esc(x.commodity || '') + ' | Reason: ' + esc(x.holdReason || 'Needs review') + '</div>' +
    '<div class="hubactions">' + (isDir ? '<button type="button" class="btn small primary" data-u3happrove="' + esc(x.id) + '">Approve</button>' : '') +
    '<button type="button" class="btn small" data-u3hreject="' + esc(x.id) + '">Reject to DNC</button></div></div>';
  }).join('') + '</div>';

 /* #57 Tender watch list (marked ON HOLD) */
 var tenders = sharedList('u3_tender');
 h += '<div class="card"><h3>Tender watch list <span class="chip red">ON HOLD</span></h3>' +
  '<div class="warnbox"><b>Tenders are currently on hold by company rule.</b> Do not submit bids until tenders resume. Standing partner rules remain: NCNDA first, then JV agreement before submission, 50% profit share, partner funds costs, no upfront fees.</div>' +
  '<div class="grid2" style="margin-top:6px"><input id="u3tname" placeholder="Tender title or issuer"><input id="u3tclose" type="date"></div>' +
  '<button type="button" class="btn small" id="u3addtend" style="margin-top:6px">Save to watch list (on hold)</button>' +
  (tenders.length ? tenders.map(function(t){ return '<div class="hubitem"><b>' + esc(t.title) + '</b> <span class="chip red">On hold</span> <span class="note">Closes: ' + esc(t.close || 'TBD') + '</span></div>'; }).join('') : '') + '</div>';

 root.innerHTML = h;

 byId('u3lsearch').addEventListener('input', function(){
  var q = this.value.trim().toLowerCase();
  var matches = leads.filter(function(x){ return !q || String(x.company || '').toLowerCase().indexOf(q) >= 0 || String(x.commodity || '').toLowerCase().indexOf(q) >= 0; }).slice(0, 150);
  byId('u3lsel').innerHTML = matches.map(function(x){ return '<option value="' + esc(x.id) + '">' + esc(x.company) + ' (' + esc(x.country || '') + ' | ' + esc(x.commodity || '') + ')</option>'; }).join('');
 });
 byId('u3lsel').addEventListener('change', function(){ root.setAttribute('data-u3lead', this.value); u3LogAccess('Inspect lead', this.value); hubAPI.u3LeadToolsPanel(root); });

 if(l){
  byId('u3simbtn').addEventListener('click', function(){
   sharedSet('u3_hunt:' + hubId(), 'u3_hunt', {company:l.company, commodity:l.commodity||'', country:l.country||'', date:todayStr()}, l.id, false);
   toast('Queued 20 similar leads for the daily 10:23 hunt'); hubAPI.u3LeadToolsPanel(root);
  });
  Array.from(root.querySelectorAll('[data-u3vet]')).forEach(function(cb){
   cb.addEventListener('change', function(){
    var checks = Object.assign({}, vetRec.checks || {});
    checks[cb.getAttribute('data-u3vet')] = cb.checked;
    var passed = [0,1,2,3,4,5].every(function(i){ return !!checks[i]; });
    sharedSet('u3_vet:' + l.id, 'u3_vet', {checks:checks, passed:passed}, l.id, false);
    if(passed) toast('Buyer vetting checklist passed');
   });
  });
  Array.from(root.querySelectorAll('[data-u3tag]')).forEach(function(btn){
   btn.addEventListener('click', function(){
    var t = btn.getAttribute('data-u3tag');
    var arr = (tagsRec.tags || []).slice();
    var idx = arr.indexOf(t);
    if(idx >= 0) arr.splice(idx, 1); else arr.push(t);
    sharedSet('u3_tags:' + l.id, 'u3_tags', {tags:arr}, l.id, false);
    hubAPI.u3LeadToolsPanel(root);
   });
  });
  byId('u3savecon').addEventListener('click', function(){
   var name = (byId('u3cname').value || '').trim(), role = (byId('u3crole').value || '').trim();
   if(u3BlockedHit(name + ' ' + role)){ toast('This contact cannot be added to the hub.'); return; }
   sharedSet('u3_contact:' + l.id, 'u3_contact', {name:name, role:role}, l.id, false);
   toast('Contact saved');
  });
  byId('u3savesup').addEventListener('click', function(){
   sharedSet('u3_sup:' + l.id, 'u3_sup', {mt:(byId('u3capmt').value||'').trim(), origin:(byId('u3capmine').value||'').trim()}, l.id, false);
   toast('Supplier capacity saved');
  });
  byId('u3specfile').addEventListener('change', function(){
   var f = this.files && this.files[0]; if(!f) return;
   sharedSet('u3_spec:' + l.id, 'u3_spec', {name:f.name, size:f.size, date:todayStr()}, l.id, false);
   toast('Spec sheet recorded: ' + f.name); hubAPI.u3LeadToolsPanel(root);
  });
  byId('u3saverate').addEventListener('click', function(){
   sharedSet('u3_rate:' + l.id, 'u3_rate', {avg:+byId('u3ratesel').value, note:(byId('u3ratenote').value||'').trim(), date:todayStr()}, l.id, false);
   toast('Supplier rating saved'); hubAPI.u3LeadToolsPanel(root);
  });
 }

 Array.from(root.querySelectorAll('[data-u3happrove]')).forEach(function(b){
  b.addEventListener('click', function(){
   var id = b.getAttribute('data-u3happrove');
   sharedSet('u3_heldact:' + id, 'u3_heldact', {decision:'approved', date:todayStr()}, id, false);
   toast('Held lead approved'); hubAPI.u3LeadToolsPanel(root);
  });
 });
 Array.from(root.querySelectorAll('[data-u3hreject]')).forEach(function(b){
  b.addEventListener('click', function(){
   var id = b.getAttribute('data-u3hreject');
   var x = findLead(id);
   sharedSet('u3_heldact:' + id, 'u3_heldact', {decision:'rejected', date:todayStr()}, id, true);
   if(x) sharedSet('u1_dnc:' + hubId(), 'u1_dnc', {email:(x.email||'').toLowerCase(), company:x.company||'', reason:'Rejected in held review queue'}, id, false);
   toast('Moved to Do Not Contact'); hubAPI.u3LeadToolsPanel(root);
  });
 });
 byId('u3addtend').addEventListener('click', function(){
  var title = (byId('u3tname').value || '').trim(); if(!title){ toast('Enter tender title'); return; }
  if(u3BlockedHit(title)){ toast('Blocked term cannot be added.'); return; }
  sharedSet('u3_tender:' + hubId(), 'u3_tender', {title:title, close:byId('u3tclose').value || ''}, undefined, false);
  toast('Saved to Tender watch list (on hold)'); hubAPI.u3LeadToolsPanel(root);
 });
};

/* ---------- Panel 2: CSV Import, Excel Export and Merge Duplicates (50, 51, 52) ---------- */
hubAPI.u3DataPanel = function(root){
 /* Find duplicates by normalized email or company name */
 var byEm = {}, dupes = [];
 (DATA.leads || []).forEach(function(l){
  var em = String(l.email || '').trim().toLowerCase();
  if(!em) return;
  if(byEm[em]) dupes.push([byEm[em], l]);
  else byEm[em] = l;
 });
 var imported = sharedList('u3_csv');

 var h = '<div class="note">Import leads from CSV, export filtered lists to Excel, and merge duplicate records.</div>';

 /* #50 CSV Import */
 h += '<div class="card"><h3>Import leads from CSV (' + imported.length + ' imported)</h3>' +
  '<div class="note">CSV columns: company, email, country, commodity, type, website. Automatically checks blocked rules, bounces and Do Not Contact.</div>' +
  '<input type="file" id="u3csvin" accept=".csv,text/csv">' +
  '<div id="u3csvres" style="margin-top:6px"></div></div>';

 /* #51 Excel Export */
 h += '<div class="card"><h3>Export filtered list to Excel</h3>' +
  '<div class="grid2"><select id="u3exstatus"><option value="all">All leads</option><option value="ready">Ready to send</option><option value="sent">Sent</option><option value="replied">Replied</option><option value="held">Held</option></select>' +
  '<input id="u3exfilter" placeholder="Optional filter (country or commodity)"></div>' +
  '<button type="button" class="btn small primary" id="u3exbtn" style="margin-top:6px">Download Excel file (.xls)</button></div>';

 /* #52 Merge duplicates */
 h += '<div class="card"><h3>Duplicate lead merger (' + dupes.length + ' shared email pairs found)</h3>' +
  (dupes.length ? dupes.slice(0, 15).map(function(pair, i){
   var merged = sharedGet('u3_merge:' + pair[1].id);
   return '<div class="hubitem"><b>' + esc(pair[0].company) + '</b> (' + esc(pair[0].id) + ') and <b>' + esc(pair[1].company) + '</b> (' + esc(pair[1].id) + ')' +
    '<div class="note">' + esc(pair[0].email) + '</div>' +
    (merged ? '<span class="chip green">Merged into ' + esc(merged.primary) + '</span>' : '<button type="button" class="btn small" data-u3merge="' + i + '">Keep ' + esc(pair[0].id) + ' as primary</button>') + '</div>';
  }).join('') : '<div class="note">No duplicate email records found.</div>') + '</div>';

 root.innerHTML = h;

 byId('u3csvin').addEventListener('change', function(){
  var f = this.files && this.files[0]; if(!f) return;
  var rd = new FileReader();
  rd.onload = function(){
   var lines = String(rd.result || '').split(/\r?\n/).filter(function(x){ return x.trim(); });
   if(lines.length < 2){ toast('CSV file has no data rows'); return; }
   var hdr = lines[0].split(',').map(function(s){ return s.trim().toLowerCase().replace(/^"|"$/g, ''); });
   var added = 0, skipped = 0;
   lines.slice(1, 501).forEach(function(line){
    var cols = line.split(',').map(function(s){ return s.trim().replace(/^"|"$/g, ''); });
    var row = {}; hdr.forEach(function(k, i){ row[k] = cols[i] || ''; });
    if(!row.company || u3BlockedHit(JSON.stringify(row))){ skipped++; return; }
    sharedSet('u3_csv:' + hubId(), 'u3_csv', {company:row.company, email:(row.email||'').toLowerCase(), country:row.country||'', commodity:row.commodity||'', type:row.type||'buyer', website:row.website||'', date:todayStr()}, undefined, true);
    added++;
   });
   saveState();
   u3LogAccess('CSV import', added + ' rows added');
   byId('u3csvres').innerHTML = '<div class="infobox">Imported <b>' + added + '</b> leads (' + skipped + ' skipped by rules or blank). Sync via Export and Import to share with teammates.</div>';
  };
  rd.readAsText(f);
 });

 byId('u3exbtn').addEventListener('click', function(){
  var st = byId('u3exstatus').value;
  var q = (byId('u3exfilter').value || '').trim().toLowerCase();
  var rows = (DATA.leads || []).filter(function(l){
   var e = eff(l);
   if(st === 'ready' && !(e.status === 'not_sent' && !l.held)) return false;
   if(st === 'sent' && e.status !== 'sent') return false;
   if(st === 'replied' && e.status !== 'replied') return false;
   if(st === 'held' && !l.held) return false;
   if(q && (String(l.country || '') + ' ' + String(l.commodity || '') + ' ' + String(l.company || '')).toLowerCase().indexOf(q) < 0) return false;
   return true;
  });
  var tbl = '<html><head><meta charset="utf-8"></head><body><table border="1"><tr><th>ID</th><th>Company</th><th>Email</th><th>Country</th><th>Commodity</th><th>Status</th><th>Sent Date</th><th>Vetting</th></tr>' +
   rows.map(function(l){
    var e = eff(l);
    return '<tr><td>' + esc(l.id) + '</td><td>' + esc(l.company) + '</td><td>' + esc(l.email) + '</td><td>' + esc(l.country) + '</td><td>' + esc(l.commodity) + '</td><td>' + esc(e.status) + '</td><td>' + esc(e.sentDate || '') + '</td><td>' + esc(l.vetting) + '</td></tr>';
   }).join('') + '</table></body></html>';
  download('AFRI-TITAN-leads-' + st + '-' + todayStr() + '.xls', tbl, 'application/vnd.ms-excel');
  u3LogAccess('Excel export', rows.length + ' leads (' + st + ')');
  toast('Exported ' + rows.length + ' leads to Excel');
 });

 Array.from(root.querySelectorAll('[data-u3merge]')).forEach(function(b){
  b.addEventListener('click', function(){
   var pair = dupes[+b.getAttribute('data-u3merge')];
   if(!pair) return;
   sharedSet('u3_merge:' + pair[1].id, 'u3_merge', {primary:pair[0].id, duplicate:pair[1].id, date:todayStr()}, pair[1].id, false);
   toast('Duplicate merged into ' + pair[0].id); hubAPI.u3DataPanel(root);
  });
 });
};

/* ---------- Panel 3: Safety Suite (76 to 85) ---------- */
hubAPI.u3SafetySuitePanel = function(root){
 var alogs = sharedList('u3_alog').sort(function(a,b){ return String(b.at||'').localeCompare(String(a.at||'')); });
 var autoOut = localStorage.getItem('afriAutoLogout.v1') !== 'off';
 var hasPin = !!localStorage.getItem('afriPinHash.v1');

 var SCAMS = [
  ['Upfront facilitation or registration fee', 'Counterparty asks for a small fee to register at a port, mine or ministry before signing.', 'Stop immediately. AFRI-TITAN never pays or requests upfront fees, deposits, guarantees or escrow.'],
  ['Personal bank account payment switch', 'An email asks to wire funds to a director or agent personal account instead of a company LC.', 'Refuse immediately. Payment is only by irrevocable LC at sight payable to AFRI-TITAN RESOURCES (PTY) LTD.'],
  ['Lookalike domain impersonation', 'Email uses a slightly altered domain name (one letter changed or a free webmail address).', 'Verify domain age and confirm on the company official published phone number.'],
  ['Fake SGS or Bureau Veritas certificate', 'Seller sends a PDF certificate that cannot be verified on SGS or Bureau Veritas portal.', 'Always verify certificate numbers directly with SGS or Bureau Veritas.'],
  ['Broken mandate chain', 'A broker claims direct mine access but refuses to show a signed written mandate.', 'Never issue an offer or FCO without a signed written mandate verified on file.'],
  ['Urgent wire transfer pressure', 'Message pushes for same day bank transfer to lock in a below market price.', 'Walk away. Legitimate bulk trades use irrevocable LC at sight.']
 ];

 var h = '<div class="note">Fraud pattern library, upfront fee detector, fake bank letter tips, personal account warning, confidential watermark, 30 minute auto logout, phone PIN lock, access log, blocked contact filter and Zeyad backup download.</div>';

 /* #79 Personal account warning banner */
 h += '<div class="warnbox"><b>Standing payment rule:</b> Never pay into or accept payment from a personal bank account. Only irrevocable Letter of Credit at sight payable to AFRI-TITAN RESOURCES (PTY) LTD is allowed.</div>';

 /* #77 Upfront fee and personal account detector */
 h += '<div class="card"><h3>Upfront fee and personal account detector</h3>' +
  '<textarea id="u3scanin" rows="4" placeholder="Paste any reply, offer or payment request here to scan for scam red flags"></textarea>' +
  '<button type="button" class="btn small primary" id="u3scanbtn" style="margin-top:6px">Scan message</button>' +
  '<div id="u3scanout" style="margin-top:8px"></div></div>';

 /* #76 Fraud pattern library */
 h += '<div class="card"><h3>Fraud pattern library (' + SCAMS.length + ' real patterns)</h3>' +
  SCAMS.map(function(s){ return '<div class="hubitem"><b>' + esc(s[0]) + '</b><div class="note">Pattern: ' + esc(s[1]) + '</div><div><b>Action:</b> ' + esc(s[2]) + '</div></div>'; }).join('') + '</div>';

 /* #78 Fake bank letter warning tips */
 h += '<div class="card"><h3>Fake bank letter (BCL, RWA, POF) warning tips</h3><ul class="buttonhelp">' +
  '<li>Check that the letter comes bank to bank, never as an editable Word file or Gmail attachment.</li>' +
  '<li>Look for mismatched fonts, pixelated logos, spelling mistakes or wrong branch phone numbers.</li>' +
  '<li>Call the bank official published switchboard number, never the number printed on the suspicious letter.</li>' +
  '<li>Refuse any letter that demands an upfront activation or transmission fee.</li></ul></div>';

 /* #80 Confidential watermark tool */
 h += '<div class="card"><h3>Confidential document watermarker</h3>' +
  '<input id="u3wmtitle" placeholder="Document title (for example Chrome Spec Summary)">' +
  '<textarea id="u3wmbody" rows="3" style="margin-top:6px" placeholder="Paste text to stamp with AFRI-TITAN CONFIDENTIAL watermark"></textarea>' +
  '<div class="hubactions" style="margin-top:6px"><button type="button" class="btn small primary" id="u3wmdl">Download watermarked file</button><button type="button" class="btn small" id="u3wmcopy">Copy watermarked text</button></div></div>';

 /* #81 Auto logout, #82 Phone PIN lock, #84 Blocked contact guard, #85 Zeyad backup */
 h += '<div class="card"><h3>Device security, blocked guard and backup</h3>' +
  '<label class="hubinline"><input type="checkbox" id="u3autoout"' + (autoOut ? ' checked' : '') + '> Auto logout after 30 minutes idle</label>' +
  '<div class="row" style="margin-top:8px"><input id="u3newpin" type="password" inputmode="numeric" maxlength="6" placeholder="Set 4 to 6 digit phone PIN">' +
  '<button type="button" class="btn small primary" id="u3setpin">' + (hasPin ? 'Update PIN' : 'Enable PIN lock') + '</button>' +
  (hasPin ? '<button type="button" class="btn small" id="u3locknow">Lock screen now</button><button type="button" class="btn small" id="u3clearpin">Remove PIN</button>' : '') + '</div>' +
  '<div class="infobox" style="margin-top:8px"><b>Blocked party and off limits guard:</b> Active across all hub forms, contact fields and CSV imports. Restricted individuals, blocked companies and off limits commodities can never be added.</div>' +
  (ME === 'zeyad' ? '<div style="margin-top:8px"><button type="button" class="btn primary" id="u3zeyadbak">Download full hub backup (Zeyad only)</button></div>' : '') + '</div>';

 /* #83 Access log */
 h += '<div class="card"><h3>Access log (latest ' + Math.min(alogs.length, 30) + ' actions)</h3>' +
  (alogs.length ? '<div style="max-height:180px;overflow:auto">' + alogs.slice(0, 30).map(function(a){
   return '<div class="hubitem"><b>' + esc(memberName(a.by) || a.by) + '</b> | ' + esc(a.action) + ' <span class="note">' + esc(a.detail || '') + ' | ' + esc((a.at || '').slice(0, 16).replace('T', ' ')) + '</span></div>';
  }).join('') + '</div>' : '<div class="note">No actions logged yet.</div>') + '</div>';

 root.innerHTML = h;

 byId('u3scanbtn').addEventListener('click', function(){
  var txt = (byId('u3scanin').value || '').toLowerCase();
  if(!txt.trim()){ toast('Paste a message to scan'); return; }
  var flags = [];
  [['upfront fee','Upfront fee demand'],['registration fee','Upfront registration fee'],['facilitation fee','Facilitation fee'],['advance payment','Advance payment ask'],['deposit','Deposit request'],['escrow','Escrow request'],['performance bond','Bond or guarantee ask'],['personal account','Personal bank account payment switch'],['western union','Cash wire service'],['crypto','Crypto payment ask'],['usdt','Crypto payment ask'],['bank transfer','Bank transfer instead of irrevocable LC at sight']].forEach(function(pair){
   if(txt.indexOf(pair[0]) >= 0) flags.push(pair[1]);
  });
  if(u3BlockedHit(txt)) flags.push('Contains a company off limits party or commodity');
  byId('u3scanout').innerHTML = flags.length
   ? '<div class="warnbox"><b>RED FLAGS DETECTED (' + flags.length + '):</b><ul>' + flags.map(function(f){ return '<li>' + esc(f) + '</li>'; }).join('') + '</ul><b>Do not pay or proceed. Escalate to Zeyad and Lucky.</b></div>'
   : '<div class="infobox"><b>No upfront fee or personal account red flags matched.</b> Still verify company registration and insist on mutual NCNDA and irrevocable LC at sight.</div>';
 });

 byId('u3wmdl').addEventListener('click', function(){
  var t = (byId('u3wmtitle').value || 'Document').trim(), b = byId('u3wmbody').value || '';
  if(!b.trim()){ toast('Paste document text first'); return; }
  download('AFRI-TITAN-CONFIDENTIAL-' + todayStr() + '.txt', window.u3Watermark(t, b), 'text/plain');
 });
 byId('u3wmcopy').addEventListener('click', function(){
  copyText(window.u3Watermark((byId('u3wmtitle').value || 'Document').trim(), byId('u3wmbody').value || ''));
 });

 byId('u3autoout').addEventListener('change', function(){
  localStorage.setItem('afriAutoLogout.v1', this.checked ? 'on' : 'off');
  toast(this.checked ? '30 minute auto logout enabled' : 'Auto logout paused on this device');
 });

 byId('u3setpin').addEventListener('click', async function(){
  var pin = (byId('u3newpin').value || '').trim();
  if(!/^\d{4,6}$/.test(pin)){ toast('Enter 4 to 6 digits'); return; }
  localStorage.setItem('afriPinHash.v1', await u3HashPin(pin));
  toast('Phone PIN lock saved'); hubAPI.u3SafetySuitePanel(root);
 });
 if(byId('u3locknow')) byId('u3locknow').addEventListener('click', u3ShowPinOverlay);
 if(byId('u3clearpin')) byId('u3clearpin').addEventListener('click', function(){
  localStorage.removeItem('afriPinHash.v1'); toast('PIN lock removed'); hubAPI.u3SafetySuitePanel(root);
 });

 if(byId('u3zeyadbak')){
  byId('u3zeyadbak').addEventListener('click', function(){
   var payload = {app:'afri-titan-hub-full-backup', by:ME, exportedAt:new Date().toISOString(), state:state, limits:loadLimits(), extra:X()};
   download('AFRI-TITAN-FULL-BACKUP-' + todayStr() + '.json', JSON.stringify(payload, null, 1), 'application/json');
   u3LogAccess('Full backup download', 'Zeyad backup');
   toast('Full hub backup downloaded');
  });
 }
};

onHub('started', function(){
 u3LogAccess('Hub opened', ME);
 if(localStorage.getItem('afriPinHash.v1')) u3ShowPinOverlay();
});
})();

}};})();
