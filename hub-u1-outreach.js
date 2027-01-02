(function(){window.afriHubModules=window.afriHubModules||{};window.afriHubModules["hub-u1-outreach"]=function(env){with(env){
/* AFRI-TITAN Hub Stage 1: Outreach Suite (Upgrades 21 to 40) */
(function(){
var HOLIDAYS_2027 = {
 'south africa': {'2027-01-01':'New Year Day','2027-03-21':'Human Rights Day','2027-03-22':'Public Holiday','2027-03-26':'Good Friday','2027-03-29':'Family Day','2027-04-27':'Freedom Day','2027-05-01':'Workers Day','2027-06-16':'Youth Day','2027-08-09':'National Womens Day','2027-09-24':'Heritage Day','2027-12-16':'Day of Reconciliation','2027-12-25':'Christmas Day','2027-12-26':'Day of Goodwill','2027-12-27':'Public Holiday'},
 'china': {'2027-01-01':'New Year Day','2027-02-06':'Spring Festival','2027-02-07':'Spring Festival','2027-02-08':'Spring Festival','2027-02-09':'Spring Festival','2027-02-10':'Spring Festival','2027-04-05':'Qingming Festival','2027-05-01':'Labour Day','2027-06-09':'Dragon Boat Festival','2027-09-15':'Mid Autumn Festival','2027-10-01':'National Day','2027-10-02':'National Day','2027-10-03':'National Day'},
 'india': {'2027-01-26':'Republic Day','2027-03-22':'Holi','2027-03-26':'Good Friday','2027-08-15':'Independence Day','2027-10-02':'Gandhi Jayanti','2027-10-29':'Diwali','2027-12-25':'Christmas Day'},
 'united arab emirates': {'2027-01-01':'New Year Day','2027-03-10':'Eid al Fitr','2027-05-17':'Eid al Adha','2027-12-02':'UAE National Day'},
 'turkey': {'2027-01-01':'New Year Day','2027-03-10':'Ramazan Bayrami','2027-04-23':'National Sovereignty Day','2027-05-01':'Labour Day','2027-05-19':'Youth and Sports Day','2027-07-15':'Democracy Day','2027-08-30':'Victory Day','2027-10-29':'Republic Day'},
 'germany': {'2027-01-01':'New Year Day','2027-03-26':'Good Friday','2027-03-29':'Easter Monday','2027-05-01':'Labour Day','2027-05-06':'Ascension Day','2027-05-17':'Whit Monday','2027-10-03':'German Unity Day','2027-12-25':'Christmas Day','2027-12-26':'Boxing Day'},
 'united kingdom': {'2027-01-01':'New Year Day','2027-03-26':'Good Friday','2027-03-29':'Easter Monday','2027-05-03':'Early May Bank Holiday','2027-05-31':'Spring Bank Holiday','2027-08-30':'Summer Bank Holiday','2027-12-27':'Christmas Holiday','2027-12-28':'Boxing Day Holiday'},
 'netherlands': {'2027-01-01':'New Year Day','2027-03-29':'Easter Monday','2027-04-27':'Kings Day','2027-05-06':'Ascension Day','2027-05-17':'Whit Monday','2027-12-25':'Christmas Day'},
 'singapore': {'2027-01-01':'New Year Day','2027-02-06':'Chinese New Year','2027-02-07':'Chinese New Year','2027-03-26':'Good Friday','2027-05-01':'Labour Day','2027-08-09':'National Day','2027-12-25':'Christmas Day'},
 'brazil': {'2027-01-01':'New Year Day','2027-02-09':'Carnival','2027-03-26':'Good Friday','2027-04-21':'Tiradentes Day','2027-05-01':'Labour Day','2027-09-07':'Independence Day','2027-10-12':'Our Lady of Aparecida','2027-11-02':'All Souls Day','2027-11-15':'Republic Day','2027-12-25':'Christmas Day'},
 'mozambique': {'2027-01-01':'New Year Day','2027-02-03':'Mozambican Heroes Day','2027-04-07':'Mozambican Womens Day','2027-05-01':'Workers Day','2027-06-25':'Independence Day','2027-09-07':'Victory Day','2027-09-25':'Armed Forces Day','2027-10-04':'Day of Peace','2027-12-25':'Family Day'},
 'zambia': {'2027-01-01':'New Year Day','2027-03-08':'Womens Day','2027-03-12':'Youth Day','2027-03-26':'Good Friday','2027-05-01':'Labour Day','2027-05-25':'Africa Day','2027-10-24':'Independence Day','2027-12-25':'Christmas Day'},
 'egypt': {'2027-01-07':'Coptic Christmas','2027-01-25':'Revolution Day','2027-04-25':'Sinai Liberation Day','2027-05-01':'Labour Day','2027-07-23':'Revolution Day','2027-10-06':'Armed Forces Day'},
 'morocco': {'2027-01-01':'New Year Day','2027-01-11':'Independence Manifesto Day','2027-05-01':'Labour Day','2027-07-30':'Throne Day','2027-11-06':'Green March','2027-11-18':'Independence Day'},
 'kenya': {'2027-01-01':'New Year Day','2027-03-26':'Good Friday','2027-05-01':'Labour Day','2027-06-01':'Madaraka Day','2027-10-10':'Mazingira Day','2027-10-20':'Mashujaa Day','2027-12-12':'Jamhuri Day','2027-12-25':'Christmas Day'},
 'nigeria': {'2027-01-01':'New Year Day','2027-03-26':'Good Friday','2027-05-01':'Workers Day','2027-06-12':'Democracy Day','2027-10-01':'Independence Day','2027-12-25':'Christmas Day'},
 'ghana': {'2027-01-01':'New Year Day','2027-03-06':'Independence Day','2027-03-26':'Good Friday','2027-05-01':'May Day','2027-08-04':'Founders Day','2027-12-25':'Christmas Day'},
 'japan': {'2027-01-01':'New Year Day','2027-02-11':'National Foundation Day','2027-02-23':'Emperor Birthday','2027-04-29':'Showa Day','2027-05-03':'Constitution Day','2027-05-04':'Greenery Day','2027-05-05':'Childrens Day','2027-11-03':'Culture Day','2027-11-23':'Labour Thanksgiving'},
 'south korea': {'2027-01-01':'New Year Day','2027-02-06':'Seollal','2027-03-01':'Independence Movement Day','2027-05-05':'Childrens Day','2027-06-06':'Memorial Day','2027-08-15':'Liberation Day','2027-10-03':'National Foundation Day','2027-10-09':'Hangul Day','2027-12-25':'Christmas Day'}
};
var TZ_MAP = {
 'south africa':'Africa/Johannesburg','zambia':'Africa/Lusaka','zimbabwe':'Africa/Harare','mozambique':'Africa/Maputo',
 'botswana':'Africa/Gaborone','namibia':'Africa/Windhoek','drc':'Africa/Lubumbashi','congo':'Africa/Kinshasa',
 'kenya':'Africa/Nairobi','tanzania':'Africa/Dar_es_Salaam','nigeria':'Africa/Lagos','ghana':'Africa/Accra',
 'egypt':'Africa/Cairo','morocco':'Africa/Casablanca','algeria':'Africa/Algiers','senegal':'Africa/Dakar',
 'ivory coast':'Africa/Abidjan','angola':'Africa/Luanda','china':'Asia/Shanghai','india':'Asia/Kolkata',
 'united arab emirates':'Asia/Dubai','uae':'Asia/Dubai','saudi arabia':'Asia/Riyadh','turkey':'Europe/Istanbul',
 'germany':'Europe/Berlin','united kingdom':'Europe/London','uk':'Europe/London','netherlands':'Europe/Amsterdam',
 'france':'Europe/Paris','italy':'Europe/Rome','spain':'Europe/Madrid','belgium':'Europe/Brussels',
 'switzerland':'Europe/Zurich','poland':'Europe/Warsaw','singapore':'Asia/Singapore','malaysia':'Asia/Kuala_Lumpur',
 'indonesia':'Asia/Jakarta','vietnam':'Asia/Ho_Chi_Minh','japan':'Asia/Tokyo','south korea':'Asia/Seoul',
 'australia':'Australia/Sydney','brazil':'America/Sao_Paulo','chile':'America/Santiago','mexico':'America/Mexico_City'
};

function u1CountryKey(c){
 var s = String(c||'').toLowerCase().trim();
 if(!s) return '';
 if(s === 'uae') return 'united arab emirates';
 if(s === 'uk' || s === 'great britain') return 'united kingdom';
 if(s.indexOf('türkiye') >= 0 || s.indexOf('turkiye') >= 0) return 'turkey';
 return s;
}

function u1HolidayToday(country){
 var k = u1CountryKey(country);
 if(!k || !HOLIDAYS_2027[k]) return '';
 return HOLIDAYS_2027[k][todayStr()] || '';
}

function u1LocalClock(country){
 var k = u1CountryKey(country);
 var tz = TZ_MAP[k] || '';
 if(!tz) return null;
 try{
  var now = new Date();
  var parts = new Intl.DateTimeFormat('en-GB',{timeZone:tz,hour:'2-digit',minute:'2-digit',weekday:'short',hour12:false}).formatToParts(now);
  var h = 0, m = 0, wd = '';
  parts.forEach(function(p){ if(p.type==='hour') h=+p.value; if(p.type==='minute') m=+p.value; if(p.type==='weekday') wd=p.value; });
  var wknd = (wd==='Sat' || wd==='Sun');
  var mins = h*60 + m;
  var good = !wknd && mins >= 510 && mins <= 1020;
  return {tz:tz, time:String(h).padStart(2,'0')+':'+String(m).padStart(2,'0'), day:wd, good:good, weekend:wknd};
 }catch(e){ return null; }
}

function u1AllBounces(){
 var list = (DATA.bounces || []).map(function(b){ return {email:(b.email||'').toLowerCase(), company:b.company||'', date:b.date||'', reason:b.reason||'', source:'Hub data'}; });
 sharedList('u1_bounce').forEach(function(b){
  list.unshift({email:(b.email||'').toLowerCase(), company:b.company||'', date:b.date||'', reason:b.reason||'', source:memberName(b.by)||'Team'});
 });
 return list;
}

function u1AllDnc(){
 var list = (DATA.dnc || []).map(function(d){ return {email:(d.email||'').toLowerCase(), company:d.company||'', reason:d.reason||'', source:d.source||'Hub data'}; });
 sharedList('u1_dnc').forEach(function(d){
  list.unshift({email:(d.email||'').toLowerCase(), company:d.company||'', reason:d.reason||'', source:memberName(d.by)||'Team'});
 });
 return list;
}

function u1AlreadyContacted(email, company){
 var em = String(email||'').trim().toLowerCase();
 var co = String(company||'').trim().toLowerCase();
 var hits = [];
 if(em && DATA.sentLog && DATA.sentLog[em]){
  var sl = DATA.sentLog[em];
  hits.push({kind:'sentlog', label:'Sent log record', dates:sl.dates||[], detail:sl.note||'Recorded in sent log'});
 }
 (DATA.leads || []).forEach(function(l){
  var e = eff(l);
  var lem = String(l.email||'').trim().toLowerCase();
  var lco = String(l.company||'').trim().toLowerCase();
  if((em && lem === em) || (!em && co && lco.indexOf(co) >= 0)){
   if(e.status === 'sent' || e.status === 'replied' || e.status === 'declined'){
    hits.push({kind:'lead', id:l.id, company:l.company, email:l.email, status:e.status, date:e.sentDate||'', label:'Hub lead ('+e.status+')'});
   }
  }
 });
 var bHit = em ? u1AllBounces().filter(function(b){ return b.email === em; }) : [];
 var dHit = u1AllDnc().filter(function(d){ return (em && d.email === em) || (co && co.length > 4 && d.company && d.company.toLowerCase().indexOf(co) >= 0); });
 return {hits:hits, bounces:bHit, dnc:dHit, blocked:bHit.length > 0 || dHit.length > 0, contacted:hits.length > 0};
}

function u1MailboxCap(who){
 var saved = sharedGet('u1_mcap:' + who);
 if(saved && Number(saved.cap) > 0) return Math.min(50, Math.max(1, Number(saved.cap)));
 return DATA.dailyCap || 15;
}

/* Expose helpers to index.html pre-send guard */
window.u1GuardCheck = function(email, leadId, isFollowUp){
 var lead = leadId ? findLead(leadId) : null;
 var res = u1AlreadyContacted(email, lead ? lead.company : '');
 if(res.blocked){
  return {stop:true, hard:true, reason:res.bounces.length ? 'This address bounced before. Do not send.' : 'This address is on the shared Do Not Contact list.'};
 }
 if(!isFollowUp && res.contacted){
  var first = res.hits[0];
  var when = (first.dates && first.dates.length) ? first.dates.join(', ') : (first.date || 'earlier');
  return {stop:true, hard:false, reason:'Already contacted (' + first.label + ', ' + when + '). Check before sending again.'};
 }
 var cap = u1MailboxCap(ME);
 if(usedToday('email', ME) >= cap){
  return {stop:true, hard:true, reason:'Daily send cap reached for your mailbox (' + cap + ' emails today).'};
 }
 return {stop:false};
};
window.u1MailboxCap = u1MailboxCap;
window.u1HolidayToday = u1HolidayToday;
window.u1LocalClock = u1LocalClock;

/* ---------- 1. Priority Outreach Safety Panel (22, 23, 24, 39, 21) ---------- */
hubAPI.u1SafetyPanel = function(root){
 var bounces = u1AllBounces();
 var dnc = u1AllDnc();
 var recentBounces = bounces.filter(function(b){ return b.date && daysBetween(b.date, todayStr()) <= 7; });
 var isDir = (ME === 'zeyad' || ME === 'lucky');
 var repliedLeads = (DATA.leads || []).filter(function(l){ return eff(l).status === 'replied'; });
 var manualReplies = sharedList('u1_reply').sort(function(a,b){ return String(b.at||'').localeCompare(String(a.at||'')); });

 var h = '<div class="note">Priority domain protection: already contacted check against sent log, per mailbox daily caps, bounce tracker, shared Do Not Contact list, and Reply Inbox.</div>';
 if(recentBounces.length >= 3){
  h += '<div class="warnbox"><b>Pause outreach warning:</b> ' + recentBounces.length + ' bounces recorded in the last 7 days. Pause new sends and check addresses first.</div>';
 }

 /* #22 Already contacted check */
 h += '<div class="card"><h3>Already contacted check (Sent log and hub)</h3>' +
  '<div class="note">Checks ' + Object.keys(DATA.sentLog || {}).length + ' addresses in the sent log plus all ' + (DATA.leads || []).length + ' hub leads, bounces and Do Not Contact records.</div>' +
  '<div class="row"><input id="u1chkq" placeholder="Enter email address or company name" style="flex:1">' +
  '<button type="button" class="btn primary small" id="u1chkbtn">Check now</button></div>' +
  '<div id="u1chkres" style="margin-top:8px"></div></div>';

 /* #23 Daily send cap per mailbox */
 h += '<div class="card"><h3>Daily send cap per mailbox</h3>' +
  '<div class="note">Protects the company domain from spam filters. Each mailbox has its own daily cap.</div>' +
  '<table class="mini"><thead><tr><th>Team member</th><th>Sent today</th><th>Daily cap</th><th>Left</th>' + (isDir ? '<th>Set cap</th>' : '') + '</tr></thead><tbody>';
 (DATA.team || []).forEach(function(m){
  var used = usedToday('email', m.id);
  var cap = u1MailboxCap(m.id);
  var left = Math.max(0, cap - used);
  h += '<tr><td>' + esc(m.name) + '</td><td>' + used + '</td><td>' + cap + '</td><td><span class="chip ' + (left === 0 ? 'red' : 'green') + '">' + left + '</span></td>' +
   (isDir ? '<td><input type="number" min="1" max="50" value="' + cap + '" data-u1cap="' + esc(m.id) + '" style="width:62px"></td>' : '') + '</tr>';
 });
 h += '</tbody></table>' + (isDir ? '<button type="button" class="btn small primary" id="u1savecaps" style="margin-top:8px">Save mailbox caps</button>' : '') + '</div>';

 /* #24 Bounce tracker and #39 Shared DNC */
 h += '<div class="card"><h3>Bounce tracker and shared Do Not Contact list</h3>' +
  '<div class="note">Bounces: ' + bounces.length + ' | Do Not Contact: ' + dnc.length + '. Adding a bounce blocks that address for everyone after Export and Import sync.</div>' +
  '<div class="grid2"><input id="u1bem" placeholder="Bounced or blocked email"><input id="u1bco" placeholder="Company name"></div>' +
  '<div class="row" style="margin-top:6px"><input id="u1breason" placeholder="Reason (for example: address not found or asked not to contact)" style="flex:1">' +
  '<button type="button" class="btn small primary" id="u1addbounce">Log bounce</button>' +
  '<button type="button" class="btn small" id="u1adddnc">Add to Do Not Contact</button></div>' +
  '<details style="margin-top:8px"><summary>View recent bounces (' + bounces.length + ') and Do Not Contact (' + dnc.length + ')</summary>' +
  '<div style="max-height:220px;overflow:auto;margin-top:6px">' +
  bounces.slice(0, 25).map(function(b){ return '<div class="hubitem"><b>' + esc(b.company || 'Unknown company') + '</b> <span class="chip red">Bounce</span><div class="note">' + esc(b.email) + ' | ' + esc(b.date || '') + ' | ' + esc(b.reason || '') + '</div></div>'; }).join('') +
  dnc.slice(0, 25).map(function(d){ return '<div class="hubitem"><b>' + esc(d.company || 'Unknown company') + '</b> <span class="chip">Do Not Contact</span><div class="note">' + esc(d.email || '') + ' | ' + esc(d.reason || '') + '</div></div>'; }).join('') +
  '</div></details></div>';

 /* #21 Reply inbox (pending company Google account) */
 h += '<div class="card"><h3>Reply inbox</h3>' +
  '<div class="infobox"><b>Live mailbox sync pending:</b> Automatic reading of replies from the company mailboxes needs the company Google account connected on the computer. Until then, replies logged below sync across the team through Export and Import.</div>' +
  '<div class="grid2" style="margin-top:8px"><input id="u1rfrom" placeholder="Company or sender name"><input id="u1rsubj" placeholder="Email subject"></div>' +
  '<textarea id="u1rbody" rows="2" placeholder="Paste the reply text here (also checks for upfront fee warning signs)"></textarea>' +
  '<button type="button" class="btn small primary" id="u1logreply" style="margin-top:6px">Log reply in inbox</button>' +
  '<div style="margin-top:10px"><b>Hub leads marked replied (' + repliedLeads.length + ')</b></div>' +
  (repliedLeads.length ? repliedLeads.map(function(l){
   return '<div class="hubitem"><b>' + esc(l.company) + '</b> <span class="chip green">Replied</span><div class="note">' + esc(l.commodity || '') + ' | ' + esc(l.country || '') + '</div>' +
    '<button type="button" class="btn small" data-u1openlead="' + esc(l.id) + '">Open lead</button></div>';
  }).join('') : '<div class="note">No leads marked replied yet.</div>') +
  (manualReplies.length ? '<div style="margin-top:8px"><b>Logged replies (' + manualReplies.length + ')</b></div>' + manualReplies.map(function(r){
   return '<div class="hubitem"><b>' + esc(r.from) + '</b> <span class="chip gold">' + esc((r.at || '').slice(0, 10)) + '</span><div class="note">' + esc(r.subject || '') + ' | Logged by ' + esc(memberName(r.by) || '') + '</div><div>' + esc(r.body || '') + '</div></div>';
  }).join('') : '') + '</div>';

 root.innerHTML = h;

 byId('u1chkbtn').addEventListener('click', function(){
  var q = (byId('u1chkq').value || '').trim();
  if(!q){ toast('Enter an email or company name first'); return; }
  var isEmail = q.indexOf('@') > 0;
  var res = u1AlreadyContacted(isEmail ? q : '', isEmail ? '' : q);
  var out = '';
  if(res.blocked){
   out += '<div class="warnbox"><b>DO NOT SEND:</b> Found in ' + (res.bounces.length ? 'bounce list' : 'Do Not Contact list') + '.</div>';
  }
  if(res.contacted){
   out += '<div class="warnbox"><b>ALREADY CONTACTED (' + res.hits.length + ' match):</b><br>' +
    res.hits.slice(0, 8).map(function(x){ return esc(x.label) + (x.company ? ' | ' + esc(x.company) : '') + (x.date ? ' | ' + esc(x.date) : '') + (x.dates && x.dates.length ? ' | ' + esc(x.dates.join(', ')) : ''); }).join('<br>') + '</div>';
  }
  if(!res.blocked && !res.contacted){
   out = '<div class="infobox"><b>Clear:</b> No previous contact, bounce or Do Not Contact match found for ' + esc(q) + '.</div>';
  }
  byId('u1chkres').innerHTML = out;
 });

 if(byId('u1savecaps')){
  byId('u1savecaps').addEventListener('click', function(){
   Array.from(root.querySelectorAll('[data-u1cap]')).forEach(function(inp){
    var id = inp.getAttribute('data-u1cap');
    var v = Math.min(50, Math.max(1, parseInt(inp.value, 10) || 15));
    sharedSet('u1_mcap:' + id, 'u1_mcap', {cap:v}, undefined, true);
   });
   saveState(); toast('Mailbox caps saved'); hubAPI.u1SafetyPanel(root);
  });
 }

 byId('u1addbounce').addEventListener('click', function(){
  var em = (byId('u1bem').value || '').trim().toLowerCase();
  var co = (byId('u1bco').value || '').trim();
  var reason = (byId('u1breason').value || '').trim() || 'Bounced';
  if(!em){ toast('Enter the bounced email address'); return; }
  sharedSet('u1_bounce:' + hubId(), 'u1_bounce', {email:em, company:co, date:todayStr(), reason:reason}, undefined, true);
  sharedSet('u1_dnc:' + hubId(), 'u1_dnc', {email:em, company:co, reason:'Bounce: ' + reason}, undefined, true);
  (DATA.leads || []).forEach(function(l){
   if(String(l.email || '').toLowerCase() === em){
    var x = ls(l.id); x.outcome = 'Bounced'; x.bounceDate = todayStr(); x.bounceBy = ME; touch(l.id);
   }
  });
  saveState(); toast('Bounce logged and address blocked for everyone'); hubAPI.u1SafetyPanel(root);
 });

 byId('u1adddnc').addEventListener('click', function(){
  var em = (byId('u1bem').value || '').trim().toLowerCase();
  var co = (byId('u1bco').value || '').trim();
  var reason = (byId('u1breason').value || '').trim() || 'Added to Do Not Contact';
  if(!em && !co){ toast('Enter an email or company name'); return; }
  sharedSet('u1_dnc:' + hubId(), 'u1_dnc', {email:em, company:co, reason:reason}, undefined, true);
  saveState(); toast('Added to shared Do Not Contact list'); hubAPI.u1SafetyPanel(root);
 });

 byId('u1logreply').addEventListener('click', function(){
  var from = (byId('u1rfrom').value || '').trim();
  var subj = (byId('u1rsubj').value || '').trim();
  var body = (byId('u1rbody').value || '').trim();
  if(!from || !body){ toast('Enter sender and reply text'); return; }
  sharedSet('u1_reply:' + hubId(), 'u1_reply', {from:from, subject:subj, body:body, at:new Date().toISOString()}, undefined, false);
  if(typeof window.u4ReplyAlert === 'function') window.u4ReplyAlert();
  toast('Reply logged'); hubAPI.u1SafetyPanel(root);
 });

 Array.from(root.querySelectorAll('[data-u1openlead]')).forEach(function(b){
  b.addEventListener('click', function(){
   var l = findLead(b.getAttribute('data-u1openlead'));
   if(l){ hubLeadContext = l.id; hubModal(l.company, leadCard(l, '')); applyLocks(); }
  });
 });
};

/* ---------- 2. Outreach Writer, Previews, Checks and Languages (25, 26, 31, 32, 33, 34, 35, 36) ---------- */
hubAPI.u1WriterPanel = function(root){
 var sentLeads = (DATA.leads || []).filter(function(l){ var e = eff(l); return e.status === 'sent' || e.status === 'replied'; }).slice(0, 120);
 var sigText = ME === 'zeyad' ? DATA.signoff : ['Kind regards', me().name, 'AFRI-TITAN RESOURCES (PTY) LTD', me().email, 'afri-titan.co.za'].join('\n');

 var h = '<div class="note">Follow up writer, LinkedIn notes, French and Portuguese versions, Arabic and Turkish greetings, phone preview, spam checker, signature check and team CC check.</div>';

 /* #25 Follow up writer */
 h += '<div class="card"><h3>Follow up writer</h3>' +
  '<div class="grid2"><select id="u1fulead"><option value="">Pick a contacted lead</option>' +
  sentLeads.map(function(l){ return '<option value="' + esc(l.id) + '">' + esc(l.company) + ' (' + esc(eff(l).sentDate || 'sent') + ')</option>'; }).join('') +
  '</select><select id="u1fustage"><option value="5">Day 5 gentle check in</option><option value="10">Day 10 value follow up</option><option value="14">Day 14 polite close</option></select></div>' +
  '<button type="button" class="btn small primary" id="u1genfu" style="margin-top:6px">Build follow up</button>' +
  '<div style="margin-top:6px"><input id="u1subj" placeholder="Email subject"><textarea id="u1body" rows="6" placeholder="Email body appears here or paste any draft to check"></textarea></div>' +
  '<div class="hubactions"><button type="button" class="btn small" id="u1copydraft">Copy draft</button>' +
  '<button type="button" class="btn small" id="u1previewbtn">Phone preview</button>' +
  '<button type="button" class="btn small" id="u1spambtn">Spam and rule check</button>' +
  '<button type="button" class="btn small" id="u1sigbtn">Signature check</button>' +
  '<button type="button" class="btn small" id="u1ccbtn">Team CC check</button></div>' +
  '<div id="u1writerout" style="margin-top:8px"></div></div>';

 /* #26 LinkedIn connection note templates */
 h += '<div class="card"><h3>LinkedIn connection note templates</h3>' +
  '<div class="grid2"><select id="u1litype"><option value="buyer">Buyer</option><option value="seller">Seller or mine</option><option value="partner">Logistics or partner</option></select>' +
  '<input id="u1licomm" placeholder="Commodity (for example chrome or coal)"></div>' +
  '<button type="button" class="btn small primary" id="u1ligen" style="margin-top:6px">Build LinkedIn note</button>' +
  '<textarea id="u1liout" rows="3" style="margin-top:6px" placeholder="Short note under 300 characters"></textarea>' +
  '<div class="row spread"><span class="note" id="u1licnt">0 / 300 characters</span><button type="button" class="btn small" id="u1licopy">Copy note</button></div></div>';

 /* #31 French and Portuguese versions + #32 Arabic and Turkish greetings */
 h += '<div class="card"><h3>French, Portuguese, Arabic and Turkish options</h3>' +
  '<div class="grid2"><select id="u1lang"><option value="fr">French outreach email (West Africa and DRC)</option><option value="pt">Portuguese outreach email (Mozambique, Angola and Brazil)</option><option value="ar">Arabic greeting and closing</option><option value="tr">Turkish greeting and closing</option></select>' +
  '<input id="u1langcomm" placeholder="Commodity (for example manganese or chrome)"></div>' +
  '<button type="button" class="btn small primary" id="u1langgen" style="margin-top:6px">Generate text</button>' +
  '<textarea id="u1langout" rows="6" style="margin-top:6px"></textarea>' +
  '<button type="button" class="btn small" id="u1langcopy" style="margin-top:6px">Copy text</button></div>';

 root.innerHTML = h;

 byId('u1genfu').addEventListener('click', function(){
  var id = byId('u1fulead').value;
  var l = id ? findLead(id) : null;
  var stage = byId('u1fustage').value;
  var co = l ? l.company : 'your team';
  var comm = l ? (l.commodity || 'commodities') : 'commodities';
  var lastSubj = (l && l.subject) ? l.subject : ('Supply enquiry: ' + comm);
  var bodyMap = {
   '5': 'Dear ' + co + ' team,\n\nI am following up on my earlier email regarding ' + comm + '. Please let me know if this is something your procurement team handles, or if there is a better contact on your side.\n\nAs standard, we sign a mutual NCNDA first before sharing names, prices or documents, and we work with irrevocable letter of credit at sight with SGS or Bureau Veritas inspection.\n\n' + sigText,
   '10': 'Dear ' + co + ' team,\n\nChecking in briefly on my note about ' + comm + '. We can share specifications and delivery options once a mutual NCNDA is in place. We never request or pay upfront fees.\n\nWould a short call next week be useful?\n\n' + sigText,
   '14': 'Dear ' + co + ' team,\n\nThis is my final follow up regarding ' + comm + '. If the timing is not right, no reply is needed. Feel free to reach out whenever you have active requirements.\n\n' + sigText
  };
  byId('u1subj').value = 'Re: ' + lastSubj.replace(/^re:\s*/i, '');
  byId('u1body').value = bodyMap[stage] || bodyMap['5'];
 });

 byId('u1copydraft').addEventListener('click', function(){
  copyText('Subject: ' + byId('u1subj').value + '\n\n' + byId('u1body').value);
 });

 /* #33 Phone email preview */
 byId('u1previewbtn').addEventListener('click', function(){
  var subj = byId('u1subj').value || '(No subject)';
  var body = byId('u1body').value || '(No body)';
  var warn = subj.length > 45 ? '<div class="warnbox">Subject is ' + subj.length + ' characters and may cut off on a phone screen. Aim for under 45 characters.</div>' : '';
  byId('u1writerout').innerHTML = warn +
   '<div style="max-width:360px;margin:8px auto;border:2px solid #cbd5e1;border-radius:18px;padding:12px;background:#fff;color:#111">' +
   '<div style="font-size:11px;color:#64748b">Phone preview (360px)</div>' +
   '<div style="font-weight:700;font-size:15px;margin-top:4px">' + esc(subj) + '</div>' +
   '<div style="font-size:12px;color:#475569;margin:4px 0 8px">From: ' + esc(me().name) + ' | CC: 5 team members</div>' +
   '<div style="white-space:pre-wrap;font-size:13px;line-height:1.45;border-top:1px solid #e2e8f0;padding-top:8px">' + esc(body) + '</div></div>';
 });

 /* #34 Spam word checker */
 byId('u1spambtn').addEventListener('click', function(){
  var subj = byId('u1subj').value || '';
  var body = byId('u1body').value || '';
  var full = subj + ' ' + body;
  var flags = [];
  var spamWords = ['guaranteed','act now','urgent offer','100% free','click here','limited time','wire transfer','bank transfer','swift','upfront fee','deposit required','escrow','revolutionary','game changer','best price ever','risk free','cash bonus'];
  spamWords.forEach(function(w){ if(full.toLowerCase().indexOf(w) >= 0) flags.push('Contains trigger or blocked phrase: ' + w); });
  if(full.indexOf('&') >= 0) flags.push('Uses ampersand symbol instead of the word and');
  if(/\s[-–—]\s/.test(full)) flags.push('Contains a dash between words');
  if((full.match(/!/g) || []).length > 1) flags.push('Too many exclamation marks');
  if(/[A-Z]{6,}/.test(subj)) flags.push('Subject has long ALL CAPS words');
  var blockedRules = [].concat((DATA.inputRules&&DATA.inputRules.blocked)||[], (DATA.inputRules&&DATA.inputRules.commodities)||[], (DATA.inputRules&&DATA.inputRules.people)||[]);
  blockedRules.forEach(function(t){ if(full.toLowerCase().indexOf(t) >= 0) flags.push('Contains a company off limits term'); });
  byId('u1writerout').innerHTML = flags.length
   ? '<div class="warnbox"><b>Issues found (' + flags.length + '):</b><ul>' + flags.map(function(f){ return '<li>' + esc(f) + '</li>'; }).join('') + '</ul></div>'
   : '<div class="infobox"><b>Clean:</b> No spam trigger words, hype words, style issues or rule issues found.</div>';
 });

 /* #35 Signature check */
 byId('u1sigbtn').addEventListener('click', function(){
  var body = (byId('u1body').value || '').trim();
  var ok = body.indexOf(sigText.trim()) >= 0;
  byId('u1writerout').innerHTML = ok
   ? '<div class="infobox"><b>Signature exact:</b> Your draft includes the exact required company sign off.</div>'
   : '<div class="warnbox"><b>Signature missing or altered.</b> Required sign off:<pre class="msg">' + esc(sigText) + '</pre><button type="button" class="btn small primary" id="u1fixsig">Insert exact signature</button></div>';
  if(!ok && byId('u1fixsig')){
   byId('u1fixsig').addEventListener('click', function(){
    byId('u1body').value = (byId('u1body').value || '').trim() + '\n\n' + sigText;
    toast('Exact signature added');
   });
  }
 });

 /* #36 Team CC check */
 byId('u1ccbtn').addEventListener('click', function(){
  var ccs = (DATA.teamCc || []);
  byId('u1writerout').innerHTML = '<div class="infobox"><b>Required team CC for deal, outreach and lead emails (' + ccs.length + '):</b><div class="note" style="margin:6px 0">' + esc(ccs.join(', ')) + '</div>' +
   '<button type="button" class="btn small primary" id="u1copycc">Copy all 5 team CCs</button></div>';
  byId('u1copycc').addEventListener('click', function(){ copyText(ccs.join(', ')); });
 });

 /* LinkedIn */
 byId('u1ligen').addEventListener('click', function(){
  var tp = byId('u1litype').value;
  var cm = (byId('u1licomm').value || 'mineral commodities').trim();
  var map = {
   buyer: 'Hello, I work with AFRI-TITAN RESOURCES in South Africa on ' + cm + ' supply. We work on mutual NCNDA and irrevocable LC at sight with SGS or Bureau Veritas inspection. Would be glad to connect.',
   seller: 'Hello, I am with AFRI-TITAN RESOURCES in South Africa. We connect vetted buyers for ' + cm + ' under mutual NCNDA and irrevocable LC at sight. Would be glad to connect.',
   partner: 'Hello, I am with AFRI-TITAN RESOURCES in South Africa. We coordinate ' + cm + ' shipments and logistics across Southern Africa and export ports. Would be glad to connect.'
  };
  var txt = map[tp] || map.buyer;
  byId('u1liout').value = txt;
  byId('u1licnt').textContent = txt.length + ' / 300 characters';
 });
 byId('u1liout').addEventListener('input', function(){ byId('u1licnt').textContent = this.value.length + ' / 300 characters'; });
 byId('u1licopy').addEventListener('click', function(){ copyText(byId('u1liout').value); });

 /* Languages */
 byId('u1langgen').addEventListener('click', function(){
  var lang = byId('u1lang').value;
  var cm = (byId('u1langcomm').value || 'minerais').trim();
  var out = '';
  if(lang === 'fr'){
   out = 'Objet: Demande de collaboration pour ' + cm + '\n\nBonjour,\n\nNous sommes AFRI-TITAN RESOURCES (PTY) LTD, basés en Afrique du Sud. Nous travaillons dans le négoce de ' + cm + '.\n\nSelon nos règles, nous signons un accord mutuel de confidentialité (NCNDA) avant tout partage de noms, prix ou documents. Le paiement se fait uniquement par lettre de crédit irrévocable à vue, avec inspection SGS ou Bureau Veritas. Aucun frais initial.\n\nSeriez vous disponible pour un bref échange cette semaine?\n\n' + sigText;
  }else if(lang === 'pt'){
   out = 'Assunto: Consulta comercial sobre ' + cm + '\n\nOlá,\n\nSomos a AFRI-TITAN RESOURCES (PTY) LTD, da África do Sul, atuando no fornecimento de ' + cm + '.\n\nTrabalhamos sempre com assinatura prévia de NCNDA mútuo antes de partilhar nomes, preços ou documentos. O pagamento é apenas por carta de crédito irrevogável à vista, com inspeção SGS ou Bureau Veritas. Sem taxas adiantadas.\n\nPodemos agendar uma breve chamada esta semana?\n\n' + sigText;
  }else if(lang === 'ar'){
   out = 'Greeting (Arabic): السلام عليكم ورحمة الله وبركاته (As salamu alaykum)\nRespectful opening: تحية طيبة وبعد (Warm greetings)\nClosing: وتفضلوا بقبول فائق الاحترام والتقدير (With highest respect and appreciation)';
  }else{
   out = 'Greeting (Turkish): Merhaba, iyi günler dilerim (Hello, wishing you a good day)\nRespectful opening: Sayın Yetkili (Dear Sir or Madam)\nClosing: Saygılarımla (With my respects)';
  }
  byId('u1langout').value = out;
 });
 byId('u1langcopy').addEventListener('click', function(){ copyText(byId('u1langout').value); });
};

/* ---------- 3. Calls, Objections, Callbacks, Voicemail, Clocks, Holidays and Heat Map (27, 28, 29, 30, 37, 38, 40) ---------- */
hubAPI.u1CallsPanel = function(root){
 var callbacks = sharedList('u1_cb').filter(function(c){ return !c.done; }).sort(function(a,b){ return String(a.when||'').localeCompare(String(b.when||'')); });
 var today = todayStr();

 var OBJECTIONS = [
  ['Send your FCO and price first', 'We follow a strict rule: we sign a mutual NCNDA first, and we only issue an FCO when a signed written mandate is in place. That protects both sides.'],
  ['Can we do a bank transfer or deposit', 'No. AFRI-TITAN works only with irrevocable letter of credit at sight payable to AFRI-TITAN RESOURCES (PTY) LTD, and we never pay or ask for upfront fees or deposits.'],
  ['We already have a supplier', 'Understood. Many buyers keep a backup source for steady supply. May we send a short company profile so you have us on file when you need extra volume?'],
  ['Who handles inspection', 'Only SGS or Bureau Veritas. Both buyer and seller get an independent report before release.'],
  ['Can you supply gold or platinum', 'For gold and PGM we act as an introducer only, connecting vetted parties directly under NCNDA.'],
  ['Not interested right now', 'Thank you for your time. May I check back next quarter if your requirements change?']
 ];

 var VOICEMAILS = {
  chrome: 'Hello, this is ' + me().name + ' from AFRI-TITAN RESOURCES in South Africa calling about chrome supply. We work on mutual NCNDA and irrevocable LC at sight with SGS or Bureau Veritas inspection. Please call back or reply to our email. Thank you.',
  coal: 'Hello, this is ' + me().name + ' from AFRI-TITAN RESOURCES in South Africa calling regarding thermal or anthracite coal supply. We work on LC at sight with SGS inspection. Please call back at your convenience. Thank you.',
  manganese: 'Hello, this is ' + me().name + ' from AFRI-TITAN RESOURCES in South Africa calling about South African manganese ore supply. We work on mutual NCNDA and LC at sight. Please return my call when convenient. Thank you.',
  precious: 'Hello, this is ' + me().name + ' from AFRI-TITAN RESOURCES in South Africa. We act as an introducer only for gold and PGM transactions under mutual NCNDA. Please call back if you would like an introduction. Thank you.',
  logistics: 'Hello, this is ' + me().name + ' from AFRI-TITAN RESOURCES in South Africa calling about bulk mineral freight and port logistics. Please call back so we can share route details. Thank you.'
 };

 var h = '<div class="note">Call scripts with objection answers, one tap call outcomes, callback scheduler, voicemail scripts, country clocks, public holidays and reply heat map.</div>';

 /* #27 Call scripts + objections */
 h += '<div class="card"><h3>Call scripts and objection answers</h3>' +
  '<div class="hubactions">' + OBJECTIONS.map(function(o, i){ return '<button type="button" class="btn small" data-u1obj="' + i + '">' + esc(o[0]) + '</button>'; }).join('') + '</div>' +
  '<div id="u1objout" class="infobox" style="margin-top:8px">Tap any objection above to see the compliant AFRI-TITAN answer.</div></div>';

 /* #28 Call outcomes + #29 Callback scheduler */
 h += '<div class="card"><h3>Quick call outcome and callback scheduler</h3>' +
  '<div class="grid2"><input id="u1callco" placeholder="Company or contact name"><input id="u1callnote" placeholder="Short note"></div>' +
  '<div class="hubactions" style="margin-top:6px">' +
  ['No answer','Wrong number','Interested','Not interested'].map(function(o){ return '<button type="button" class="btn small" data-u1out="' + esc(o) + '">' + esc(o) + '</button>'; }).join('') +
  '</div>' +
  '<div class="grid2" style="margin-top:8px"><input type="date" id="u1cbdate" value="' + today + '"><input type="time" id="u1cbtime" value="10:00"></div>' +
  '<button type="button" class="btn small primary" id="u1addcb" style="margin-top:6px">Schedule callback</button>' +
  '<div style="margin-top:8px"><b>Upcoming callbacks (' + callbacks.length + ')</b></div>' +
  (callbacks.length ? callbacks.map(function(c){
   var due = c.when && c.when.slice(0, 10) <= today;
   return '<div class="hubitem"><b>' + esc(c.company) + '</b> <span class="chip ' + (due ? 'red' : 'gold') + '">' + esc(c.when) + '</span>' +
    '<div class="note">' + esc(c.note || '') + ' | Set by ' + esc(memberName(c.by) || '') + '</div>' +
    '<button type="button" class="btn small" data-u1cbdone="' + esc(c.key) + '">Mark done</button></div>';
  }).join('') : '<div class="note">No callbacks scheduled.</div>') + '</div>';

 /* #30 Voicemail scripts */
 h += '<div class="card"><h3>Voicemail scripts</h3>' +
  '<select id="u1vmsel"><option value="chrome">Chrome</option><option value="coal">Coal</option><option value="manganese">Manganese</option><option value="precious">Gold and PGM (introducer only)</option><option value="logistics">Logistics</option></select>' +
  '<pre class="msg" id="u1vmtxt" style="margin-top:6px">' + esc(VOICEMAILS.chrome) + '</pre>' +
  '<button type="button" class="btn small" id="u1vmcopy">Copy script</button></div>';

 /* #37 Time zone clocks + #38 Public holiday warning */
 var keyCountries = ['South Africa','China','India','United Arab Emirates','Turkey','Germany','United Kingdom','Netherlands','Singapore','Brazil','Mozambique','Zambia','Egypt','Morocco'];
 h += '<div class="card"><h3>Trading country clocks and public holidays today</h3><div class="grid2">' +
  keyCountries.map(function(c){
   var clk = u1LocalClock(c);
   var hol = u1HolidayToday(c);
   return '<div class="hubitem"><b>' + esc(c) + '</b> ' + (clk ? '<span class="chip ' + (clk.good ? 'green' : '') + '">' + esc(clk.day + ' ' + clk.time) + '</span>' : '') +
    (hol ? '<div class="warnbox" style="margin-top:4px;padding:4px 6px">Public holiday: ' + esc(hol) + '</div>' : '') + '</div>';
  }).join('') + '</div></div>';

 /* #40 Reply heat map */
 var days = ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];
 var slots = ['06 to 10','10 to 14','14 to 18','18 to 22'];
 var grid = {};
 var totalSamples = 0;
 sharedList('u1_reply').forEach(function(r){
  if(!r.at) return;
  var d = new Date(r.at); if(isNaN(d)) return;
  var di = (d.getDay() + 6) % 7;
  var hr = d.getHours();
  var si = hr < 10 ? 0 : hr < 14 ? 1 : hr < 18 ? 2 : 3;
  var k = di + ':' + si; grid[k] = (grid[k] || 0) + 1; totalSamples++;
 });
 (DATA.leads || []).forEach(function(l){
  var e = eff(l);
  if(e.status === 'replied' && e.sentDate){
   var d = new Date(e.sentDate + 'T10:00:00'); if(isNaN(d)) return;
   var di = (d.getDay() + 6) % 7;
   var k = di + ':1'; grid[k] = (grid[k] || 0) + 1; totalSamples++;
}};})();
