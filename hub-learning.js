(function(){window.afriHubModules=window.afriHubModules||{};window.afriHubModules["hub-learning"]=function(env){with(env){

var LR_LESSONS=[
 {id:'first',title:'Your first contact with a buyer',text:[
 'Check the company website and published contact details. Confirm the product and quantity before discussing a deal.',
 'Use a short, personal message. Say clearly that AFRI TITAN does not hold stock and that a mutual NCNDA comes first.',
 'Record the result in the hub. Follow up on days 3, 7 and 14 if there is no reply. Stop if the person asks you to stop.'],
 q:'What should come before sharing supplier names or prices?',a:['A mutual NCNDA','A shipping booking','A final invoice'],correct:0,why:'Sign the mutual NCNDA first.'},
 {id:'mandate',title:'Checking a seller and a mandate',text:[
 'Ask for a signed written mandate naming AFRI TITAN RESOURCES (PTY) LTD. Do not make an offer without one.',
 'Verify every link between the producer and the person contacting you. A verbal promise is not enough.',
 'Check mining rights or permits quietly in the background. Keep conversations with sellers warm and friendly.'],
 q:'A seller gives you only a verbal promise. Can you send an offer?',a:['Yes, if the price is good','Yes, after a phone call','No, a signed written mandate is required'],correct:2,why:'Every offer needs a signed written mandate.'},
 {id:'payment',title:'Payment and inspection',text:[
 'Accept only an irrevocable documentary letter of credit at sight, payable to AFRI TITAN RESOURCES (PTY) LTD.',
 'Do not pay or request upfront fees or deposits. If someone asks for one, stop and tell Zeyad Varyana or Lucky Manana.',
 'Use only SGS or Bureau Veritas for inspection, and confirm the inspection directly with that company.'],
 q:'Which payment arrangement does AFRI TITAN accept?',a:['Payment into a personal account','An irrevocable LC at sight payable to the company','An upfront registration fee'],correct:1,why:'The LC must be irrevocable, payable at sight and in the company name.'},
 {id:'specs',title:'Reading a mineral specification',text:[
 'A grade tells you how much of the useful material is present. For example, Fe is iron and Cr2O3 is chromium oxide.',
 'Moisture, ash and sulphur can change the value of a shipment. Compare quotations for the same grade and the same delivery terms.',
 'Record the quantity, assay limits, origin and delivery point. Never treat an indicative market price as an offer.'],
 q:'Why check moisture in a mineral shipment?',a:['It can affect the quantity of dry material and the price','It replaces the need for inspection','It makes every grade identical'],correct:0,why:'Wet material contains water, so dry quantity and pricing may differ.'},
 {id:'shipping',title:'Delivery terms and shipping',text:[
 'FOB means the seller delivers the goods on board the vessel at the named port. CIF means the seller pays cost, insurance and freight to the named destination port.',
 'Always name the port. CFR includes cost and freight but does not require the seller to arrange insurance for the buyer.',
 'A bill of lading is issued for goods carried by sea. Logistics partners must sign an NCNDA first, and client rates must stay private.'],
 q:'Which term includes cost, insurance and freight to the destination port?',a:['FOB','EXW','CIF'],correct:2,why:'CIF includes cost, insurance and freight.'},
 {id:'safety',title:'Spotting a fraudulent counterparty',text:[
 'Compare the sender email domain with the company website. Be careful with lookalike domains and sudden changes to payment details.',
 'Do not let urgent deadlines push you past KYC or the NCNDA. Confirm unusual requests through contact details you already trust.',
 'For gold and platinum group metals, act only as an introducer. Keep KYC documents in private company records.'],
 q:'A contact suddenly asks you to pay a new personal account. What do you do?',a:['Pay a small amount first','Stop and verify through a trusted contact','Send the KYC pack immediately'],correct:1,why:'Changed payment details and personal accounts are serious warning signs.'}
];
var LR_GLOSSARY=[
 ['AFRI TITAN','Our full company name is AFRI TITAN RESOURCES (PTY) LTD.'],
 ['Assay','A laboratory test showing the composition and quality of a sample.'],
 ['Bill of lading','A transport document for goods shipped by sea. It acknowledges receipt of the cargo and records the carriage terms.'],
 ['CFR','Cost and freight. The seller pays transport to the named destination port; risk passes when goods are loaded on board at origin.'],
 ['CIF','Cost, insurance and freight. Like CFR, with insurance arranged by the seller.'],
 ['CIPC','Companies and Intellectual Property Commission, the South African company register.'],
 ['Commission','The agreed fee paid to us for our work on a completed transaction.'],
 ['Concentrate','Ore that has been processed to increase the proportion of useful mineral.'],
 ['Demurrage','A charge for keeping a vessel or container beyond the agreed free time.'],
 ['Delivered at place (DAP)','The seller brings goods to the named destination, ready for unloading by the buyer.'],
 ['EXW','Ex works. The buyer collects goods from the seller’s premises and arranges most of the transport.'],
 ['FCO','Full corporate offer. A formal offer to sell. AFRI TITAN must hold a signed written mandate before making an offer.'],
 ['FOB','Free on board. The seller delivers goods on board the vessel at the named port of shipment.'],
 ['Grade','The measured quality of a commodity, such as its iron or chromium content.'],
 ['ICPO','Irrevocable corporate purchase order. A buyer’s formal order setting out what it wants to buy.'],
 ['Incoterms','Standard international rules that divide transport costs, responsibilities and risk between buyer and seller.'],
 ['Irrevocable LC','A letter of credit that cannot be changed or cancelled without the required parties agreeing.'],
 ['KYC','Know your customer. Checks on the identity, ownership and background of the other party.'],
 ['Laycan','The agreed range of dates during which a vessel should arrive for loading.'],
 ['LC at sight','A letter of credit payable when the bank receives documents that meet its terms.'],
 ['LOI','Letter of intent. A written statement that a party intends to pursue a transaction.'],
 ['Mandate','Written authority allowing AFRI TITAN to act for a seller or other party.'],
 ['MT','Metric tonne, equal to 1,000 kilograms.'],
 ['NCNDA','Non disclosure and non circumvention agreement. Protects confidential information and prevents parties from bypassing each other.'],
 ['PGM','Platinum group metals, including platinum, palladium and rhodium. AFRI TITAN acts as introducer only.'],
 ['Proof of funds','Evidence that a buyer can pay for the proposed purchase.'],
 ['Sanctions','Legal restrictions on dealing with certain countries, companies or people.'],
 ['SGS','An independent inspection and testing company approved for AFRI TITAN inspections.'],
 ['Bureau Veritas','An independent inspection and testing company approved for AFRI TITAN inspections.'],
 ['Tender','A formal process in which organisations submit bids for work or supply.'],
 ['JV','Joint venture. An arrangement in which parties work together on a project under a signed agreement.'],
 ['Wet metric tonne','A tonne of material as delivered, including its moisture.'],
 ['Dry metric tonne','The weight of material after accounting for its moisture.']
];

function lrLoadCommodities(fn){
 if(commodityData&&commodityData.items){fn();return;}
 fetch('commodities.json').then(function(r){if(!r.ok)throw new Error();return r.json();}).then(function(d){if(!DATA)return;commodityData=d;fn();}).catch(function(){toast('Commodity prices could not load. Try again when you are online.');});
}
function lrCommodity(id){return ((commodityData&&commodityData.items)||[]).filter(function(c){return c.id===id;})[0];}
function lrSeries(p){return [p.source||'',p.basis||'',p.unit||''].join('|');}
function lrAlertHit(a){
 var c=lrCommodity(a.commodity);if(!c)return {c:null,p:null,hit:false};
 var p=(c.prices||[]).filter(function(x){return lrSeries(x)===a.series;})[0];
 if(!p)return {c:c,p:null,hit:false};
 var hit=a.direction==='above'?Number(p.value)>=Number(a.target):Number(p.value)<=Number(a.target);
 return {c:c,p:p,hit:hit};
}
hubAPI.priceAlerts=lrAlertHit;
hubAPI.alertsPanel=function(root){
 lrLoadCommodities(function(){
  if(!root.isConnected)return;
  var priced=commodityData.items.filter(function(c){return (c.prices||[]).length;});
  var alerts=sharedList('pricealert').filter(function(a){return a.member===ME;});
  var chosen=root.getAttribute('data-commodity')||((priced[0]||{}).id)||'';
  root.innerHTML='<p class="note">Alerts are checked against the latest prices saved when the hub is rebuilt. They appear here and are yours only. These prices are indicative, not an offer.</p>'+
  '<form class="lralert"><div class="hubgrid"><label class="f">Commodity<select name="commodity">'+priced.map(function(c){return '<option value="'+esc(c.id)+'"'+(c.id===chosen?' selected':'')+'>'+esc(c.name)+'</option>';}).join('')+'</select></label>'+
  '<label class="f">Price source<select name="series"></select></label>'+
  '<label class="f">Alert me when the price is<select name="direction"><option value="above">At or above</option><option value="below">At or below</option></select></label>'+
  '<label class="f">Target price<input name="target" type="number" min="0.01" step="any" required></label></div><div class="hubactions"><button class="btn primary" type="submit">Save price alert</button></div></form>'+
  (alerts.length?alerts.map(function(a){var r=lrAlertHit(a);return '<div class="'+(r.hit?'warnbox':'hubitem')+'"><b>'+(r.hit?'Alert reached: ':'')+esc(r.c?r.c.name:a.commodity)+'</b><div>'+esc((a.direction==='above'?'At or above ':'At or below ')+Number(a.target).toLocaleString('en-US')+' '+(r.p?r.p.unit:''))+'</div>'+
   '<div class="note">'+(r.p?esc('Latest: '+Number(r.p.value).toLocaleString('en-US')+' | '+r.p.source+' | '+r.p.dateLabel+(r.p.stale?' | Last saved price':'')):'This price is currently unavailable.')+'</div><button class="btn small" data-lralertdel="'+esc(a.key)+'">Remove alert</button></div>';}).join(''):'<p class="note">No price alerts saved yet.</p>');
  var f=root.querySelector('.lralert');
  function series(){
   var c=lrCommodity(f.elements.commodity.value);
   f.elements.series.innerHTML=(c?c.prices:[]).map(function(p){return '<option value="'+esc(lrSeries(p))+'">'+esc(p.source+' | '+Number(p.value).toLocaleString('en-US')+' '+p.unit)+'</option>';}).join('');
  }
  f.elements.commodity.onchange=function(){root.setAttribute('data-commodity',this.value);series();};series();
  f.onsubmit=function(ev){
   ev.preventDefault();var target=Number(f.elements.target.value);
   if(!Number.isFinite(target)||target<=0||!f.elements.series.value){toast('Choose a price and enter a target above zero.');return;}
   root.setAttribute('data-commodity',f.elements.commodity.value);
   sharedSet('pricealert:'+hubId(),'pricealert',{member:ME,commodity:f.elements.commodity.value,series:f.elements.series.value,direction:f.elements.direction.value,target:target});
   hubAPI.alertsPanel(root);toast('Price alert saved');
  };
  Array.from(root.querySelectorAll('[data-lralertdel]')).forEach(function(b){b.onclick=function(){sharedSet(b.getAttribute('data-lralertdel'),'pricealert',{deleted:true});hubAPI.alertsPanel(root);};});
 });
};
var lrNews=null;
hubAPI.newsPanel=function(root){
 lrLoadCommodities(function(){
  function draw(){
   if(!root.isConnected||!DATA)return;
   var chosen=root.getAttribute('data-commodity')||'copper';
   var entry=(lrNews&&lrNews.items||{})[chosen]||{},articles=entry.articles||[],c=lrCommodity(chosen);
   root.innerHTML='<label class="f">Commodity<select class="lrnewsselect">'+commodityData.items.map(function(x){return '<option value="'+esc(x.id)+'"'+(x.id===chosen?' selected':'')+'>'+esc(x.name)+'</option>';}).join('')+'</select></label>'+
   '<p class="note">Public news'+(lrNews?' collected on '+esc(lrNews.checked):'')+'. Refreshes when the hub is rebuilt. Opening an article needs an internet connection.</p>'+
   (entry.stale?'<div class="warnbox">This feed could not be refreshed. Any saved articles are shown below.</div>':'')+
   (articles.length?articles.map(function(a){var url=hubSafeUrl(a.url);return url?'<div class="hubitem"><a href="'+esc(url)+'" target="_blank" rel="noopener noreferrer">'+esc(a.title)+'</a><div class="note">'+esc(a.source)+' | '+esc(hubTime(a.date))+'</div></div>':'';}).join(''):
    '<div class="infobox">'+ (lrNews?'No recent matching articles were found for '+esc(c?c.name:'this commodity')+'.':'News could not load. Connect to the internet and try again.')+'</div>');
   root.querySelector('.lrnewsselect').onchange=function(){root.setAttribute('data-commodity',this.value);draw();};
  }
  if(lrNews){draw();return;}
  root.innerHTML='<div class="note">Loading news...</div>';
  fetch('news.json').then(function(r){if(!r.ok)throw new Error();return r.json();}).then(function(d){lrNews=d;draw();}).catch(function(){draw();});
 });
};

hubAPI.lessonsPanel=function(root){
 root.innerHTML='<p class="note">Short lessons with one question each. Pass any quiz to earn its badge.</p>'+LR_LESSONS.map(function(l,i){
  var badge=sharedGet('badge:'+ME+':'+l.id);
  return '<div class="hubitem"><details data-lrlesson="'+i+'"><summary>'+esc(l.title)+'</summary>'+l.text.map(function(t){return '<p>'+esc(t)+'</p>';}).join('')+'<button class="btn small" data-lrlessonquiz="'+i+'">Take quiz</button></details>'+
  (badge?'<span class="chip green">Badge earned</span>':'')+'</div>';
 }).join('')+'<div class="lrlessonquiz"></div>';
 Array.from(root.querySelectorAll('[data-lrlessonquiz]')).forEach(function(b){b.onclick=function(){
   var target=root.querySelector('.lrlessonquiz');
   lrQuiz(target,[LR_LESSONS[Number(b.getAttribute('data-lrlessonquiz'))]]);
   target.scrollIntoView({block:'nearest'});
 };});
};
hubAPI.glossaryPanel=function(root){
 root.innerHTML='<input type="search" class="lrgloss" aria-label="Search glossary" placeholder="Search a term or meaning"><div class="lrglosslist"></div>';
 function draw(){
  var q=root.querySelector('.lrgloss').value.trim().toLowerCase();
  var list=LR_GLOSSARY.filter(function(x){return (x[0]+' '+x[1]).toLowerCase().indexOf(q)>=0;}).sort(function(a,b){return a[0].localeCompare(b[0]);});
  root.querySelector('.lrglosslist').innerHTML=list.map(function(x){return '<div class="hubitem"><b>'+esc(x[0])+'</b><div>'+esc(x[1])+'</div></div>';}).join('')||'<p class="note">No matching terms.</p>';
 }
 root.querySelector('.lrgloss').oninput=draw;draw();
};
function lrQuiz(root,lessons){
 var answers={};
 root.innerHTML='<form class="lrquiz">'+lessons.map(function(l,i){return '<fieldset class="hubitem lrfield"><legend><b>'+esc(l.q)+'</b></legend>'+l.a.map(function(a,j){return '<label class="dlcheck"><input type="radio" name="q'+i+'" value="'+j+'" required><span>'+esc(a)+'</span></label>';}).join('')+'</fieldset>';}).join('')+
 '<div class="hubactions"><button type="submit" class="btn primary">Submit answers</button></div><div class="lrquizresult" aria-live="polite"></div></form>';
 var f=root.querySelector('form');
 f.onsubmit=function(ev){
  ev.preventDefault();var score=0;
  lessons.forEach(function(l,i){var selected=f.querySelector('input[name="q'+i+'"]:checked');answers[i]=selected?Number(selected.value):-1;if(answers[i]===l.correct)score++;});
  var passed=score===lessons.length||lessons.length>1&&score>=Math.ceil(lessons.length*0.8);
  lessons.forEach(function(l,i){
   if(answers[i]===l.correct&&!sharedGet('badge:'+ME+':'+l.id))sharedSet('badge:'+ME+':'+l.id,'badge',{member:ME,lesson:l.id,title:l.title,at:new Date().toISOString()},undefined,true);
  });
  sharedSet('quiz:'+ME+':'+hubId(),'quiz',{member:ME,score:score,total:lessons.length,day:todayStr()},undefined,true);
  saveState();
  root.querySelector('.lrquizresult').innerHTML='<div class="infobox"><b>'+score+' of '+lessons.length+' correct.</b> '+(passed?'Quiz passed. Your badges are saved.':'Review the answers and try again. Badges are saved for each correct answer.')+'</div>'+
   lessons.map(function(l,i){return '<div class="hubitem"><b>'+(answers[i]===l.correct?'Correct':'Review')+'</b><div>'+esc(l.q)+'</div><div class="note">'+esc(l.a[l.correct]+'. '+l.why)+'</div></div>';}).join('');
  if(passed)celebrate();
 };
}
hubAPI.quizPanel=function(root){
 var badges=sharedList('badge').filter(function(b){return b.member===ME;});
 root.innerHTML='<h3>My learning badges ('+badges.length+'/'+LR_LESSONS.length+')</h3><div class="chips">'+LR_LESSONS.map(function(l){
  var has=badges.some(function(b){return b.lesson===l.id;});
  return '<span class="chip '+(has?'green':'')+'">'+(has?'&#9733; ':'')+esc(l.title)+(has?'':' | Not earned yet')+'</span>';
 }).join('')+'</div>'+(badges.length===LR_LESSONS.length?'<div class="infobox"><b>All lessons completed. You earned the trade knowledge badge.</b></div>':'')+
 '<p class="note">Get at least 5 of 6 questions right to pass the full quiz. Quiz results are separate from work points.</p><button class="btn primary lqstart">Start full quiz</button><div class="lqbody"></div>';
 root.querySelector('.lqstart').onclick=function(){lrQuiz(root.querySelector('.lqbody'),LR_LESSONS);};
};

function lrEvents(start,end,who){
 return pointEvents(who||'').filter(function(p){var d=localDay(p.date);return d>=start&&d<=end;});
}
function lrCount(events,type){return events.filter(function(p){return p.type===type;}).length;}
function lrPoints(events){return events.reduce(function(n,p){return n+(Number(POINT_VALUES[p.type])||0);},0);}
function lrBar(value,target){var pct=target>0?Math.min(100,Math.round(value/target*100)):0;return '<progress max="100" value="'+pct+'" aria-label="'+pct+' percent"></progress>';}
hubAPI.challengePanel=function(root){
 var start=gameWeek(),end=addDays(start,6),events=lrEvents(start,end);
 var sends=lrCount(events,'send'),replies=lrCount(events,'reply'),ncnda=lrCount(events,'ncnda');
 var quizzes=sharedList('quiz').filter(function(q){return q.day>=start&&q.day<=end&&q.score>0;}).map(function(q){return q.member;});
 var learners=Array.from(new Set(quizzes)).length;
 var goals=[['Send 100 useful messages as a team',sends,100],['Receive 10 replies',replies,10],['Record 3 signed NCNDAs',ncnda,3],['Two team members complete a quiz',learners,2]];
 var done=goals.filter(function(g){return g[1]>=g[2];}).length;
 root.innerHTML='<p>Week of '+esc(start)+' to '+esc(end)+'. <b>'+done+' of '+goals.length+' team goals completed.</b></p>'+
 goals.map(function(g){return '<div class="hubitem"><div class="row spread"><b>'+esc(g[0])+'</b><span>'+g[1]+' / '+g[2]+(g[1]>=g[2]?' | Done':'')+'</span></div>'+lrBar(g[1],g[2])+'</div>';}).join('')+
 (done===goals.length?'<div class="infobox"><b>Team challenge completed. Well done, everyone.</b></div>':'')+
 '<p class="note">Stay within your daily sending limits. The challenge resets every Monday and uses work recorded in this hub.</p>';
};
function lrRing(label,value,target,color){
 var pct=target>0?Math.min(1,value/target):0,circ=2*Math.PI*38;
 return '<div class="lrring"><svg viewBox="0 0 100 100" role="img" aria-label="'+esc(label+': '+value+' of '+target)+'"><circle cx="50" cy="50" r="38" fill="none" stroke="var(--line)" stroke-width="9"/><circle cx="50" cy="50" r="38" fill="none" stroke="'+color+'" stroke-width="9" stroke-linecap="round" stroke-dasharray="'+circ.toFixed(2)+'" stroke-dashoffset="'+(circ*(1-pct)).toFixed(2)+'" transform="rotate(-90 50 50)"/><text x="50" y="56" text-anchor="middle" fill="var(--txt)" font-size="20" font-weight="700">'+Math.round(pct*100)+'%</text></svg><b>'+esc(label)+'</b><div class="note">'+value+' of '+target+'</div></div>';
}
hubAPI.goalsPanel=function(root){
 var saved=sharedGet('goal:'+ME)||{},g=Object.assign({send:10,reply:2,quiz:3},saved);
 var today=todayStr(),week=gameWeek(),daily=lrEvents(today,today,ME),weekly=lrEvents(week,addDays(week,6),ME);
 var quizzes=sharedList('quiz').filter(function(q){return q.member===ME&&q.day>=week&&q.day<=today;}).length;
 root.innerHTML='<div class="hubgrid">'+lrRing('Messages today',lrCount(daily,'send'),Number(g.send),'#c9a44c')+
 lrRing('Replies this week',lrCount(weekly,'reply'),Number(g.reply),'#5fb37a')+
 lrRing('Quizzes this week',quizzes,Number(g.quiz),'#6aa3d8')+'</div>'+
 '<details><summary>Change my goals</summary><form class="lrgoals"><div class="hubgrid">'+
 '<label class="f">Messages per day<input type="number" name="send" min="1" max="85" required value="'+esc(g.send)+'"></label>'+
 '<label class="f">Replies per week<input type="number" name="reply" min="1" max="100" required value="'+esc(g.reply)+'"></label>'+
 '<label class="f">Quizzes per week<input type="number" name="quiz" min="1" max="50" required value="'+esc(g.quiz)+'"></label></div>'+
 '<p class="note">Personal goals never override the daily limits for each channel.</p><div class="hubactions"><button class="btn primary" type="submit">Save goals</button></div></form></details>';
 root.querySelector('.lrgoals').onsubmit=function(ev){
  ev.preventDefault();var o=readX(this),v={send:Number(o.send),reply:Number(o.reply),quiz:Number(o.quiz)};
  if(!['send','reply','quiz'].every(function(k,i){return Number.isInteger(v[k])&&v[k]>=1&&v[k]<=[85,100,50][i];})){toast('Enter valid whole numbers within the limits.');return;}
  sharedSet('goal:'+ME,'goal',v);hubAPI.goalsPanel(root);toast('Goals saved');
 };
};
hubAPI.famePanel=function(root){
 var month=root.getAttribute('data-month')||todayStr().slice(0,7);
 var months=[];var d=new Date(todayStr().slice(0,7)+'-01T12:00:00');
 for(var i=0;i<12;i++){months.push(d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0'));d.setMonth(d.getMonth()-1);}
 var start=month+'-01',last=new Date(month+'-01T12:00:00');last.setMonth(last.getMonth()+1);last.setDate(0);
 var end=month+'-'+String(last.getDate()).padStart(2,'0');
 var rows=DATA.team.map(function(m){
  var e=lrEvents(start,end,m.id);
  var badges=sharedList('badge').filter(function(b){return b.member===m.id&&localDay(b.at)>=start&&localDay(b.at)<=end;}).length;
  return {id:m.id,name:m.name,points:lrPoints(e),sends:lrCount(e,'send'),replies:lrCount(e,'reply'),deals:lrCount(e,'deal'),badges:badges};
 }).sort(function(a,b){return b.points-a.points||b.replies-a.replies||a.name.localeCompare(b.name);});
 var top=rows[0].points,winners=top>0?rows.filter(function(r){return r.points===top;}):[];
 function label(m){return new Date(m+'-01T12:00:00').toLocaleDateString('en-ZA',{month:'long',year:'numeric'});}
 function best(key){var max=Math.max.apply(null,rows.map(function(r){return r[key];}));return max>0?rows.filter(function(r){return r[key]===max;}).map(function(r){return r.name;}).join(', ')+' ('+max+')':'No winner yet';}
 root.innerHTML='<label class="f">Month<select class="lrfamemonth">'+months.map(function(m){return '<option value="'+m+'"'+(m===month?' selected':'')+'>'+esc(label(m))+'</option>';}).join('')+'</select></label>'+
 '<div class="infobox lrfame"><b>'+(month===todayStr().slice(0,7)?'Leading this month':'Monthly hall of fame')+'</b><div>'+(winners.length?esc(winners.map(function(r){return r.name;}).join(', '))+' with '+top+' work points':'No work points recorded for this month yet.')+'</div></div>'+
 '<div class="hubgrid"><div class="hubstat">Most replies<b class="lraw">'+esc(best('replies'))+'</b></div><div class="hubstat">Deals closed<b class="lraw">'+esc(best('deals'))+'</b></div><div class="hubstat">Learning badges<b class="lraw">'+esc(best('badges'))+'</b></div></div>'+
 '<div class="hubscroll"><table><thead><tr><th>Name</th><th>Points</th><th>Messages</th><th>Replies</th><th>Deals</th></tr></thead><tbody>'+
 rows.map(function(r){return '<tr><td>'+esc(r.name)+'</td><td>'+r.points+'</td><td>'+r.sends+'</td><td>'+r.replies+'</td><td>'+r.deals+'</td></tr>';}).join('')+'</tbody></table></div>';
 root.querySelector('.lrfamemonth').onchange=function(){root.setAttribute('data-month',this.value);hubAPI.famePanel(root);};
};

}};})();
