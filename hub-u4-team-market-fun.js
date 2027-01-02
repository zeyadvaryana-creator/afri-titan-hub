(function(){window.afriHubModules=window.afriHubModules||{};window.afriHubModules["hub-u4-team-market-fun"]=function(env){with(env){
/* AFRI-TITAN Hub Stage 4: Team (61 to 75), Market (86 to 95), Look and Fun (96 to 100) */
(function(){

/* ---------- #97 Reply sound and vibration ---------- */
window.u4ReplyAlert = function(){
 try{
  if(localStorage.getItem('afriReplySound.v1') === 'off') return;
  if(navigator.vibrate) navigator.vibrate([120, 60, 120]);
  var AC = window.AudioContext || window.webkitAudioContext;
  if(!AC) return;
  var ctx = new AC();
  [523.25, 659.25, 783.99].forEach(function(freq, i){
   var o = ctx.createOscillator(), g = ctx.createGain();
   o.type = 'sine'; o.frequency.value = freq;
   g.gain.setValueAtTime(0.08, ctx.currentTime + i * 0.09);
   g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + i * 0.09 + 0.18);
   o.connect(g); g.connect(ctx.destination);
   o.start(ctx.currentTime + i * 0.09); o.stop(ctx.currentTime + i * 0.09 + 0.19);
  });
 }catch(e){}
};

/* ---------- #66 Announcements banner and #96 Home screen Today widget ---------- */
onHub('tabTop', function(tab){
 if(!DATA) return '';
 var out = '';
 var ann = sharedGet('u4_announce');
 if((tab === 'today' || tab === 'team') && ann && ann.text){
  out += '<div class="infobox" style="border-left:4px solid #d97706"><b>Team announcement:</b> ' + esc(ann.text) +
   ' <span class="note">(' + esc(memberName(ann.by) || '') + ', ' + esc((ann.at || '').slice(0, 10)) + ')</span></div>';
 }
 if(tab === 'today'){
  var today = todayStr();
  var myTasks = sharedList('u4_task').filter(function(t){ return t.owner === ME && t.status !== 'Done'; });
  var dueTasks = myTasks.filter(function(t){ return t.due && t.due <= today; });
  var myCbs = sharedList('u1_cb').filter(function(c){ return !c.done && c.when && c.when.slice(0, 10) <= today; });
  var cap = typeof window.u1MailboxCap === 'function' ? window.u1MailboxCap(ME) : (DATA.dailyCap || 15);
  var left = Math.max(0, cap - usedToday('email', ME));
  var quizDone = !!(sharedGet('u4_quiz:' + ME) && sharedGet('u4_quiz:' + ME).passed);
  out += '<div class="card" style="margin-bottom:10px"><h3>Today at a glance (' + esc(me() ? me().name : '') + ')</h3>' +
   '<div class="row" style="gap:8px;flex-wrap:wrap">' +
   '<span class="chip ' + (left > 0 ? 'green' : 'red') + '">Emails left today: ' + left + '/' + cap + '</span>' +
   '<span class="chip ' + (dueTasks.length ? 'red' : 'green') + '">Tasks due: ' + dueTasks.length + ' (Open: ' + myTasks.length + ')</span>' +
   '<span class="chip ' + (myCbs.length ? 'gold' : '') + '">Callbacks due: ' + myCbs.length + '</span>' +
   '<span class="chip ' + (quizDone ? 'green' : 'gold') + '">Rule quiz: ' + (quizDone ? 'Passed' : 'Not yet taken') + '</span>' +
   '</div></div>';
 }
 return out;
});

/* ---------- Panel 1: Team Workspace (61 to 75, 97, 99) ---------- */
hubAPI.u4TeamPanel = function(root){
 var today = todayStr();
 var isDir = (ME === 'zeyad' || ME === 'lucky');
 var team = DATA.team || [];
 var checkins = sharedList('u4_checkin').filter(function(c){ return c.date === today; });
 var tasks = sharedList('u4_task');
 var luckyQ = sharedList('u4_luckyq').sort(function(a,b){ return String(b.at||'').localeCompare(String(a.at||'')); });
 var cal = sharedList('u4_cal').sort(function(a,b){ return String(a.when||'').localeCompare(String(b.when||'')); });
 var cnotes = sharedList('u4_callnotes').sort(function(a,b){ return String(b.at||'').localeCompare(String(a.at||'')); });
 var mistakes = sharedList('u4_mistake').sort(function(a,b){ return String(b.at||'').localeCompare(String(a.at||'')); });
 var kudos = sharedList('u4_kudos').sort(function(a,b){ return String(b.at||'').localeCompare(String(a.at||'')); });
 var trainRec = sharedGet('u4_train:' + ME) || {steps:{}};
 var quizRec = sharedGet('u4_quiz:' + ME) || {};
 var soundOn = localStorage.getItem('afriReplySound.v1') !== 'off';

 /* #62 Replies leaderboard */
 var replyCounts = {};
 team.forEach(function(m){ replyCounts[m.id] = 0; });
 (DATA.leads || []).forEach(function(l){
  var e = eff(l);
  if(e.status === 'replied'){
   var who = (state.leads[l.id] && state.leads[l.id].sentBy) || l.assignee || '';
   if(who && replyCounts[who] !== undefined) replyCounts[who]++;
  }
 });
 sharedList('u1_reply').forEach(function(r){ if(r.by && replyCounts[r.by] !== undefined) replyCounts[r.by]++; });
 var lb = team.map(function(m){ return {id:m.id, name:m.name, replies:replyCounts[m.id] || 0, sends:usedToday('email', m.id)}; })
  .sort(function(a,b){ return b.replies - a.replies || b.sends - a.sends; });

 var h = '<div class="note">Daily check in, replies leaderboard, Lucky approval queue, task board (names only), shared calendar, pre call brief, after call notes, training path, rule quiz, mistake log, kudos, personal dashboard, weekly director report and monthly awards.</div>';

 /* #74 Personal dashboard + #97 Reply alert toggle */
 var myKudos = kudos.filter(function(k){ return k.to === ME; }).length;
 var myOpenTasks = tasks.filter(function(t){ return t.owner === ME && t.status !== 'Done'; }).length;
 h += '<div class="card"><h3>Personal dashboard: ' + esc(me().name) + '</h3>' +
  '<div class="row" style="gap:8px;flex-wrap:wrap">' +
  '<span class="chip green">My replies: ' + (replyCounts[ME] || 0) + '</span>' +
  '<span class="chip">My open tasks: ' + myOpenTasks + '</span>' +
  '<span class="chip gold">Kudos received: ' + myKudos + '</span>' +
  '<span class="chip ' + (quizRec.passed ? 'green' : 'red') + '">Rule quiz: ' + (quizRec.passed ? 'Passed' : 'Required before sending') + '</span>' +
  '</div><div class="hubactions" style="margin-top:8px">' +
  '<label class="hubinline"><input type="checkbox" id="u4soundtog"' + (soundOn ? ' checked' : '') + '> Sound and vibration on reply</label>' +
  '<button type="button" class="btn small" id="u4soundtest">Test alert</button></div></div>';

 /* #66 Announcements editor (Zeyad and Lucky) */
 if(isDir){
  var curAnn = (sharedGet('u4_announce') || {}).text || '';
  h += '<div class="card"><h3>Team announcements banner</h3>' +
   '<div class="row"><input id="u4anntxt" value="' + esc(curAnn) + '" placeholder="Post a short team announcement" style="flex:1">' +
   '<button type="button" class="btn small primary" id="u4annsave">Publish banner</button>' +
   '<button type="button" class="btn small" id="u4annclr">Clear</button></div></div>';
 }

 /* #61 Daily check in */
 h += '<div class="card"><h3>Daily check in (3 taps)</h3>' +
  '<div class="grid2"><input id="u4ci1" placeholder="1. What I did today"><input id="u4ci2" placeholder="2. What I will do next"></div>' +
  '<div class="row" style="margin-top:6px"><input id="u4ci3" placeholder="3. What is blocking me (or None)" style="flex:1"><button type="button" class="btn small primary" id="u4cisave">Post check in</button></div>' +
  (checkins.length ? '<div style="margin-top:8px">' + checkins.map(function(c){
   return '<div class="hubitem"><b>' + esc(memberName(c.by) || '') + '</b><div class="note">Did: ' + esc(c.did) + ' | Next: ' + esc(c.next) + ' | Blocker: ' + esc(c.blocker || 'None') + '</div></div>';
  }).join('') : '<div class="note" style="margin-top:6px">No check ins posted today yet.</div>') + '</div>';

 /* #62 Replies leaderboard */
 h += '<div class="card"><h3>Replies leaderboard</h3>' +
  '<table class="mini"><thead><tr><th>Rank</th><th>Name</th><th>Replies</th><th>Sends today</th></tr></thead><tbody>' +
  lb.map(function(x, i){ return '<tr><td>' + (i + 1) + '</td><td><b>' + esc(x.name) + '</b></td><td><span class="chip green">' + x.replies + '</span></td><td>' + x.sends + '</td></tr>'; }).join('') +
  '</tbody></table></div>';

 /* #64 Task board (names only) + #65 Due dates and reminders */
 h += '<div class="card"><h3>Task board (names only, with due dates)</h3>' +
  '<div class="grid2"><input id="u4ttitle" placeholder="Task description"><select id="u4towner">' +
  team.map(function(m){ return '<option value="' + esc(m.id) + '"' + (m.id === ME ? ' selected' : '') + '>' + esc(m.name) + '</option>'; }).join('') + '</select></div>' +
  '<div class="row" style="margin-top:6px"><input type="date" id="u4tdue" value="' + today + '"><button type="button" class="btn small primary" id="u4tadd">Add task</button></div>' +
  '<div style="margin-top:8px">' + (tasks.length ? tasks.map(function(t){
   var overdue = t.status !== 'Done' && t.due && t.due < today;
   return '<div class="hubitem"><b>' + esc(t.title) + '</b> <span class="chip ' + (t.status === 'Done' ? 'green' : overdue ? 'red' : 'gold') + '">' + esc(t.status) + '</span>' +
    '<div class="note">Owner: ' + esc(memberName(t.owner) || '') + ' | Due: ' + esc(t.due || 'No date') + (overdue ? ' (OVERDUE)' : '') + '</div>' +
    '<div class="hubactions">' + ['To do','Doing','Done'].map(function(st){ return '<button type="button" class="btn small" data-u4tmove="' + esc(t.key) + '" data-u4tst="' + st + '">' + st + '</button>'; }).join('') + '</div></div>';
  }).join('') : '<div class="note">No tasks added yet.</div>') + '</div></div>';

 /* #63 Lucky approval queue */
 h += '<div class="card"><h3>Lucky approval queue (' + luckyQ.filter(function(x){ return x.status === 'Waiting'; }).length + ' waiting)</h3>' +
  '<div class="row"><input id="u4lqitem" placeholder="Item needing director approval (for example NCNDA or buyer deal)" style="flex:1"><button type="button" class="btn small primary" id="u4lqadd">Submit for approval</button></div>' +
  (luckyQ.length ? '<div style="margin-top:8px">' + luckyQ.slice(0, 15).map(function(x){
   return '<div class="hubitem"><b>' + esc(x.item) + '</b> <span class="chip ' + (x.status === 'Approved' ? 'green' : x.status === 'Changes needed' ? 'red' : 'gold') + '">' + esc(x.status) + '</span>' +
    '<div class="note">From ' + esc(memberName(x.by) || '') + ' on ' + esc((x.at || '').slice(0, 10)) + '</div>' +
    (isDir && x.status === 'Waiting' ? '<div class="hubactions"><button type="button" class="btn small primary" data-u4lqdec="' + esc(x.key) + '" data-u4lqst="Approved">Approve</button><button type="button" class="btn small" data-u4lqdec="' + esc(x.key) + '" data-u4lqst="Changes needed">Needs changes</button></div>' : '') + '</div>';
  }).join('') : '') + '</div>';

 /* #67 Shared calendar + #68 Pre call brief + #69 After call notes */
 h += '<div class="card"><h3>Shared call calendar, pre call brief and after call notes</h3>' +
  '<div class="note">Reminder: Never create AFRI-TITAN calendar invites from a personal Gmail. Email meeting links from the company address.</div>' +
  '<div class="grid2" style="margin-top:6px"><input id="u4calwho" placeholder="Buyer or seller name"><input id="u4calwhen" type="datetime-local"></div>' +
  '<div class="grid2" style="margin-top:6px"><input id="u4calag" placeholder="Exact agenda"><input id="u4calnext" placeholder="One concrete next step to leave the call with"></div>' +
  '<div class="hubactions" style="margin-top:6px"><button type="button" class="btn small primary" id="u4caladd">Add to shared calendar</button><button type="button" class="btn small" id="u4briefgen">Generate pre call brief</button></div>' +
  '<textarea id="u4briefout" rows="4" style="margin-top:6px" placeholder="Pre call brief (cameras on, agenda and one concrete next step)"></textarea>' +
  (cal.length ? '<div style="margin-top:8px"><b>Upcoming calls (' + cal.length + ')</b>' + cal.slice(0, 8).map(function(c){
   return '<div class="hubitem"><b>' + esc(c.who) + '</b> <span class="chip gold">' + esc((c.when || '').replace('T', ' ')) + '</span><div class="note">Agenda: ' + esc(c.agenda || '') + ' | Next step: ' + esc(c.nextStep || '') + '</div></div>';
  }).join('') + '</div>' : '') +
  '<div style="margin-top:10px;border-top:1px solid #e2e8f0;padding-top:8px"><b>After call notes</b>' +
  '<div class="grid2" style="margin-top:4px"><input id="u4cnwho" placeholder="Counterparty"><input id="u4cnnext" placeholder="Agreed next step and date"></div>' +
  '<textarea id="u4cntxt" rows="2" style="margin-top:4px" placeholder="Key points, terms discussed and any red flags"></textarea>' +
  '<button type="button" class="btn small" id="u4cnsave" style="margin-top:4px">Save after call notes</button>' +
  (cnotes.length ? cnotes.slice(0, 5).map(function(n){ return '<div class="hubitem"><b>' + esc(n.who) + '</b> <span class="note">' + esc((n.at||'').slice(0,10)) + ' by ' + esc(memberName(n.by)||'') + '</span><div>' + esc(n.notes) + '</div><div class="note">Next: ' + esc(n.next || '') + '</div></div>'; }).join('') : '') + '</div></div>';

 /* #70 Training path + #71 Rule quiz required before sending */
 var trainSteps = ['Read company rules (NCNDA first, no upfront fees, LC at sight only)','Check SGS or Bureau Veritas inspection rule','Learn to copy all 5 team addresses on deal and outreach emails','Pass the 5 question Rule Quiz below','Complete first vetted outreach using the pre send guard'];
 var trainDoneCount = trainSteps.filter(function(_, i){ return !!(trainRec.steps && trainRec.steps[i]); }).length;
 h += '<div class="card"><h3>Training path (' + trainDoneCount + '/' + trainSteps.length + ') and Rule Quiz</h3>' +
  trainSteps.map(function(st, i){
   return '<label class="chk' + (trainRec.steps && trainRec.steps[i] ? ' done' : '') + '" style="display:block;margin:3px 0"><input type="checkbox" data-u4tr="' + i + '"' + (trainRec.steps && trainRec.steps[i] ? ' checked' : '') + '> ' + esc(st) + '</label>';
  }).join('') +
  '<div style="margin-top:10px;border-top:1px solid #e2e8f0;padding-top:8px"><b>Company Rule Quiz (required before sending outreach)</b> ' +
  (quizRec.passed ? '<span class="chip green">Passed on ' + esc(quizRec.date || '') + '</span>' : '<span class="chip red">Not passed yet</span>') +
  '<div class="hubitem">1. What must be signed before sharing names, prices or documents?<br><select id="u4q1"><option value="">Select</option><option value="ok">Mutual NCNDA</option><option value="no">Verbal agreement</option></select></div>' +
  '<div class="hubitem">2. What is the only payment method AFRI-TITAN accepts?<br><select id="u4q2"><option value="">Select</option><option value="no">Bank transfer or deposit</option><option value="ok">Irrevocable LC at sight payable to AFRI-TITAN RESOURCES (PTY) LTD</option></select></div>' +
  '<div class="hubitem">3. Which inspection agencies are allowed?<br><select id="u4q3"><option value="">Select</option><option value="ok">SGS or Bureau Veritas only</option><option value="no">Any local lab</option></select></div>' +
  '<div class="hubitem">4. When can we issue an offer or FCO?<br><select id="u4q4"><option value="">Select</option><option value="no">Any time a buyer asks</option><option value="ok">Only with a signed written mandate on file</option></select></div>' +
  '<div class="hubitem">5. For gold and PGM, what is our role?<br><select id="u4q5"><option value="">Select</option><option value="ok">Introducer only</option><option value="no">Direct exporter</option></select></div>' +
  '<button type="button" class="btn small primary" id="u4qsub" style="margin-top:6px">Submit Rule Quiz</button></div></div>';

 /* #72 Mistake log + #73 Kudos */
 h += '<div class="grid2"><div class="card"><h3>Mistake log (' + mistakes.length + ')</h3>' +
  '<input id="u4mwhat" placeholder="What happened"><input id="u4mfix" placeholder="Rule so it never happens again" style="margin-top:6px">' +
  '<button type="button" class="btn small" id="u4msave" style="margin-top:6px">Log mistake</button>' +
  mistakes.slice(0, 6).map(function(m){ return '<div class="hubitem"><b>' + esc(m.what) + '</b><div class="note">Fix: ' + esc(m.fix) + ' (' + esc((m.at||'').slice(0,10)) + ')</div></div>'; }).join('') + '</div>' +
  '<div class="card"><h3>Kudos wall (' + kudos.length + ')</h3>' +
  '<select id="u4kto">' + team.map(function(m){ return '<option value="' + esc(m.id) + '">' + esc(m.name) + '</option>'; }).join('') + '</select>' +
  '<input id="u4kmsg" placeholder="Thank a teammate for great work" style="margin-top:6px">' +
  '<button type="button" class="btn small primary" id="u4ksend" style="margin-top:6px">Send kudos</button>' +
  kudos.slice(0, 6).map(function(k){ return '<div class="hubitem"><b>' + esc(memberName(k.to) || '') + '</b> <span class="chip gold">Kudos</span><div>' + esc(k.msg) + '</div><div class="note">From ' + esc(memberName(k.by) || '') + '</div></div>'; }).join('') + '</div></div>';

 /* #99 Monthly team awards page */
 var topReplier = lb[0] ? lb[0].name + ' (' + lb[0].replies + ' replies)' : 'None yet';
 var kudosBy = {}; kudos.forEach(function(k){ kudosBy[k.to] = (kudosBy[k.to] || 0) + 1; });
 var topKudosId = Object.keys(kudosBy).sort(function(a,b){ return kudosBy[b] - kudosBy[a]; })[0];
 var topKudos = topKudosId ? memberName(topKudosId) + ' (' + kudosBy[topKudosId] + ' kudos)' : 'None yet';
 h += '<div class="card"><h3>Monthly team awards</h3>' +
  '<div class="grid2"><div class="hubitem"><b>Top Reply Winner</b><div class="note">' + esc(topReplier) + '</div></div>' +
  '<div class="hubitem"><b>Teammate of the Month (Kudos)</b><div class="note">' + esc(topKudos) + '</div></div>' +
  '<div class="hubitem"><b>Daily Check ins Today</b><div class="note">' + checkins.length + ' of ' + team.length + ' teammates checked in</div></div>' +
  '<div class="hubitem"><b>Tasks Completed</b><div class="note">' + tasks.filter(function(t){ return t.status === 'Done'; }).length + ' tasks done</div></div></div></div>';

 /* #75 Weekly report view for Zeyad and Lucky */
 if(isDir){
  var repText = 'AFRI-TITAN Weekly Team Summary (' + today + ')\n' +
   'Total leads: ' + (DATA.leads || []).length + '\n' +
   'Replies leaderboard top: ' + topReplier + '\n' +
   'Check ins today: ' + checkins.length + '\n' +
   'Open tasks: ' + tasks.filter(function(t){ return t.status !== 'Done'; }).length + ' | Done: ' + tasks.filter(function(t){ return t.status === 'Done'; }).length + '\n' +
   'Lucky approval queue waiting: ' + luckyQ.filter(function(x){ return x.status === 'Waiting'; }).length + '\n' +
   'Mistakes logged: ' + mistakes.length;
  h += '<div class="card"><h3>Weekly report view (Zeyad and Lucky)</h3>' +
   '<pre class="msg">' + esc(repText) + '</pre>' +
   '<button type="button" class="btn small primary" id="u4repcopy">Copy weekly report</button></div>';
 }

 root.innerHTML = h;

 byId('u4soundtog').addEventListener('change', function(){ localStorage.setItem('afriReplySound.v1', this.checked ? 'on' : 'off'); });
 byId('u4soundtest').addEventListener('click', function(){ window.u4ReplyAlert(); toast('Reply alert played'); });
 if(byId('u4annsave')) byId('u4annsave').addEventListener('click', function(){
  sharedSet('u4_announce', 'u4_announce', {text:(byId('u4anntxt').value||'').trim(), at:new Date().toISOString()}, undefined, false);
  toast('Announcement published'); hubAPI.u4TeamPanel(root);
 });
 if(byId('u4annclr')) byId('u4annclr').addEventListener('click', function(){
  sharedSet('u4_announce', 'u4_announce', {text:'', at:new Date().toISOString()}, undefined, false);
  toast('Announcement cleared'); hubAPI.u4TeamPanel(root);
 });
 byId('u4cisave').addEventListener('click', function(){
  var d1 = (byId('u4ci1').value||'').trim(), d2 = (byId('u4ci2').value||'').trim(), d3 = (byId('u4ci3').value||'').trim();
  if(!d1 && !d2){ toast('Enter what you did or will do'); return; }
  sharedSet('u4_checkin:' + ME + ':' + today, 'u4_checkin', {date:today, did:d1, next:d2, blocker:d3 || 'None'}, undefined, false);
  toast('Daily check in saved'); hubAPI.u4TeamPanel(root);
 });
 byId('u4tadd').addEventListener('click', function(){
  var title = (byId('u4ttitle').value||'').trim(); if(!title){ toast('Enter task description'); return; }
  sharedSet('u4_task:' + hubId(), 'u4_task', {title:title, owner:byId('u4towner').value, due:byId('u4tdue').value, status:'To do'}, undefined, false);
  toast('Task added'); hubAPI.u4TeamPanel(root);
 });
 Array.from(root.querySelectorAll('[data-u4tmove]')).forEach(function(b){
  b.addEventListener('click', function(){
   var k = b.getAttribute('data-u4tmove'), old = sharedGet(k);
   if(old){ sharedSet(k, 'u4_task', Object.assign({}, old, {status:b.getAttribute('data-u4tst')}), undefined, false); hubAPI.u4TeamPanel(root); }
  });
 });
 byId('u4lqadd').addEventListener('click', function(){
  var item = (byId('u4lqitem').value||'').trim(); if(!item){ toast('Enter approval item'); return; }
  sharedSet('u4_luckyq:' + hubId(), 'u4_luckyq', {item:item, status:'Waiting', at:new Date().toISOString()}, undefined, false);
  toast('Submitted to Lucky approval queue'); hubAPI.u4TeamPanel(root);
 });
 Array.from(root.querySelectorAll('[data-u4lqdec]')).forEach(function(b){
  b.addEventListener('click', function(){
   var k = b.getAttribute('data-u4lqdec'), old = sharedGet(k);
   if(old){ sharedSet(k, 'u4_luckyq', Object.assign({}, old, {status:b.getAttribute('data-u4lqst')}), undefined, false); hubAPI.u4TeamPanel(root); }
  });
 });
 byId('u4caladd').addEventListener('click', function(){
  var who = (byId('u4calwho').value||'').trim(), when = byId('u4calwhen').value;
  if(!who || !when){ toast('Enter counterparty and date and time'); return; }
  sharedSet('u4_cal:' + hubId(), 'u4_cal', {who:who, when:when, agenda:(byId('u4calag').value||'').trim(), nextStep:(byId('u4calnext').value||'').trim()}, undefined, false);
  toast('Call added to shared calendar'); hubAPI.u4TeamPanel(root);
 });
 byId('u4briefgen').addEventListener('click', function(){
  var who = (byId('u4calwho').value || 'Counterparty').trim();
  var ag = (byId('u4calag').value || 'Confirm commodity specs, tonnage, mutual NCNDA and irrevocable LC at sight').trim();
  var nx = (byId('u4calnext').value || 'Agree signed mutual NCNDA within 48 hours').trim();
  byId('u4briefout').value = 'PRE CALL BRIEF (Zeyad and Lucky)\nCall with: ' + who + '\n1. Cameras on: Yes, both directors on camera.\n2. Agenda: ' + ag + '\n3. One concrete next step to leave with: ' + nx + '\nStanding checks: NCNDA first, irrevocable LC at sight only, SGS or Bureau Veritas inspection, no upfront fees.';
 });
 byId('u4cnsave').addEventListener('click', function(){
  var who = (byId('u4cnwho').value||'').trim(), notes = (byId('u4cntxt').value||'').trim();
  if(!who || !notes){ toast('Enter counterparty and call notes'); return; }
  sharedSet('u4_callnotes:' + hubId(), 'u4_callnotes', {who:who, notes:notes, next:(byId('u4cnnext').value||'').trim(), at:new Date().toISOString()}, undefined, false);
  toast('After call notes saved'); hubAPI.u4TeamPanel(root);
 });
 Array.from(root.querySelectorAll('[data-u4tr]')).forEach(function(cb){
  cb.addEventListener('change', function(){
   var steps = Object.assign({}, trainRec.steps || {}); steps[cb.getAttribute('data-u4tr')] = cb.checked;
   sharedSet('u4_train:' + ME, 'u4_train', {steps:steps}, undefined, false);
  });
 });
 byId('u4qsub').addEventListener('click', function(){
  var ok = ['u4q1','u4q2','u4q3','u4q4','u4q5'].every(function(id){ return byId(id).value === 'ok'; });
  if(!ok){ toast('One or more answers are wrong. Review company rules and try again.'); return; }
  sharedSet('u4_quiz:' + ME, 'u4_quiz', {passed:true, date:today}, undefined, false);
  toast('Rule quiz passed! Outreach sending unlocked.'); hubAPI.u4TeamPanel(root);
 });
 byId('u4msave').addEventListener('click', function(){
  var what = (byId('u4mwhat').value||'').trim(), fix = (byId('u4mfix').value||'').trim();
  if(!what){ toast('Enter what happened'); return; }
  sharedSet('u4_mistake:' + hubId(), 'u4_mistake', {what:what, fix:fix, at:new Date().toISOString()}, undefined, false);
  toast('Mistake logged'); hubAPI.u4TeamPanel(root);
 });
 byId('u4ksend').addEventListener('click', function(){
  var msg = (byId('u4kmsg').value||'').trim(); if(!msg){ toast('Write a short kudos note'); return; }
  sharedSet('u4_kudos:' + hubId(), 'u4_kudos', {to:byId('u4kto').value, msg:msg, at:new Date().toISOString()}, undefined, false);
  toast('Kudos sent'); hubAPI.u4TeamPanel(root);
 });
 if(byId('u4repcopy')) byId('u4repcopy').addEventListener('click', function(){ copyText(repText); });
};

/* ---------- Panel 2: Market Intelligence (86 to 95) ---------- */
hubAPI.u4MarketPanel = function(root){
 var alerts = sharedList('u4_palert');
 var mnotes = sharedList('u4_mnotes').sort(function(a,b){ return String(b.date||'').localeCompare(String(a.date||'')); });
 var comps = sharedList('u4_comp');
 var dieselLog = sharedList('u4_diesel').sort(function(a,b){ return String(b.date||'').localeCompare(String(a.date||'')); });
 var mcal = sharedList('u4_mcal');

 var GRADES = [
  ['Chrome Ore', '40 to 42% Cr2O3 Concentrate', 'Cr:Fe 1.3:1 min, fines', 'China (Tianjin, Lianyungang)'],
  ['Chrome Ore', '38 to 40% Cr2O3 Lumpy', '10 to 150mm lumpy', 'China, India ferrochrome plants'],
  ['Thermal Coal', 'RB1 (6,000 kcal/kg NAR)', 'Ash max 15%, Sulphur <1%', 'Europe, India, Asia'],
  ['Thermal Coal', 'RB3 (4,800 kcal/kg NAR)', 'Ash max 26%, Sulphur <1%', 'India, Pakistan, Africa'],
  ['Anthracite', 'Low volatile metallurgical', 'Fixed carbon 78 to 82%', 'Steel and ferroalloy smelters'],
  ['Manganese Ore', '36 to 38% Mn Semi carbonate', '6 to 75mm lumpy', 'China, India, Malaysia'],
  ['Manganese Ore', '44% Mn High grade', 'Low phosphorus', 'Alloy smelters globally'],
  ['Copper', 'Grade A Cathode (99.99%)', 'LME specification', 'Wire rod and cable makers']
 ];

 var RISKS = [
  ['South Africa', 'Low to medium', 'Transnet rail and port delays; verify mine permits and SGS at port'],
  ['China', 'Low to medium', 'Prefer top tier bank irrevocable LC at sight; confirm port discharge terms'],
  ['India', 'Low to medium', 'Check LC issuing bank rating; strict moisture and grade specs'],
  ['Mozambique', 'Medium', 'Maputo and Beira border transit times; confirm corridor haulage permits'],
  ['DRC and Zambia', 'Medium to high', 'Cross border export permits and Kasumbalesa queue times; verified mandates only'],
  ['West Africa', 'Medium to high', 'High upfront fee scam rate; strict CIPC or registry vetting and LC at sight only'],
  ['UAE and Turkey', 'Low to medium', 'Verify end buyer vs intermediary chain; insist on top tier bank LC']
 ];

 var EVENTS_2027 = [
  ['2027-01-06', 'SA DMRE monthly fuel price adjustment (first Wednesday)', 'South Africa'],
  ['2027-02-08', 'Investing in African Mining Indaba 2027', 'Cape Town, South Africa'],
  ['2027-03-03', 'SA DMRE monthly fuel price adjustment', 'South Africa'],
  ['2027-05-18', 'Coaltrans Asia (annual thermal coal gathering)', 'Asia'],
  ['2027-10-11', 'LME Week 2027 (London Metal Exchange)', 'London, UK']
 ];

 var h = '<div class="note">Price history charts, price alerts, freight trend links, SA diesel tracker, weekly chrome, coal and manganese notes, competitor watch, country risk flags, commodity photo gallery, grade table and 2027 market calendar.</div>';

 /* #86 Price history chart + #87 Price alerts */
 h += '<div class="card"><h3>Commodity price history chart and price alerts</h3>' +
  '<div class="note">Uses only verified free price records loaded in commodities.json with source and date. No invented prices.</div>' +
  '<div id="u4chartbox" style="margin:8px 0"><div class="note">Loading commodity records...</div></div>' +
  '<div class="grid2"><input id="u4pacomm" placeholder="Commodity (for example Chrome 40 to 42%)"><input type="number" id="u4patarget" placeholder="Target USD/MT"></div>' +
  '<div class="row" style="margin-top:6px"><select id="u4padir"><option value="above">Alert when above</option><option value="below">Alert when below</option></select>' +
  '<button type="button" class="btn small primary" id="u4paadd">Save price alert</button></div>' +
  (alerts.length ? '<div style="margin-top:6px">' + alerts.map(function(a){ return '<div class="hubitem"><b>' + esc(a.commodity) + '</b> <span class="chip gold">' + esc(a.dir) + ' USD ' + esc(a.target) + '</span></div>'; }).join('') : '') + '</div>';

 /* Bulk shipping trend + #89 SA diesel price tracker */
 h += '<div class="grid2"><div class="card"><h3>Freight index (Baltic Dry)</h3>' +
  '<div class="note">Live BDI feeds require a paid licence. Use these free public trackers and verify dates before quoting CIF:</div>' +
  '<div class="hubactions" style="margin-top:6px"><a class="btn small primary" target="_blank" rel="noopener" href="https://tradingeconomics.com/commodity/baltic">TradingEconomics BDI</a>' +
  '<a class="btn small" target="_blank" rel="noopener" href="https://www.hellenicshippingnews.com/">Hellenic Shipping News</a></div></div>' +
  '<div class="card"><h3>South Africa diesel price tracker (DMRE)</h3>' +
  '<div class="note">Official wholesale diesel prices are published monthly by DMRE on the first Wednesday.</div>' +
  '<a class="btn small primary" target="_blank" rel="noopener" href="https://www.energy.gov.za/files/esources/petroleum/petroleum_arch.html" style="margin:6px 0;display:inline-block">Open official DMRE archive</a>' +
  '<div class="grid2"><input type="date" id="u4ddate" value="' + todayStr() + '"><input id="u4dval" placeholder="Gauteng 50ppm ZAR/litre"></div>' +
  '<button type="button" class="btn small" id="u4dadd" style="margin-top:6px">Log official DMRE figure</button>' +
  (dieselLog.length ? dieselLog.slice(0, 4).map(function(d){ return '<div class="hubitem"><b>' + esc(d.date) + '</b>: ZAR ' + esc(d.val) + '/L <span class="note">(DMRE)</span></div>'; }).join('') : '<div class="note" style="margin-top:4px">No DMRE figures logged yet.</div>') + '</div></div>';

 /* #90 Weekly chrome, coal and manganese notes */
 h += '<div class="card"><h3>Weekly chrome, coal and manganese market notes</h3>' +
  '<div class="grid2"><select id="u4mncomm"><option>Chrome</option><option>Coal</option><option>Manganese</option></select><input id="u4mnsrc" placeholder="Source (for example Metal Bulletin or port agent)"></div>' +
  '<textarea id="u4mntxt" rows="2" style="margin-top:6px" placeholder="Weekly market note (demand, port stocks, rail updates)"></textarea>' +
  '<button type="button" class="btn small primary" id="u4mnadd" style="margin-top:6px">Save weekly note</button>' +
  (mnotes.length ? mnotes.slice(0, 6).map(function(n){ return '<div class="hubitem"><b>' + esc(n.commodity) + '</b> <span class="chip gold">' + esc(n.date) + '</span> <span class="note">' + esc(n.source || '') + '</span><div>' + esc(n.text) + '</div></div>'; }).join('') : '') + '</div>';

 /* #91 Competitor watch + #92 Country risk flag */
 h += '<div class="grid2"><div class="card"><h3>Competitor watch (' + comps.length + ')</h3>' +
  '<input id="u4compname" placeholder="Trader company name"><input id="u4compnote" placeholder="Commodities, ports and notes" style="margin-top:6px">' +
  '<button type="button" class="btn small" id="u4compadd" style="margin-top:6px">Add to watch list</button>' +
  comps.slice(0, 8).map(function(c){ return '<div class="hubitem"><b>' + esc(c.name) + '</b><div class="note">' + esc(c.note || '') + '</div></div>'; }).join('') + '</div>' +
  '<div class="card"><h3>Country risk flags</h3>' +
  RISKS.map(function(r){ return '<div class="hubitem"><b>' + esc(r[0]) + '</b> <span class="chip ' + (r[1].indexOf('high') >= 0 ? 'red' : 'gold') + '">' + esc(r[1]) + '</span><div class="note">' + esc(r[2]) + '</div></div>'; }).join('') + '</div></div>';

 /* #94 Grade comparison table */
 h += '<div class="card"><h3>Commodity grade comparison table</h3>' +
  '<table class="mini"><thead><tr><th>Commodity</th><th>Grade</th><th>Key specs</th><th>Main markets</th></tr></thead><tbody>' +
  GRADES.map(function(g){ return '<tr><td><b>' + esc(g[0]) + '</b></td><td>' + esc(g[1]) + '</td><td>' + esc(g[2]) + '</td><td>' + esc(g[3]) + '</td></tr>'; }).join('') +
  '</tbody></table></div>';

 /* #93 Commodity photo gallery */
 h += '<div class="card"><h3>Commodity photo gallery</h3><div id="u4gallery" class="grid2"><div class="note">Loading commodity photos...</div></div></div>';

 /* #95 Market calendar */
 h += '<div class="card"><h3>2027 market calendar</h3>' +
  EVENTS_2027.concat(mcal.map(function(e){ return [e.date, e.title, e.place]; })).map(function(ev){
   return '<div class="hubitem"><b>' + esc(ev[0]) + '</b> | ' + esc(ev[1]) + ' <span class="note">' + esc(ev[2] || '') + '</span></div>';
  }).join('') +
  '<div class="grid2" style="margin-top:6px"><input type="date" id="u4mcdate" value="' + todayStr() + '"><input id="u4mctitle" placeholder="Add industry event"></div>' +
  '<button type="button" class="btn small" id="u4mcadd" style="margin-top:6px">Add event</button></div>';

 root.innerHTML = h;

 /* Load commodities.json for #86 chart and #93 gallery */
 fetch('./commodities.json').then(function(r){ return r.json(); }).then(function(cd){
  var items = (cd && cd.items) || [];
  var priced = items.filter(function(c){ return c.price && Number(c.price.value) > 0; }).slice(0, 12);
  var cb = byId('u4chartbox');
  if(cb){
   if(priced.length){
    var maxV = Math.max.apply(null, priced.map(function(c){ return Number(c.price.value) || 1; }));
    var bars = priced.map(function(c, i){
     var v = Number(c.price.value) || 0;
     var w = Math.max(8, Math.round(v / maxV * 200));
     return '<g transform="translate(0,' + (i * 22) + ')"><text x="0" y="14" font-size="11" fill="#334155">' + esc(c.name.slice(0, 18)) + '</text>' +
      '<rect x="130" y="3" width="' + w + '" height="14" rx="3" fill="#d97706"></rect>' +
      '<text x="' + (136 + w) + '" y="14" font-size="11" fill="#0f172a">' + esc(v + ' ' + (c.price.unit || '')) + ' (' + esc(c.price.date || '') + ')</text></g>';
    }).join('');
    cb.innerHTML = '<svg viewBox="0 0 480 ' + (priced.length * 22 + 8) + '" style="width:100%;max-width:560px;height:auto">' + bars + '</svg>';
   }else cb.innerHTML = '<div class="note">No priced commodity snapshots available.</div>';
  }
  var gal = byId('u4gallery');
  if(gal){
   var withImg = items.filter(function(c){ return c.image; }).slice(0, 16);
   gal.innerHTML = withImg.map(function(c){
    return '<div class="hubitem"><img src="./' + esc(c.image) + '" alt="' + esc(c.name) + '" loading="lazy" style="width:100%;height:96px;object-fit:cover;border-radius:8px"><div style="margin-top:4px"><b>' + esc(c.name) + '</b> <span class="note">' + esc(c.category || '') + '</span></div></div>';
   }).join('');
  }
 }).catch(function(){});

 byId('u4paadd').addEventListener('click', function(){
  var cm = (byId('u4pacomm').value||'').trim(), tg = byId('u4patarget').value;
  if(!cm || !tg){ toast('Enter commodity and target price'); return; }
  sharedSet('u4_palert:' + hubId(), 'u4_palert', {commodity:cm, target:tg, dir:byId('u4padir').value}, undefined, false);
  toast('Price alert saved'); hubAPI.u4MarketPanel(root);
 });
 byId('u4dadd').addEventListener('click', function(){
  var dt = byId('u4ddate').value, val = (byId('u4dval').value||'').trim();
  if(!dt || !val){ toast('Enter date and DMRE diesel price'); return; }
  sharedSet('u4_diesel:' + hubId(), 'u4_diesel', {date:dt, val:val}, undefined, false);
  toast('DMRE figure logged'); hubAPI.u4MarketPanel(root);
 });
 byId('u4mnadd').addEventListener('click', function(){
  var txt = (byId('u4mntxt').value||'').trim(); if(!txt){ toast('Enter market note'); return; }
  sharedSet('u4_mnotes:' + hubId(), 'u4_mnotes', {commodity:byId('u4mncomm').value, source:(byId('u4mnsrc').value||'').trim(), text:txt, date:todayStr()}, undefined, false);
  toast('Market note saved'); hubAPI.u4MarketPanel(root);
 });
 byId('u4compadd').addEventListener('click', function(){
  var name = (byId('u4compname').value||'').trim(), note = (byId('u4compnote').value||'').trim();
  if(!name){ toast('Enter competitor name'); return; }
  if(typeof window.u3BlockedHit === 'function' && window.u3BlockedHit(name + ' ' + note)){ toast('Blocked party cannot be added.'); return; }
  sharedSet('u4_comp:' + hubId(), 'u4_comp', {name:name, note:note}, undefined, false);
  toast('Competitor added'); hubAPI.u4MarketPanel(root);
 });
 byId('u4mcadd').addEventListener('click', function(){
  var title = (byId('u4mctitle').value||'').trim(); if(!title){ toast('Enter event title'); return; }
  sharedSet('u4_mcal:' + hubId(), 'u4_mcal', {date:byId('u4mcdate').value, title:title, place:'Team event'}, undefined, false);
  toast('Event added'); hubAPI.u4MarketPanel(root);
 });
};

/* ---------- Panel 3: #100 Company Story Timeline (using only verified DATA.company.timeline facts) ---------- */
hubAPI.u4StoryPanel = function(root){
 var items = (DATA.company && DATA.company.timeline) || [];
 var h = '<div class="note">AFRI-TITAN RESOURCES (PTY) LTD verified milestones from the Company Brain and hub records.</div>';
 if(!items.length){ root.innerHTML = h + '<div class="note">No timeline records loaded.</div>'; return; }
 h += '<div style="border-left:3px solid #d97706;padding-left:14px;margin-top:8px">' +
  items.map(function(it){
   return '<div class="hubitem" style="margin-bottom:10px"><span class="chip gold">' + esc(it.date || '') + '</span> <b>' + esc(it.title || '') + '</b>' +
    '<div style="margin-top:4px">' + esc(it.detail || '') + '</div>' +
    (it.source ? '<div class="note">Source: ' + esc(it.source) + '</div>' : '') + '</div>';
  }).join('') + '</div>';
 root.innerHTML = h;
};

/* ---------- #98 Three New Games: Freight Rate Racer, LC Checker Challenge, Spot the Scam Email ---------- */
window.u4StartGame = function(id, body){
 if(id === 'freightracer'){
  body.innerHTML = noteX('Steer your bulk ore vessel left or right to collect FOB and CIF charters (+25) and avoid port congestion storms. 3 lives.');
  var c = canvasX(body, 380), ctx = c.getContext('2d');
  body.insertAdjacentHTML('beforeend', '<div class="gamecontrols"><button class="btn" id="u4frL">Left</button><button class="btn" id="u4frR">Right</button></div>');
  var lane = 1, lanes = [75, 180, 285], objs = [], lives = 3, spawn = 0, spd = 170;
  function move(d){ if(!playing()) return; lane = Math.max(0, Math.min(2, lane + d)); gameSound('move'); }
  byId('u4frL').addEventListener('click', function(){ move(-1); });
  byId('u4frR').addEventListener('click', function(){ move(1); });
  G.move = move;
  G.step = function(dt){
   spawn += dt; spd += dt * 4;
   if(spawn > 0.72){
    spawn = 0;
    objs.push({lane:Math.floor(Math.random()*3), y:-20, kind:Math.random() < 0.55 ? 'cargo' : 'storm'});
   }
   ctx.fillStyle = '#0c4a6e'; ctx.fillRect(0, 0, 360, 380);
   ctx.strokeStyle = 'rgba(255,255,255,0.2)'; ctx.setLineDash([8, 8]);
   [128, 232].forEach(function(x){ ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, 380); ctx.stroke(); });
   ctx.setLineDash([]);
   for(var i = objs.length - 1; i >= 0; i--){
    var o = objs[i]; o.y += spd * dt;
    ctx.fillStyle = o.kind === 'cargo' ? '#fbbf24' : '#ef4444';
    ctx.beginPath(); ctx.arc(lanes[o.lane], o.y, 16, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#111'; ctx.font = 'bold 11px sans-serif'; ctx.textAlign = 'center';
    ctx.fillText(o.kind === 'cargo' ? 'CIF' : 'WAIT', lanes[o.lane], o.y + 4);
    if(o.y > 300 && o.y < 355 && o.lane === lane){
     if(o.kind === 'cargo'){ setGameScore(G.score + 25); gameSound('ok'); }
     else { lives--; gameSound('bad'); if(lives <= 0){ finishGame('Port congestion ended the voyage.'); return; } }
     objs.splice(i, 1); continue;
    }
    if(o.y > 400) objs.splice(i, 1);
   }
   ctx.fillStyle = '#f8fafc'; ctx.fillRect(lanes[lane] - 18, 312, 36, 38);
   ctx.fillStyle = '#0f172a'; ctx.font = 'bold 10px sans-serif'; ctx.fillText('SHIP', lanes[lane], 335);
   ctx.fillStyle = '#fff'; ctx.textAlign = 'left'; ctx.fillText('Lives: ' + lives, 10, 20);
  };
  loopGame(G.step);
  return true;
 }
 if(id === 'lcchecker' || id === 'spotscam'){
  var BANK = id === 'lcchecker' ? [
   ['Irrevocable Letter of Credit at sight, payable to AFRI-TITAN RESOURCES (PTY) LTD, SGS at load port.', true, 'Matches every AFRI-TITAN payment and inspection rule.'],
   ['Revocable Letter of Credit payable 90 days after bill of lading.', false, 'Revocable and 90 day deferred payment are not allowed.'],
   ['Irrevocable LC at sight payable to director personal bank account.', false, 'Never payable to a personal account. Company name only.'],
   ['Buyer pays 2% upfront facilitation fee before LC opens.', false, 'Upfront fees are strictly forbidden.'],
   ['Irrevocable documentary credit at sight, Bureau Veritas weight and quality certificate.', true, 'Compliant LC at sight with Bureau Veritas inspection.'],
   ['Payment by bank transfer after goods reach buyer warehouse.', false, 'Bank transfer on open account is not allowed. LC at sight only.']
  ] : [
   ['Official company domain email asking to sign mutual NCNDA before discussing chrome 42% specs.', true, 'Normal compliant first step.'],
   ['Urgent message demanding USD 1,500 ministry registration fee today to unlock a mine allocation.', false, 'Classic upfront fee scam. Walk away.'],
   ['Free webmail sender claiming to be a major bank officer attaching a Word file BCL.', false, 'Fake bank letter red flag. Banks do not send editable Word BCLs from free mail.'],
   ['Supplier asks to route LC payment to a private individual account for faster clearing.', false, 'Personal account payment switch scam.'],
   ['Verified buyer asks for SGS inspection at Richards Bay under irrevocable LC at sight.', true, 'Standard legitimate bulk trade terms.'],
   ['Broker insists you send a signed FCO immediately before any mandate or NCNDA is signed.', false, 'Breaks company rule: no FCO without a signed written mandate.']
  ];
  var idx = 0, correct = 0;
  function showQ(){
   if(idx >= BANK.length){ finishGame('Completed ' + correct + ' of ' + BANK.length + ' correctly.'); return; }
   var q = BANK[idx];
   body.innerHTML = '<div class="note">Case ' + (idx + 1) + ' of ' + BANK.length + '</div>' +
    '<div class="infobox" style="margin:8px 0;font-size:15px">' + esc(q[0]) + '</div>' +
    '<div class="hubactions"><button type="button" class="btn primary" id="u4gyes">' + (id === 'lcchecker' ? 'Accept LC' : 'Legit') + '</button>' +
    '<button type="button" class="btn" id="u4gno">' + (id === 'lcchecker' ? 'Reject LC' : 'Scam') + '</button></div>' +
    '<div id="u4gfb" style="margin-top:8px"></div>';
   function ans(choice){
    var ok = (choice === q[1]);
    if(ok){ correct++; setGameScore(G.score + 50); gameSound('ok'); } else gameSound('bad');
    byId('u4gfb').innerHTML = '<div class="' + (ok ? 'infobox' : 'warnbox') + '"><b>' + (ok ? 'Correct! +50' : 'Not quite.') + '</b> ' + esc(q[2]) + '</div>' +
     '<button type="button" class="btn small primary" id="u4gnext" style="margin-top:6px">Next</button>';
    byId('u4gyes').disabled = true; byId('u4gno').disabled = true;
    byId('u4gnext').addEventListener('click', function(){ idx++; showQ(); });
   }
   byId('u4gyes').addEventListener('click', function(){ ans(true); });
   byId('u4gno').addEventListener('click', function(){ ans(false); });
  }
  showQ();
  return true;
 }
 return false;
};
})();

}};})();
