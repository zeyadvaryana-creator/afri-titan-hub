(function(){window.afriHubModules=window.afriHubModules||{};window.afriHubModules["hub-deals"]=function(env){with(env){

var DL_STAGES=['Lead','NCNDA','KYC','Mandate','LOI or ICPO','Contract','LC and inspection','Closed','Lost'];
var DL_DOCS=[
 ['ncnda','NCNDA','Mutual NCNDA signed by both sides and our signing team',true],
 ['company','KYC','Counterparty company registration checked',false],
 ['kyc','KYC','KYC, ownership and sanctions checks completed privately',false],
 ['mandate','Mandate','Signed written sales mandate received',true],
 ['chain','Mandate','Every link in the supplier mandate chain verified',false],
 ['permits','Mandate','Mining rights, permits and product specifications checked',false],
 ['loi','Offer and contract','Buyer LOI or ICPO received',false],
 ['fee','Offer and contract','Commission agreement signed, where applicable',true],
 ['contract','Offer and contract','Final contract signed by both sides',true],
 ['lc','LC and inspection','Irrevocable LC at sight issued in favour of AFRI TITAN RESOURCES (PTY) LTD',false],
 ['terms','LC and inspection','LC terms checked against the signed contract',false],
 ['inspection','LC and inspection','SGS or Bureau Veritas inspection arranged directly',false],
 ['report','Closing','SGS or Bureau Veritas inspection and assay report received',false],
 ['shipping','Closing','Shipping documents received',false],
 ['payment','Closing','Payment confirmed as cleared in the company account',true]
];
function dlDirector(){return ME==='zeyad'||ME==='lucky';}
function dlPrecious(c){return /gold|platinum|palladium|rhodium|\bpgms?\b|jewel/i.test(String(c||''));}
function dlInitial(d){
 if(d.group==='Closed')return 'Closed';
 var live=((DATA.company||{}).live||[]).filter(function(x){return normName(x.name)===normName(d.counterparty);})[0];
 var t=String(live&&live.stage||'').toLowerCase();
 if(t){
   if(t.indexOf('ncnda')>=0)return 'NCNDA';
   if(t.indexOf('kyc')>=0)return 'KYC';
   if(t.indexOf('mandate')>=0)return 'Mandate';
 }
 if(d.group!=='New outreach'&&/ncnda/i.test(String(d.status||'')))return 'NCNDA';
 return 'Lead';
}
function dlAll(){
 var list=DATA.deals.map(function(d){
   return {id:'existing:'+d.counterparty,name:d.counterparty,commodity:d.commodity||'',side:d.side||'',blocked:!!d.doNotDeal||d.group==='Do not deal'||!!blockCheck(d.counterparty),directorsOnly:!!d.directorsOnly,initial:dlInitial(d),status:d.status||'',hold:d.group==='On hold'};
 });
 sharedList('newdeal').forEach(function(d){
   list.push({id:'new:'+d.key,name:d.name,commodity:d.commodity,side:d.side||'',blocked:!!blockCheck(d.name)||DATA.deals.some(function(x){return normName(x.counterparty)===normName(d.name)&&(x.doNotDeal||x.group==='Do not deal');}),directorsOnly:false,initial:'Lead',status:'',hold:false});
 });
 recs('deal').forEach(function(r){
   list.push({id:'old:'+r.id,name:r.data.company,commodity:r.data.commodity||'',side:'',blocked:!!blockCheck(r.data.company),directorsOnly:false,initial:DL_STAGES.indexOf(r.data.stage)>=0?r.data.stage:r.data.stage==='Shipment'?'LC and inspection':'Lead',status:'',hold:false});
 });
 return list.map(function(d){
   var st=sharedGet('dealstage:'+d.id),v=sharedGet('dealvalue:'+d.id);
   d.stage=st?st.stage:d.initial;
   d.value=v&&Number(v.amount)>=0?Number(v.amount):null;
   d.currency=v?v.currency:'USD';
   d.commission=v?Number(v.commission)||0:0;
   return d;
 });
}
function dlFind(id){return dlAll().filter(function(d){return d.id===id;})[0];}
function dlDoc(d,k){return !!sharedGet('dealdoc:'+d.id+':'+k);}
function dlMoney(n,c){return c+' '+Number(n||0).toLocaleString('en-ZA',{minimumFractionDigits:2,maximumFractionDigits:2});}
function dlAllowed(d){
 if(d.blocked)return 'Do not deal with this party.';
 if(d.directorsOnly&&!dlDirector())return 'Only Zeyad Varyana or Lucky Manana can change this deal.';
 return '';
}
function dlMissing(d,stage){
 var i=DL_STAGES.indexOf(stage);
 if(stage==='Lost'||i<=DL_STAGES.indexOf(d.stage))return [];
 var need=[],req=function(at,keys){if(i>=DL_STAGES.indexOf(at))need=need.concat(keys);};
 req('KYC',['ncnda']);
 req('Mandate',['company','kyc']);
 req('LOI or ICPO',['mandate','chain']);
 req('LC and inspection',['contract']);
 req('Closed',['lc','terms','inspection','report','shipping','payment']);
 return need.filter(function(k){return !dlDoc(d,k);}).map(function(k){return DL_DOCS.filter(function(x){return x[0]===k;})[0][2];});
}
function dlMove(id,stage,root){
 var d=dlFind(id);if(!d||DL_STAGES.indexOf(stage)<0)return false;
 var err=dlAllowed(d);
 if(!err&&(stage==='Closed')&&!dlDirector())err='Only Zeyad Varyana or Lucky Manana can mark a deal as closed.';
 var missing=err?[]:dlMissing(d,stage);
 if(missing.length)err='Complete the document checklist first: '+missing.join('; ')+'.';
 if(err){
   toast(err);
   if(root)hubAPI.pipeline(root);
   hubAPI.openDeal(id,err);
   return false;
 }
 if(d.stage===stage)return true;
 var previous=d.stage;
 var ok=sharedSet('dealstage:'+id,'dealstage',{deal:id,stage:stage,previous:previous,at:new Date().toISOString()});
 sharedSet('dealhistory:'+hubId(),'dealhistory',{deal:id,text:'Moved from '+previous+' to '+stage,at:new Date().toISOString()});
 if(root)hubAPI.pipeline(root);
 if(DL_STAGES.indexOf(stage)>DL_STAGES.indexOf(previous)&&stage!=='Lost'){
   celebrate();
   toast('Deal moved to '+stage+'. '+(stage==='Closed'?'Well done to the team.':'Good progress.'));
 }else toast('Deal moved to '+stage);
 return !!ok;
}
function dlTotals(list){
 var active={},commission={},closed={},unknown=0;
 list.forEach(function(d){
   if(d.blocked||d.stage==='Lost')return;
   if(d.value===null){if(d.stage!=='Closed')unknown++;return;}
   var c=d.currency||'USD';
   if(d.stage==='Closed'){closed[c]=(closed[c]||0)+d.value;return;}
   active[c]=(active[c]||0)+d.value;
   commission[c]=(commission[c]||0)+(d.commission||0);
 });
 function text(o){var keys=Object.keys(o).sort();return keys.length?keys.map(function(c){return dlMoney(o[c],c);}).join('<br>'):'USD 0.00';}
 return '<div class="hubgrid dealTotals"><div class="hubstat">Active pipeline value<b>'+text(active)+'</b></div><div class="hubstat">Estimated active commission<b>'+text(commission)+'</b></div><div class="hubstat">Closed deal value<b>'+text(closed)+'</b></div></div>'+
 '<div class="note">'+unknown+' active deals have no value recorded and are not included. Lost deals and parties we cannot deal with are excluded. Different currencies are kept separate.</div>';
}
var dlDrag='';
hubAPI.pipeline=function(root){
 var list=dlAll(),filter=root.getAttribute('data-filter')||'';
 var shown=list.filter(function(d){return !filter||(filter==='active'?d.stage!=='Closed'&&d.stage!=='Lost':d.stage===filter);});
 root.innerHTML=dlTotals(list)+'<p class="note">Drag a deal to another stage, or choose a stage on the card. Moving a deal does not sign or approve any document. Stages not yet changed by the team are estimated from the existing deal notes.</p>'+
 '<label class="f">Show deals<select class="dlfilter"><option value="">All deals</option><option value="active">Active deals</option>'+DL_STAGES.map(function(s){return '<option'+(s===filter?' selected':'')+'>'+esc(s)+'</option>';}).join('')+'</select></label>'+
 '<div class="dlboard">'+DL_STAGES.filter(function(s){return filter!=='active'||(s!=='Closed'&&s!=='Lost');}).filter(function(s){return !filter||filter==='active'||s===filter;}).map(function(st){
   var items=shown.filter(function(d){return d.stage===st;});
   return '<section class="dlcolumn" data-dlstage="'+esc(st)+'"><h3>'+esc(st)+' ('+items.length+')</h3>'+items.map(function(d){
     var done=DL_DOCS.filter(function(x){return dlDoc(d,x[0]);}).length,err=dlAllowed(d);
     return '<article class="dlcard'+(err?' dlblocked':'')+'" draggable="'+(err?'false':'true')+'" data-dlid="'+esc(d.id)+'"><b>'+esc(d.name)+'</b><div class="note">'+esc(d.commodity)+'</div>'+
      (d.blocked?'<div class="warnbox">Do not deal</div>':'')+(d.hold?'<div class="note">Previously on hold. Check the latest status.</div>':'')+(dlPrecious(d.commodity)?'<span class="chip gold">Introducer only</span>':'')+
      '<div class="note">'+(d.value===null?'Value not recorded':esc(dlMoney(d.value,d.currency)))+' | Documents '+done+'/'+DL_DOCS.length+'</div>'+
      '<select aria-label="Move '+esc(d.name)+'" data-dlmove="'+esc(d.id)+'"'+(err?' disabled':'')+'>'+DL_STAGES.map(function(s){return '<option'+(s===d.stage?' selected':'')+'>'+esc(s)+'</option>';}).join('')+'</select>'+
      '<button class="btn small" data-dlopen="'+esc(d.id)+'">Documents, value and history</button></article>';
   }).join('')+'</section>';
 }).join('')+'</div>'+
 '<details><summary>Add a deal to the pipeline</summary><form id="dladd"><label class="f">Company<input name="name" required maxlength="160"></label><label class="f">Commodity<input name="commodity" required maxlength="200"></label><div class="hubactions"><button class="btn primary" type="submit">Add deal</button></div><div class="dlerror" role="alert"></div></form></details>';
 root.querySelector('.dlfilter').value=filter;
 root.querySelector('.dlfilter').onchange=function(){root.setAttribute('data-filter',this.value);hubAPI.pipeline(root);};
 Array.from(root.querySelectorAll('[data-dlopen]')).forEach(function(b){b.onclick=function(){hubAPI.openDeal(b.getAttribute('data-dlopen'));};});
 Array.from(root.querySelectorAll('[data-dlmove]')).forEach(function(b){b.onchange=function(){dlMove(b.getAttribute('data-dlmove'),b.value,root);};});

 Array.from(root.querySelectorAll('.dlcard')).forEach(function(card){
   card.removeAttribute('draggable');
   if(card.querySelector('[data-dlmove]').disabled)return;
   var handle=document.createElement('div');handle.className='dlhandle';handle.textContent='Drag to move';handle.setAttribute('aria-hidden','true');
   card.insertBefore(handle,card.firstChild);
   card.addEventListener('pointerdown',function(start){
     if(start.button!==0||start.target.closest('select,button,a,input,textarea'))return;
     if(start.pointerType!=='mouse'&&!start.target.closest('.dlhandle'))return;
     var active=false,ghost=null,target=null,lastX=start.clientX,lastY=start.clientY,frame=0;
     var board=root.querySelector('.dlboard'),id=card.getAttribute('data-dlid');
     function update(){
       var el=document.elementFromPoint(lastX,lastY),col=el&&el.closest('.dlcolumn');
       if(col&&!root.contains(col))col=null;
       if(target!==col){if(target)target.classList.remove('droptarget');target=col;if(target)target.classList.add('droptarget');}
       if(ghost){ghost.style.left=(lastX+12)+'px';ghost.style.top=(lastY+12)+'px';}
     }
     function tick(){
       if(!active)return;
       var rect=board.getBoundingClientRect();
       if(lastX>rect.right-45)board.scrollLeft+=12;
       else if(lastX<rect.left+45)board.scrollLeft-=12;
       if(lastY<55)window.scrollBy(0,-10);
       else if(lastY>innerHeight-85)window.scrollBy(0,10);
       update();frame=requestAnimationFrame(tick);
     }
     function move(ev){
       if(ev.pointerId!==start.pointerId)return;
       lastX=ev.clientX;lastY=ev.clientY;
       if(!active&&Math.abs(lastX-start.clientX)+Math.abs(lastY-start.clientY)>7){
         active=true;card.classList.add('dragging');
         ghost=document.createElement('div');ghost.className='dlghost';ghost.textContent=card.querySelector('b').textContent;
         document.body.appendChild(ghost);frame=requestAnimationFrame(tick);
       }
       if(active){ev.preventDefault();update();}
     }
     function end(ev){
       if(ev.pointerId!==start.pointerId)return;
       document.removeEventListener('pointermove',move);
       document.removeEventListener('pointerup',end);
       document.removeEventListener('pointercancel',end);
       cancelAnimationFrame(frame);
       if(ghost)ghost.remove();
       card.classList.remove('dragging');
       if(target)target.classList.remove('droptarget');
       if(active&&ev.type==='pointerup'&&target&&DATA)dlMove(id,target.getAttribute('data-dlstage'),root);
     }
     document.addEventListener('pointermove',move,{passive:false});
     document.addEventListener('pointerup',end);
     document.addEventListener('pointercancel',end);
   });
 });
 root.querySelector('#dladd').onsubmit=function(ev){
   ev.preventDefault();var f=this,name=f.elements.name.value.trim(),c=f.elements.commodity.value.trim();
   try{
     need(name&&c,'Enter the company and commodity.');
     need(!blockCheck(name),'This party is blocked. Do not deal.');
     commodityCheck(c);
     need(!((DATA.inputRules||{}).people||[]).some(function(t){return (name+' '+c).toLowerCase().indexOf(t)>=0;}),'This party cannot be added to the hub.');
     need(!dlAll().some(function(d){return normName(d.name)===normName(name)&&String(d.commodity).toLowerCase()===c.toLowerCase();}),'This deal is already in the pipeline.');
     var k='newdeal:'+hubId();sharedSet(k,'newdeal',{name:name,commodity:c});hubAPI.pipeline(root);toast('Deal added');
   }catch(e){f.querySelector('.dlerror').innerHTML='<div class="warnbox">'+esc(e.message)+'</div>';}
 };
};
hubAPI.openDeal=function(id,message){
 var d=dlFind(id);if(!d)return;
 var err=dlAllowed(d),groups=[];
 DL_DOCS.forEach(function(x){if(groups.indexOf(x[1])<0)groups.push(x[1]);});
 var v=sharedGet('dealvalue:'+id)||{};
 var history=sharedList('dealhistory').filter(function(x){return x.deal===id;}).sort(function(a,b){return String(b.at).localeCompare(String(a.at));});
 var root=hubModal(d.name,(message?'<div class="warnbox" role="alert">'+esc(message)+'</div>':'')+
 '<p><b>'+esc(d.stage)+'</b> | '+esc(d.commodity)+'</p>'+(d.status?'<p class="note">'+esc(d.status)+'</p>':'')+
 (err?'<div class="warnbox">'+esc(err)+'</div>':'')+
 (dlPrecious(d.commodity)?'<div class="warnbox">Gold and platinum group metals: introducer only.</div>':'')+
 '<h2>Document checklist</h2><p class="note">Tick only when you have checked the original document in the private company records. Do not upload documents here.</p>'+
 groups.map(function(g){return '<div class="hubitem"><b>'+esc(g)+'</b>'+DL_DOCS.filter(function(x){return x[1]===g;}).map(function(x){
   var rec=sharedGet('dealdoc:'+id+':'+x[0]),disabled=!!err||(x[3]&&!dlDirector());
   return '<label class="dlcheck"><input type="checkbox" data-dldoc="'+x[0]+'"'+(rec?' checked':'')+(disabled?' disabled':'')+'><span>'+esc(x[2])+(x[3]?'<small class="note"> Confirmed by Zeyad Varyana or Lucky Manana only.</small>':'')+(rec?'<small class="note"> '+esc(memberName(rec.by))+'</small>':'')+'</span></label>';
 }).join('')+'</div>';}).join('')+
 '<h2>Deal value and commission</h2><form id="dlvalue"><div class="hubgrid">'+
 '<label class="f">Currency<select name="currency"><option>USD</option><option>ZAR</option><option>EUR</option></select></label>'+
 '<label class="f">Quantity (tonnes)<input name="quantity" type="number" min="0.001" step="any" required value="'+esc(v.quantity||'')+'"></label>'+
 '<label class="f">Price per tonne<input name="price" type="number" min="0" step="any" required value="'+esc(v.price==null?'':v.price)+'"></label>'+
 '<label class="f">Commission (%)<input name="percent" type="number" min="0" max="100" step="any" required value="'+esc(v.percent==null?0:v.percent)+'"></label></div>'+
 '<div id="dlvalueout" class="infobox"></div><div class="hubactions"><button type="submit" class="btn primary"'+(err?' disabled':'')+'>Save deal value</button></div></form>'+
 '<div class="hubactions"><button class="btn small" id="dlsafety">Check this company for scams</button></div>'+
 '<h2>History</h2>'+(history.length?history.slice(0,50).map(function(h){return '<div class="hubitem">'+esc(h.text)+'<div class="note">'+esc(memberName(h.by))+' | '+esc(hubTime(h.at))+'</div></div>';}).join(''):'<p class="note">No pipeline changes recorded yet.</p>'));
 Array.from(root.querySelectorAll('[data-dldoc]')).forEach(function(c){c.onchange=function(){
   var current=dlFind(id),k=c.getAttribute('data-dldoc'),doc=DL_DOCS.filter(function(x){return x[0]===k;})[0];
   if(dlAllowed(current)||(doc[3]&&!dlDirector())){c.checked=!c.checked;return;}
   sharedSet('dealdoc:'+id+':'+k,'dealdoc',{deal:id,deleted:!c.checked});
   sharedSet('dealhistory:'+hubId(),'dealhistory',{deal:id,text:(c.checked?'Checked: ':'Unchecked: ')+doc[2],at:new Date().toISOString()});
   dlRefreshBoards();
 };});
 var f=root.querySelector('#dlvalue');f.elements.currency.value=v.currency||'USD';
 function preview(){
   var q=Number(f.elements.quantity.value),p=Number(f.elements.price.value),pc=Number(f.elements.percent.value),c=f.elements.currency.value;
   root.querySelector('#dlvalueout').textContent='Deal value: '+dlMoney(q*p,c)+' | Commission: '+dlMoney(q*p*pc/100,c);
 }
 f.addEventListener('input',preview);f.addEventListener('change',preview);preview();
 f.onsubmit=function(ev){
   ev.preventDefault();if(dlAllowed(dlFind(id)))return;
   var q=Number(f.elements.quantity.value),p=Number(f.elements.price.value),pc=Number(f.elements.percent.value);
   if(![q,p,pc].every(Number.isFinite)||q<=0||p<0||pc<0||pc>100){toast('Enter valid amounts.');return;}
   sharedSet('dealvalue:'+id,'dealvalue',{deal:id,currency:f.elements.currency.value,quantity:q,price:p,percent:pc,amount:q*p,commission:q*p*pc/100});
   dlRefreshBoards();toast('Deal value saved');
 };
 root.querySelector('#dlsafety').onclick=function(){
   var l=DATA.leads.filter(function(x){return normName(x.company)===normName(d.name);})[0];
   hubAPI.safety(l||{company:d.name,email:'',website:''},true);
 };
};
function dlRefreshBoards(){
 Array.from(document.querySelectorAll('details[data-hubfn="pipeline"][open] > .hubsectionbody')).forEach(function(r){hubAPI.pipeline(r);});
}
hubAPI.commissionPanel=function(root){
 root.innerHTML='<form id="dlcalc"><div class="hubgrid">'+
 '<label class="f">Currency<select name="currency"><option>USD</option><option>ZAR</option><option>EUR</option></select></label>'+
 '<label class="f">Quantity (tonnes)<input name="quantity" type="number" min="0.001" step="any" required></label>'+
 '<label class="f">Price per tonne<input name="price" type="number" min="0" step="any" required></label>'+
 '<label class="f">Calculate commission<select name="mode"><option value="percent">Percentage of deal value</option><option value="tonne">Fixed amount per tonne</option><option value="fixed">Fixed total commission</option></select></label>'+
 '<label class="f">Commission rate or amount<input name="rate" type="number" min="0" step="any" required></label>'+
 '<label class="f">Agreed partner share (%)<input name="partner" type="number" min="0" max="100" step="any" value="0" required></label>'+
 '<label class="f">Our costs for this deal<input name="costs" type="number" min="0" step="any" value="0" required></label></div>'+
 '<div class="hubactions"><button class="btn primary" type="submit">Calculate</button></div><div id="dlcalcout" aria-live="polite"></div></form>'+
 '<p class="note">Estimate only. Commission is due only under a signed agreement and after the transaction payment clears. No upfront fees. Gold and platinum group metals are introducer only.</p>';
 var f=root.querySelector('#dlcalc');
 f.onsubmit=function(ev){
   ev.preventDefault();var o=readX(f),q=Number(o.quantity),p=Number(o.price),r=Number(o.rate),partner=Number(o.partner),cost=Number(o.costs),c=o.currency;
   var out=root.querySelector('#dlcalcout');
   if(![q,p,r,partner,cost].every(Number.isFinite)||q<=0||p<0||r<0||partner<0||partner>100||cost<0||(o.mode==='percent'&&r>100)){out.innerHTML='<div class="warnbox">Enter valid amounts. Percentages must be between 0 and 100.</div>';return;}
   var value=q*p,total=o.mode==='percent'?value*r/100:o.mode==='tonne'?q*r:r,share=total*partner/100,net=total-share-cost;
   out.innerHTML='<div class="hubgrid">'+[['Deal value',value],['Total commission',total],['Partner commission',share],['Our commission after partner share and costs',net]].map(function(x){return '<div class="hubstat">'+esc(x[0])+'<b>'+esc(dlMoney(x[1],c))+'</b></div>';}).join('')+'</div>'+
   (net<0?'<div class="warnbox">Costs and partner share are higher than the commission.</div>':'')+(total>value?'<div class="warnbox">The commission is higher than the deal value. Check the amounts.</div>':'');
 };
};

var DL_FREE=/^(gmail\.com|googlemail\.com|yahoo\.[a-z.]+|hotmail\.[a-z.]+|outlook\.[a-z.]+|live\.[a-z.]+|icloud\.com|aol\.com|protonmail\.com|proton\.me|gmx\.[a-z.]+|mail\.ru|yandex\.[a-z.]+|qq\.com|163\.com|zoho\.com)$/;
function dlBase(host){
 host=String(host||'').toLowerCase().replace(/\.$/,'');
 var p=host.split('.');if(p.length<=2)return host;
 var suffix=p.slice(-2).join('.');
 var n=/^(co|com|org|net|gov|ac|edu)\.(za|uk|au|in|ng|ke|nz|br|cn|tr|sg|my|id|pk|eg|gh|tz|ug|zm|zw|ar|mx|ph|sa)$/.test(suffix)?3:2;
 return p.slice(-n).join('.');
}
function dlDistance(a,b){
 if(a===b)return 0;
 var prev=Array.from({length:b.length+1},function(_,i){return i;});
 for(var i=1;i<=a.length;i++){
   var cur=[i];
   for(var j=1;j<=b.length;j++)cur[j]=Math.min(cur[j-1]+1,prev[j]+1,prev[j-1]+(a[i-1]===b[j-1]?0:1));
   prev=cur;
 }
 return prev[b.length];
}
function dlFees(text){
 var out=[];
 String(text||'').split(/[\n.!?;]+/).forEach(function(sentence){
   var s=sentence.trim();if(!s)return;
   // Ignore a clear statement that no upfront payment is required.
   var cleaned=s.replace(/\b(?:no|without(?: any)?)\s+(?:upfront|up-front|advance|registration|activation)?\s*(?:fees?|deposits?|prepayments?|payments?)\b/ig,'')
    .replace(/\b(?:do not|don't|does not|will not|won't|never)\s+(?:pay|request|require|charge|ask for|need)\b[^,]*/ig,'');
   if(/\b(?:up[\s-]?front|advance\s+(?:payment|fee)|pre[\s-]?payment|pay\s+(?:first|before)|(?:registration|allocation|activation|release|permit|processing|processing|booking|legal|compliance|documentation|clearance|insurance|inspection)\s+(?:fee|deposit|charge)|(?:refundable\s+)?deposit|bank\s+charges?\s+(?:first|before)|pay\s+(?:a\s+|the\s+)?fee)\b/i.test(cleaned))out.push(s.slice(0,240));
 });
 return out;
}
function dlSafetyCheck(o){
 var flags=[],good=[],email=String(o.email||'').trim().toLowerCase(),reply=String(o.reply||'').trim().toLowerCase();
 function add(level,text){flags.push({level:level,text:text});}
 var valid=/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
 if(!email)add('medium','No email address was provided.');
 else if(!valid.test(email))add('high','The email address is not in a valid format.');
 var domain=email.indexOf('@')>=0?email.split('@').pop():'';
 var web=domainX(o.website||'');
 if(DL_FREE.test(domain))add('medium','The sender uses a free email service. Confirm that this person works for the company through an independently found contact.');
 if(domain.indexOf('xn--')>=0||web.indexOf('xn--')>=0||/[^\x00-\x7f]/.test(email))add('high','The address uses encoded or nonstandard characters that can imitate another domain.');
 if(!web)add('medium','No company website was provided.');
 else{
   if(/^http:\/\//i.test(o.website||''))add('medium','The website address does not use HTTPS.');
   if(/^\d+\.\d+\.\d+\.\d+$/.test(web))add('high','The website uses a numeric IP address instead of a company domain.');
   if(domain&&valid.test(email)){
     if(dlBase(domain)===dlBase(web))good.push('The email domain matches the website domain.');
     else add('high','The email domain does not match the company website domain.');
   }
 }
 if(reply){
   if(!valid.test(reply))add('high','The reply address is not a valid email address.');
   else if(dlBase(reply.split('@').pop())!==dlBase(domain))add('high','Replies go to a different domain from the sender address.');
 }
 if(domain&&DATA){
   var known=Object.create(null);
   DATA.leads.forEach(function(l){var e=String(l.email||'').toLowerCase().split('@')[1];if(e&&!DL_FREE.test(e))known[dlBase(e)]=l.company;});
   known['afri-titan.co.za']='AFRI TITAN';
   if(!known[dlBase(domain)]){
     var matches=Object.keys(known).filter(function(k){return k.length>=6&&Math.abs(k.length-domain.length)<=3&&dlDistance(k,dlBase(domain))<=2;});
     if(matches.length)add('high','This domain is very similar to '+matches[0]+' ('+known[matches[0]]+'). Check for impersonation.');
   }
 }
 if(o.company||email){
   var blocked=blockCheck(o.company||'',email);
   if(blocked)add('high','Do not contact or deal with this party. '+(blocked.reason||''));
 }
 var company=normName(o.company);
 if(company){
   var deals=DATA.deals.filter(function(d){return normName(d.counterparty)===company&&(d.doNotDeal||d.group==='Do not deal');});
   if(deals.length)add('high','This company is marked Do not deal.');
   var leads=DATA.leads.filter(function(l){return normName(l.company)===company;});
   leads.forEach(function(l){
     if(sharedGet('bad:'+l.id))add('high','This company was reported as a bad lead: '+sharedGet('bad:'+l.id).reason+'.');
     else if(l.vetting==='DROPPED')add('high','A recorded lead for this company was dropped during the audit.');
   });
   if(leads.some(function(l){return l.vetting==='LEGIT'&&!l.held;}))good.push('A matching company was marked LEGIT in the lead audit.');
   else add('medium','This company has no active LEGIT match in the hub. Check its registration in the official company register.');
 }else add('medium','Enter the full registered company name to check the company.');
 if(email&&(DATA.bounces||[]).some(function(b){return String(b.email||'').toLowerCase()===email;}))add('high','Email to this address has bounced before.');
 var fees=dlFees(o.message);
 if(fees.length)add('high','Upfront fee or payment request: '+fees.slice(0,4).join(' / ')+'. Do not pay. Stop and tell Zeyad and Lucky.');
 var msg=String(o.message||'');
 if(/personal\s+(?:bank\s+)?account|private\s+(?:bank\s+)?account|bitcoin|usdt|cryptocurrency|(?:changed|change|new)\s+(?:our\s+)?bank(?:ing)?\s+(?:details|account)/i.test(msg))add('high','Unusual payment details. Payment must be by irrevocable LC at sight payable to AFRI TITAN RESOURCES (PTY) LTD.');
 if(/skip\s+(?:the\s+)?(?:ncnda|kyc)|no\s+need\s+for\s+(?:an?\s+)?(?:ncnda|kyc)|do\s+not\s+contact\s+(?:the\s+)?(?:mine|supplier|owner)/i.test(msg))add('high','The sender wants to skip normal checks or prevent independent verification.');
 if(/act\s+now|today\s+only|last\s+chance|within\s+\d+\s+hours/i.test(msg))add('medium','The message pressures you to act quickly.');
 var uniq=[],seen={};flags.forEach(function(f){if(!seen[f.text]){seen[f.text]=1;uniq.push(f);}});
 return {flags:uniq,good:good,fees:fees};
}
hubAPI.safety=function(l,force){
 l=l||{company:'',email:'',website:''};
 var root=hubModal('Email and company safety check','<form id="dlsafe"><label class="f">Registered company name<input name="company" value="'+esc(l.company||'')+'"></label>'+
 '<div class="hubgrid"><label class="f">Sender email<input name="email" type="text" value="'+esc(l.email||'')+'"></label><label class="f">Reply address (optional)<input name="reply" type="text"></label></div>'+
 '<label class="f">Company website<input name="website" type="text" value="'+esc(l.website||'')+'"></label>'+
 '<label class="f">Paste the message you received<textarea name="message" rows="5" maxlength="12000"></textarea></label>'+
 '<div class="hubactions"><button class="btn primary" type="submit">Check now</button></div></form><div id="dlsaferesult" aria-live="polite"></div>');
 var f=root.querySelector('#dlsafe');
 function run(){
   var o=readX(f),r=dlSafetyCheck(o),high=r.flags.some(function(x){return x.level==='high';});
   root.querySelector('#dlsaferesult').innerHTML='<div class="'+(r.flags.length?'warnbox':'infobox')+(high?' hubred':'')+'"><b>'+(high?'Stop and verify before proceeding':r.flags.length?'Some details need checking':'No warning signs found in these details')+'</b></div>'+
    (r.flags.length?'<ul>'+r.flags.map(function(x){return '<li>'+(x.level==='high'?'<b>Red flag:</b> ':'Check: ')+esc(x.text)+'</li>';}).join('')+'</ul>':'')+
    (r.good.length?'<ul>'+r.good.map(function(x){return '<li>'+esc(x)+'</li>';}).join('')+'</ul>':'')+
    '<p class="note">This check runs on your device and does not send the message anywhere. It cannot prove that a company or mailbox is real. Confirm through the official company register and independently verified contact details.</p>';
 }
 f.onsubmit=function(ev){ev.preventDefault();run();};
 f.elements.message.addEventListener('input',function(){if(this.value.trim())run();});
 if(force)run();
};
hubAPI.openSafetyLead=function(){var l=findLead(hubLeadContext);if(l)hubAPI.safety(l,true);};
hubAPI.safetyPanel=function(root){
 root.innerHTML='<p class="note">Check a sender email against the company website, and look for upfront fees or other warning signs in a message.</p><button class="btn primary">Open safety check</button>';
 root.querySelector('button').onclick=function(){hubAPI.safety(null,false);};
};

hubAPI.kycPanel=function(root){
 var list=hubKycList(),today=todayStr();
 root.innerHTML='<p class="note">Only expiry dates are recorded here. Do not enter identity numbers, personal details or documents.</p>'+
 list.map(function(k){
   var days=daysBetween(today,k.date),cls=days<=30?'warnbox':'infobox';
   var status=days<0?'Expired '+Math.abs(days)+' day'+(Math.abs(days)===1?'':'s')+' ago':days===0?'Expires today':'Expires in '+days+' day'+(days===1?'':'s');
   return '<div class="'+cls+'"><b>'+esc(k.label)+'</b><div>'+esc(k.approx?'Around ':'')+esc(k.date)+' | '+esc(status)+'</div>'+
   '<div class="hubactions"><button class="btn small" data-kical="'+esc(k.id)+'">Download calendar reminder</button>'+
   (dlDirector()?'<button class="btn small" data-kiedit="'+esc(k.id)+'">Update expiry date</button>':'')+
   (dlDirector()&&k.custom?'<button class="btn small" data-kidel="'+esc(k.id)+'">Remove</button>':'')+'</div></div>';
 }).join('')+
 (dlDirector()?'<form id="kycform" class="hubitem"><b id="kyctitle">Add an expiry reminder</b><label class="f">Document type<select name="kind"><option>Certified KYC copies</option><option>Company registration certificate copies</option><option>Counterparty KYC</option><option>Proof of company address</option><option>Tax compliance document</option></select></label><label class="f">Expiry date<input type="date" name="date" required></label><div class="hubactions"><button type="submit" class="btn primary">Save expiry date</button><button type="button" class="btn" id="kyccancel">Cancel edit</button></div></form>':'<p class="note">Zeyad Varyana or Lucky Manana can update these dates.</p>');
 var editing='';
 Array.from(root.querySelectorAll('[data-kiedit]')).forEach(function(b){b.onclick=function(){
   var k=list.filter(function(x){return x.id===b.getAttribute('data-kiedit');})[0],f=root.querySelector('#kycform');
   editing=k.id;f.elements.date.value=k.date;
   if(!Array.from(f.elements.kind.options).some(function(o){return o.value===k.label;}))f.elements.kind.add(new Option(k.label,k.label));
   f.elements.kind.value=k.label;f.elements.kind.disabled=true;
   root.querySelector('#kyctitle').textContent='Update '+k.label;f.scrollIntoView({block:'nearest'});
 };});
 Array.from(root.querySelectorAll('[data-kidel]')).forEach(function(b){b.onclick=function(){if(!dlDirector())return;sharedSet('kyc:'+b.getAttribute('data-kidel'),'kyc',{deleted:true});hubAPI.kycPanel(root);};});
 Array.from(root.querySelectorAll('[data-kical]')).forEach(function(b){b.onclick=function(){
   var k=list.filter(function(x){return x.id===b.getAttribute('data-kical');})[0];
   var stamp=new Date().toISOString().replace(/[-:]/g,'').replace(/\.\d{3}/,'');
   var date=k.date.replace(/-/g,''),end=addDays(k.date,1).replace(/-/g,'');
   var ics=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//AFRI TITAN//Hub//EN','BEGIN:VEVENT','UID:'+k.id.replace(/[^a-zA-Z0-9]/g,'')+'-'+date+'@afri-titan-hub','DTSTAMP:'+stamp,'DTSTART;VALUE=DATE:'+date,'DTEND;VALUE=DATE:'+end,'SUMMARY:'+k.label+' expiry','DESCRIPTION:Renew the certified company documents before expiry.','BEGIN:VALARM','ACTION:DISPLAY','DESCRIPTION:KYC documents expire in 14 days','TRIGGER:-P14D','END:VALARM','BEGIN:VALARM','ACTION:DISPLAY','DESCRIPTION:KYC documents expire in 3 days','TRIGGER:-P3D','END:VALARM','END:VEVENT','END:VCALENDAR',''].join('\r\n');
   var url=URL.createObjectURL(new Blob([ics],{type:'text/calendar;charset=utf-8'})),a=document.createElement('a');
   a.href=url;a.download='kyc-expiry-reminder.ics';document.body.appendChild(a);a.click();a.remove();setTimeout(function(){URL.revokeObjectURL(url);},1000);
 };});
 var f=root.querySelector('#kycform');
 if(f){
   root.querySelector('#kyccancel').onclick=function(){hubAPI.kycPanel(root);};
   f.onsubmit=function(ev){
     ev.preventDefault();if(!dlDirector())return;
     var date=f.elements.date.value;if(!/^\d{4}-\d{2}-\d{2}$/.test(date))return;
     var id=editing||hubId();
     sharedSet('kyc:'+id,'kyc',{label:f.elements.kind.value,date:date});
     hubAPI.kycPanel(root);toast('Expiry date saved');
   };
 }
};
hubAPI.profilePanel=function(root){
 root.innerHTML=hubProfileHtml();
};

}};})();
