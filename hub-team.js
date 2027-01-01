(function(){window.afriHubModules=window.afriHubModules||{};window.afriHubModules["hub-team"]=function(env){with(env){

var TS_CONFIG='afriTitanHubSync.v1',TS_LOGINS='afriTitanHubLogin.v1';
var tsCache=null,tsRunning=null,tsTimer=null,tsQueued=false,tsStatus='Not connected',tsPresence=[],tsActiveLead='',tsLoginSent='',tsPublic=null,tsGeneration=0;

function tsRead(k,d){try{return JSON.parse(localStorage.getItem(k)||'null')||d;}catch(e){return d;}}
function tsValidUrl(u){return /^https:\/\/script\.google\.com\/(?:u\/\d+\/)?(?:a\/macros\/[^/]+|macros)\/s\/[A-Za-z0-9_-]+\/exec$/.test(String(u||''));}
function ts64(buf){
 var u=buf instanceof Uint8Array?buf:new Uint8Array(buf),s='';
 for(var i=0;i<u.length;i+=8192)s+=String.fromCharCode.apply(null,u.subarray(i,i+8192));
 return btoa(s);
}
async function tsSha(s){return tsHex(await crypto.subtle.digest('SHA-256',bytes(s)));}
function tsHex(buf){return Array.from(new Uint8Array(buf)).map(function(x){return x.toString(16).padStart(2,'0');}).join('');}
async function tsKeys(raw){
 var copy=new Uint8Array(raw);
 try{
  var base=await crypto.subtle.importKey('raw',copy,'HKDF',false,['deriveBits']);
  async function derive(label){return new Uint8Array(await crypto.subtle.deriveBits({name:'HKDF',hash:'SHA-256',salt:bytes('AFRI TITAN sync v1'),info:bytes(label)},base,256));}
  var e=await derive('encryption'),m=await derive('record identifiers'),a=await derive('authentication');
  var result={
   enc:await crypto.subtle.importKey('raw',e,{name:'AES-GCM'},false,['encrypt','decrypt']),
   mac:await crypto.subtle.importKey('raw',m,{name:'HMAC',hash:'SHA-256'},false,['sign']),
   auth:tsHex(a),ids:new Map()
  };
  wipe(e);wipe(m);wipe(a);
  return result;
 }finally{wipe(copy);}
}
async function tsCurrentKeys(){
 if(!SESSION)throw new Error('The hub is locked');
 if(tsCache&&tsCache.session===SESSION)return tsCache.keys;
 var session=SESSION,k=await tsKeys(session.raw);
 if(SESSION!==session)throw new Error('The hub is locked');
 tsCache={session:session,keys:k};return k;
}
async function tsId(k,name){
 if(k.ids.has(name))return k.ids.get(name);
 var id=tsHex(await crypto.subtle.sign('HMAC',k.mac,bytes(name)));
 k.ids.set(name,id);return id;
}
async function tsEncrypt(key,id,obj){
 var iv=crypto.getRandomValues(new Uint8Array(12));
 var ct=await crypto.subtle.encrypt({name:'AES-GCM',iv:iv,additionalData:bytes(id)},key,bytes(JSON.stringify(obj)));
 return {id:id,iv:ts64(iv),ct:ts64(ct)};
}
async function tsDecrypt(key,r){
 var p=await crypto.subtle.decrypt({name:'AES-GCM',iv:b64(r.iv),additionalData:bytes(r.id)},key,b64(r.ct));
 return JSON.parse(new TextDecoder().decode(p));
}
async function tsPost(url,payload){
 if(!tsValidUrl(url))throw new Error('Enter the Google Apps Script web app address ending in /exec.');
 var ctl=new AbortController(),timer=setTimeout(function(){ctl.abort();},30000);
 try{
  var r=await fetch(url,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(payload),redirect:'follow',credentials:'omit',cache:'no-store',signal:ctl.signal});
  if(!r.ok)throw new Error('Sync server returned '+r.status);
  var out=await r.json();
  if(!out||!out.ok)throw new Error(out&&out.error||'Sync failed');
  return out;
 }finally{clearTimeout(timer);}
}
async function tsDiscover(data){
 var c=tsRead(TS_CONFIG,{});
 if(c.url&&tsValidUrl(c.url))return c.enabled===false?'':c.url;
 if(data&&data.syncUrl&&tsValidUrl(data.syncUrl))return c.enabled===false?'':data.syncUrl;
 if(c.enabled===false)return '';
 if(tsPublic===null){
  try{
   var r=await fetch('sync-endpoint.json',{cache:'no-cache'});
   var d=r.ok?await r.json():{};
   tsPublic=tsValidUrl(d.url)?d.url:'';
  }catch(e){tsPublic='';}
 }
 return tsPublic;
}
function tsConfig(){
 var c=tsRead(TS_CONFIG,{});
 if(!c.url){
  var u=(DATA&&DATA.syncUrl)||tsPublic||'';
  if(tsValidUrl(u))c={url:u,enabled:c.enabled!==false,revision:0,records:{}};
 }
 c.records=c.records||{};c.revision=Number(c.revision)||0;
 return c;
}
function tsStore(c){localStorage.setItem(TS_CONFIG,JSON.stringify(c));}
function tsKey(g,k){return JSON.stringify([g,k]);}
function tsHash(v){
 if(v===undefined)return '';
 var s=JSON.stringify(v),a=2166136261,b=5381;
 for(var i=0;i<s.length;i++){var c=s.charCodeAt(i);a=Math.imul(a^c,16777619);b=Math.imul(b,33)^c;}
 return s.length+':'+(a>>>0).toString(36)+':'+(b>>>0).toString(36);
}
function tsFlat(){
 var out=new Map();
 function add(g,k,v){if(v!==undefined)out.set(tsKey(g,k),v);}
 function each(o,fn){Object.keys(o||{}).forEach(function(k){if(safeKey(k))fn(k,o[k]);});}
 each(state.leads,function(k,v){add('leads',k,{data:v,updated:state.updated[k]||''});});
 each(state.dealNotes,function(k,v){add('dealNotes',k,{data:v,updated:(state.taskUpdated||{})[k]||''});});
 ['checks','lists','shared'].forEach(function(g){each(state[g],function(k,v){add(g,k,v);});});
 var skips=new Set(Object.keys(state.skipped||{}));
 skips.forEach(function(k){if(safeKey(k))add('skipped',k,{data:state.skipped[k],order:(state.skipOrder||{})[k]||0,updated:(state.taskUpdated||{})['skip:'+k]||''});});
 var ex=X();
 ['records','points','games','prefs'].forEach(function(g){each(ex[g],function(k,v){add('extra.'+g,k,v);});});
 var L=loadLimits();
 each(L,function(who,days){each(days,function(day,v){add('limits',JSON.stringify([who,day]),v);});});
 var logins=tsRead(TS_LOGINS,{});
 each(loadProfiles(),function(k,v){
  if(DATA&&!member(k))return;
  var login=logins[k]||null;
  if(login&&login.wrappedKey!==v.wrappedKey)login=null;
  add('profiles',k,{profile:v,login:login});
 });
 return out;
}
function tsTime(key,v){
 if(v===undefined||v===null)return '';
 var g=JSON.parse(key)[0];
 if(g==='profiles')return String(v.profile&&v.profile.updated||'');
 if(g==='limits')return v.stamp?new Date(Number(v.stamp)).toISOString():'';
 return String(v.updated||v.created||'');
}
function tsDirty(c,f){
 var all=new Set(Object.keys(c.records));
 f.forEach(function(v,k){all.add(k);});
 var out=[];
 all.forEach(function(k){
  var m=c.records[k]||{},h=tsHash(f.get(k));
  if(h!==(m.hash||''))out.push(k);
 });
 return out;
}
function tsTrack(){
 var c=tsRead(TS_CONFIG,{});
 if(!DATA||!SESSION||!c.url||c.enabled===false)return;
 c.records=c.records||{};
 var f=tsFlat(),changed=false,now=new Date().toISOString();
 tsDirty(c,f).forEach(function(k){
  var m=c.records[k]||(c.records[k]={rev:0,hash:''}),h=tsHash(f.get(k));
  if(m.dirtyHash!==h){m.dirtyHash=h;m.dirtyAt=now;changed=true;}
 });
 if(changed){try{tsStore(c);}catch(e){}}
}
function tsLocalStamp(c,k,v){
 var m=c.records[k]||{};
 var inherent=tsTime(k,v);
 if(JSON.parse(k)[0]==='profiles')return inherent;
 if(v===undefined)return m.dirtyAt||new Date().toISOString();
 return inherent&&inherent>(m.dirtyAt||'')?inherent:(m.dirtyAt||inherent||'');
}
function tsApplyOne(k,v,deleted){
 var a=JSON.parse(k),g=a[0],id=a[1];
 if(!safeKey(id))throw new Error('Invalid sync record');
 function put(o,name,value){if(deleted)delete o[name];else o[name]=cloneX(value);}
 if(g==='leads'){
  put(state.leads,id,v&&v.data);
  put(state.updated,id,v&&v.updated);
 }else if(g==='dealNotes'){
  put(state.dealNotes,id,v&&v.data);
  state.taskUpdated=state.taskUpdated||{};
  put(state.taskUpdated,id,v&&v.updated);
 }else if(['checks','lists','shared'].indexOf(g)>=0){
  state[g]=state[g]||{};put(state[g],id,v);
 }else if(g==='skipped'){
  state.skipped=state.skipped||{};state.skipOrder=state.skipOrder||{};state.taskUpdated=state.taskUpdated||{};
  put(state.skipped,id,v&&v.data);put(state.skipOrder,id,v&&v.order);put(state.taskUpdated,'skip:'+id,v&&v.updated);
 }else if(g.indexOf('extra.')===0){
  var group=g.slice(6);
  if(['records','points','games','prefs'].indexOf(group)<0)throw new Error('Invalid sync group');
  put(X()[group],id,v);
 }else if(g==='limits'){
  var pair=JSON.parse(id);
  if(!safeKey(pair[0])||!safeKey(pair[1]))throw new Error('Invalid sync record');
  var L=loadLimits();L[pair[0]]=L[pair[0]]||{};
  put(L[pair[0]],pair[1],v);
  localStorage.setItem(LIMITS_KEY,JSON.stringify(L));
 }else if(g==='profiles'){
  if(deleted)return;
  if(!DATA.team.some(function(m){return m.id===id;}))return;
  tsValidateProfile(v.profile);
  var ps=loadProfiles();ps[id]=v.profile;writeProfiles(ps);
  if(v.login){var lsx=tsRead(TS_LOGINS,{});lsx[id]=v.login;localStorage.setItem(TS_LOGINS,JSON.stringify(lsx));}
 }else throw new Error('Invalid sync group');
}
function tsValidateProfile(p){
 if(!p||p.kdf!=='PBKDF2-SHA256'||p.cipher!=='AES-GCM-256'||Number(p.iterations)<600000||!p.salt||!p.iv||!p.wrappedKey)
   throw new Error('Invalid saved password data');
 if(b64(p.salt).length!==16||b64(p.iv).length!==12)throw new Error('Invalid saved password data');
}
function tsWinner(k,local,remote,localTime,remoteTime,remoteDeleted,localDeleted){
 var g=JSON.parse(k)[0];
 if(g==='leads'&&!localDeleted&&!remoteDeleted&&local&&remote){
  var a=local.data||{},b=remote.data||{};
  if(a.doNotContact!==b.doNotContact&&(a.doNotContact||b.doNotContact)){
   // Preserve a simultaneous do not contact decision.
   if(a.doNotContact&&!b.dncRemoved)return 'local';
   if(b.doNotContact&&!a.dncRemoved)return 'remote';
  }
  var la=a.contactLock,lb=b.contactLock;
  if(la&&lb&&la.by&&lb.by&&la.by!==lb.by&&Date.parse(la.until)>Date.now()&&Date.parse(lb.until)>Date.now()){
   // A deliberate handover is identified by its handover timestamp.
   var ah=String(a.handoverAt||''),bh=String(b.handoverAt||'');
   if(ah||bh)return ah>=bh?'local':'remote';
   return String(la.since)<String(lb.since)?'local':String(lb.since)<String(la.since)?'remote':(la.by<lb.by?'local':'remote');
  }
 }
 if(localTime>remoteTime)return 'local';
 if(remoteTime>localTime)return 'remote';
 return JSON.stringify(local||null)>=JSON.stringify(remote||null)?'local':'remote';
}
function tsNormalizeLogin(n){return String(n||'').trim().toLowerCase().replace(/\s+/g,' ');}
async function tsLoginDerive(name,password){
 var salt=new Uint8Array(await crypto.subtle.digest('SHA-256',bytes('AFRI TITAN device login salt v1:'+tsNormalizeLogin(name))));
 var base=await crypto.subtle.importKey('raw',bytes(password),'PBKDF2',false,['deriveBits']);
 var all=new Uint8Array(await crypto.subtle.deriveBits({name:'PBKDF2',salt:salt,iterations:600000,hash:'SHA-256'},base,512));
 try{
  var auth=tsHex(all.slice(0,32));
  return {auth:auth,id:await tsSha('AFRI TITAN login id:'+auth),key:await crypto.subtle.importKey('raw',all.slice(32),{name:'AES-GCM'},false,['encrypt','decrypt'])};
 }finally{wipe(all);}
}
async function tsMakeLogin(id,password,raw){
 var p=loadProfiles()[id];if(!p)return;
 var d=await tsLoginDerive(p.name,password),k=await tsKeys(raw);
 var env=await tsEncrypt(d.key,d.id,{id:id,raw:ts64(raw),profile:p});
 env.authHash=await tsSha(d.auth);
 env.slot=await tsId(k,'device login:'+id);
 env.updated=p.updated||new Date().toISOString();
 env.wrappedKey=p.wrappedKey;
 var current=loadProfiles()[id];
 if(!current||current.wrappedKey!==p.wrappedKey)return;
 var all=tsRead(TS_LOGINS,{});all[id]=env;
 localStorage.setItem(TS_LOGINS,JSON.stringify(all));
 tsLoginSent='';
}
async function tsRemoteLogin(url,name,password){
 var d=await tsLoginDerive(name,password);
 var out=await tsPost(url,{action:'login',loginId:d.id,loginAuth:d.auth});
 var value=await tsDecrypt(d.key,out.envelope);
 tsValidateProfile(value.profile);
 var raw=b64(value.raw);
 try{
  var data=await openData(raw);
  if(!data.team.some(function(m){return m.id===value.id&&tsNormalizeLogin(m.name)===tsNormalizeLogin(name);}))throw new Error('Name or password is incorrect');
  var ps=loadProfiles();ps[value.id]=value.profile;writeProfiles(ps);
  return {id:value.id,raw:raw,data:data};
 }catch(e){wipe(raw);throw e;}
}
hubAPI.makeLogin=tsMakeLogin;

function tsSetStatus(t){
 tsStatus=t;
 Array.prototype.forEach.call(document.querySelectorAll('[data-tsstatus]'),function(e){e.textContent=t;});
}
function tsPresenceData(){
 var l=tsActiveLead&&DATA?findLead(tsActiveLead):null;
 var names={today:'Today',mywork:'My Work',leads:'Leads',logistics:'Logistics',deals:'Deals',follow:'Follow ups',scripts:'Scripts',tools:'Tools',team:'Team',commodities:'Commodities',company:'Company',games:'Games',help:'Help'};
 return {who:ME,tab:names[currentTab]||currentTab,lead:l?l.id:'',leadName:l?l.company:'',at:new Date().toISOString()};
}
async function tsRun(){
 if(tsRunning){tsQueued=true;return tsRunning;}
 if(!SESSION||!DATA)return false;
 tsRunning=(async function(){
  var session=SESSION;
  function alive(){return SESSION===session&&!!DATA;}
  try{
   var url=await tsDiscover(DATA);
   if(!url){tsSetStatus('Automatic sync is not connected');return false;}
   if(!navigator.onLine){tsSetStatus('Offline. Changes are saved on this device and will sync when you reconnect.');return false;}
   var k=await tsCurrentKeys();
   if(!alive())return false;
   var c=tsConfig();
   if(!c.url)return false;
   tsStore(c);
   tsSetStatus('Syncing...');
   var anyRemote=false,finish=false;
   for(var round=0;round<40;round++){
    c=tsConfig();
    var f=tsFlat(),dirty=tsDirty(c,f),sent=new Map(),changes=[],size=0;
    if(c.initialized){
     for(var i=0;i<dirty.length&&changes.length<60;i++){
      var key=dirty[i],val=f.get(key),opaque=await tsId(k,key);
      var payload={key:key,deleted:val===undefined,value:val===undefined?null:val,updated:tsLocalStamp(c,key,val),by:ME};
      var enc=await tsEncrypt(k.enc,opaque,payload);
      enc.base=(c.records[key]||{}).rev||0;
      changes.push(enc);sent.set(opaque,{key:key,hash:tsHash(val),iv:enc.iv,payload:payload});
      size+=enc.ct.length;
      if(size>1200000)break;
     }
    }
    var presenceId=await tsId(k,'presence:'+ME);
    var req={action:'sync',auth:k.auth,since:c.revision,changes:changes,presence:await tsEncrypt(k.enc,presenceId,tsPresenceData())};
    var login=tsRead(TS_LOGINS,{})[ME],profile=loadProfiles()[ME];
    if(login&&profile&&login.wrappedKey===profile.wrappedKey&&tsLoginSent!==login.id+login.updated)req.login=login;
    if(!alive())return false;
    var out=await tsPost(url,req);
    if(!alive())return false;
    if(req.login)tsLoginSent=req.login.id+req.login.updated;

    var incoming=new Map();
    (out.records||[]).concat(out.conflicts||[]).forEach(function(r){incoming.set(r.id+':'+r.rev,r);});
    var decoded=[];
    for(var r of incoming.values()){
     var value=await tsDecrypt(k.enc,r);
     if(await tsId(k,value.key)!==r.id)throw new Error('Sync record could not be verified');
     decoded.push({r:r,v:value});
    }
    if(!alive())return false;
    c=tsConfig();
    var accepted=new Map();
    (out.accepted||[]).forEach(function(a){
     var sx=sent.get(a.id);if(!sx)return;
     accepted.set(a.id+':'+a.rev,true);
     c.records[sx.key]={rev:a.rev,hash:sx.hash};
    });
    decoded.sort(function(a,b){return a.r.rev-b.r.rev;});
    var current=tsFlat();
    decoded.forEach(function(item){
     var r=item.r,v=item.v,key=v.key;
     if(accepted.has(r.id+':'+r.rev))return;
     var m=c.records[key]||{rev:0,hash:''};
     if(r.rev<m.rev)return;
     var local=current.get(key),lh=tsHash(local),rh=v.deleted?'':tsHash(v.value);
     var dirtyNow=lh!==(m.hash||'');
     if(lh===rh){
      c.records[key]={rev:r.rev,hash:rh};
     }else if(!dirtyNow){
      tsApplyOne(key,v.value,v.deleted);current=nullOr(current);
      if(v.deleted)current.delete(key);else current.set(key,v.value);
      c.records[key]={rev:r.rev,hash:rh};anyRemote=true;
     }else{
      var winner=tsWinner(key,local,v.value,tsLocalStamp(c,key,local),String(v.updated||''),!!v.deleted,local===undefined);
      if(winner==='remote'){
       tsApplyOne(key,v.value,v.deleted);
       if(v.deleted)current.delete(key);else current.set(key,v.value);
       c.records[key]={rev:r.rev,hash:rh};anyRemote=true;
      }else{
       c.records[key]={rev:r.rev,hash:rh,dirtyAt:tsLocalStamp(c,key,local)||new Date().toISOString(),dirtyHash:lh};
      }
     }
    });
    hubApplyingRemote=true;
    try{if(anyRemote){saveState();syncLocalLeads();}}
    finally{hubApplyingRemote=false;}
    c.revision=Number(out.revision)||0;
    if(!out.more)c.initialized=true;
    tsStore(c);
    if(round===0||out.presence){
     var pp=[];
     for(var pr of out.presence||[]){
      try{var pv=await tsDecrypt(k.enc,pr);if(Date.now()-Date.parse(pv.at)<180000)pp.push(pv);}catch(e){}
     }
     tsPresence=pp;
    }
    if(!alive())return false;
    var remaining=tsDirty(c,tsFlat());
    if(!out.more&&!remaining.length){finish=true;break;}
   }
   if(!finish)throw new Error('Some changes are still waiting. Sync will try again.');
   c=tsConfig();c.lastSync=new Date().toISOString();tsStore(c);
   tsSetStatus('Synced '+hubTime(c.lastSync));
   tsUpdateViews(anyRemote);
   return true;
  }catch(e){
   if(alive())tsSetStatus('Sync paused: '+(e.name==='AbortError'?'the server did not respond':e.message)+'. Your changes remain on this device.');
   return false;
  }
 })();
 try{return await tsRunning;}
 finally{
  tsRunning=null;
  if(tsQueued){tsQueued=false;tsSchedule(1500);}
 }
}
function nullOr(x){return x;}
hubAPI.sync=tsRun;

function tsSchedule(delay){
 clearTimeout(tsTimerSave);
 tsTimerSave=setTimeout(function(){
  if(!DATA||!SESSION)return;
  var c=tsRead(TS_CONFIG,{});
  if(!c.url||c.enabled===false)return;
  tsTrack();
  if(!navigator.onLine){tsSetStatus('Offline. Changes are saved on this device and will sync when you reconnect.');return;}
  if(tsRunning){tsQueued=true;return;}
  tsRun();
 },delay||2500);
}
var tsTimerSave=null;

function tsUpdateViews(changed){
 if(changed&&DATA)renderHubToolbar();
 if(!DATA)return;
 var p=byId('hub-presence-section');
 if(p&&p.open)hubAPI.presencePanel(p.querySelector('.hubsectionbody'));
 if(!changed)return;
 var active=document.activeElement;
 var editing=active&&/INPUT|TEXTAREA|SELECT/.test(active.tagName);
 if(editing||byId('hubmodal')||byId('channelpanel')||byId('changepw')||currentTab==='games'||currentTab==='commodities'){
  ['today','mywork','leads','logistics','follow'].forEach(function(t){if(t!==currentTab)byId('tab-'+t).innerHTML='';});
  return;
 }
 if(pendingUndo)return;
 var open=Array.from(document.querySelectorAll('#tab-'+currentTab+' details[data-hubmodule][open]')).map(function(d){return d.id;});
 refresh();
 open.forEach(function(id){var d=byId(id);if(d)d.open=true;});
}
hubAPI.startSync=async function(){
 if(!DATA||!SESSION)return;
 var url=await tsDiscover(DATA);
 if(!url)return;
 var c=tsConfig();c.url=url;c.enabled=true;tsStore(c);
 tsRun();
};

onHub('saved',function(){
 var c=tsRead(TS_CONFIG,{});
 if(c.url&&c.enabled!==false)tsSchedule(2500);
});
onHub('lock',function(){
 clearTimeout(tsTimerSave);
 var cache=tsCache,c=tsRead(TS_CONFIG,{});
 if(cache&&c.url&&c.enabled!==false&&navigator.onLine){
  var k=cache.keys;
  tsId(k,'presence:'+ME).then(function(id){return tsEncrypt(k.enc,id,{who:ME,at:new Date().toISOString()});}).then(function(pr){
   pr.offline=true;
   return tsPost(c.url,{action:'sync',auth:k.auth,since:Number.MAX_SAFE_INTEGER,changes:[],presence:pr});
  }).catch(function(){});
 }
 tsCache=null;tsPresence=[];tsActiveLead='';tsLoginSent='';
});
window.addEventListener('online',function(){if(DATA&&SESSION)tsSchedule(300);});
window.addEventListener('offline',function(){if(DATA)tsSetStatus('Offline. Changes are saved on this device and will sync when you reconnect.');});
document.addEventListener('visibilitychange',function(){if(!document.hidden&&DATA&&SESSION)tsSchedule(500);});
setInterval(function(){
 if(DATA&&SESSION&&!document.hidden&&navigator.onLine&&!tsRunning){
  var c=tsRead(TS_CONFIG,{});
  if(c.url&&c.enabled!==false)tsRun();
 }
},60000);

// Presence changes are sent shortly after opening another lead.
document.addEventListener('click',function(ev){
 if(!DATA)return;
 var card=ev.target.closest&&ev.target.closest('.card[data-id],[data-leadtools]');
 if(!card)return;
 var id=card.getAttribute('data-leadtools')||card.getAttribute('data-id');
 if(id&&findLead(id)&&id!==tsActiveLead){tsActiveLead=id;tsSchedule(1200);}
});


hubAPI.syncPanel=function(root){
 var c=tsConfig();
 root.innerHTML='<div class="note">Team progress is encrypted on this device before it is sent to the company Google Sheet. Export and Import remain available below.</div>'+
 '<p role="status" data-tsstatus>'+esc(tsStatus)+'</p>'+
 (c.url&&c.enabled!==false?'<div class="hubactions"><button class="btn primary" id="tssync">Sync now</button><button class="btn" id="tslink">Copy connection link for another device</button><button class="btn" id="tsdisconnect">Disconnect this device</button></div>':'')+
 '<details'+(c.url&&c.enabled!==false?'':' open')+'><summary>Connect a company sync address</summary>'+
 '<label class="f" for="tsurl">Apps Script web app address</label><input id="tsurl" type="url" autocomplete="off" placeholder="https://script.google.com/macros/s/.../exec" value="'+esc(c.url||'')+'">'+
 '<label class="f" for="tspair">One-time pairing code, only when first setting up sync</label><input id="tspair" type="password" autocomplete="off">'+
 '<label class="f" for="tspassword">Your personal password, to use it on your other devices</label><input id="tspassword" type="password" autocomplete="current-password">'+
 '<div class="hubactions"><button class="btn primary" id="tsconnect">Connect and sync</button></div></details>'+
 '<details><summary>Enable my password on other devices</summary><label class="f" for="tsenablepw">Current personal password</label><input id="tsenablepw" type="password" autocomplete="current-password"><div class="hubactions"><button class="btn" id="tsenable">Enable cross device password</button></div></details>'+
 '<div class="err" id="tserror" role="alert"></div>';

 on('tssync',function(){tsRun();});
 on('tslink',function(){
  var u=new URL(location.href);u.search='';u.hash='hubsync='+encodeURIComponent(c.url);
  copyText(u.href);
 });
 on('tsdisconnect',function(){
  if(tsRunning){toast('Wait for the current sync to finish.');return;}
  if(!confirm('Disconnect automatic sync on this device? Saved progress will remain here.'))return;
  var cc=tsConfig();cc.enabled=false;tsStore(cc);tsSetStatus('Automatic sync is disconnected on this device');hubAPI.syncPanel(root);
 });
 async function enablePassword(password){
  var session=SESSION;
  if(!password)throw new Error('Enter your personal password.');
  var raw=await unwrapProfile(ME,password);
  try{
   if(SESSION!==session)throw new Error('The hub is locked');
   var existing=tsRead(TS_LOGINS,{})[ME],p=loadProfiles()[ME];
   if(!existing||existing.wrappedKey!==p.wrappedKey)await tsMakeLogin(ME,password,raw);
  }finally{wipe(raw);}
 }
 on('tsconnect',async function(){
  var b=this,err=byId('tserror');b.disabled=true;err.textContent='';
  try{
   if(tsRunning)throw new Error('Wait for the current sync to finish.');
   var url=byId('tsurl').value.trim(),pair=byId('tspair').value.trim(),password=byId('tspassword').value;
   if(!tsValidUrl(url))throw new Error('Enter the Google Apps Script web app address ending in /exec.');
   var session=SESSION;
   await enablePassword(password);
   if(byId('tspassword'))byId('tspassword').value='';
   if(SESSION!==session)return;
   var k=await tsCurrentKeys();
   if(pair)await tsPost(url,{action:'pair',code:pair,authHash:await tsSha(k.auth)});
   await tsPost(url,{action:'sync',auth:k.auth,since:Number.MAX_SAFE_INTEGER,changes:[]});
   if(SESSION!==session)return;
   var old=tsConfig();
   if(old.url!==url)tsStore({url:url,enabled:true,revision:0,records:{},initialized:false});
   else{old.enabled=true;tsStore(old);}
   tsLoginSent='';
   await tsRun();
   if(root.isConnected&&DATA)hubAPI.syncPanel(root);
  }catch(e){if(err)err.textContent=e.name==='OperationError'?'Your personal password is incorrect.':e.message;}
  finally{b.disabled=false;}
 });
 on('tsenable',async function(){
  var b=this,err=byId('tserror');b.disabled=true;err.textContent='';
  try{
   await enablePassword(byId('tsenablepw').value);
   byId('tsenablepw').value='';
   tsLoginSent='';
   await tsRun();
   toast('Your password is ready for your other devices');
  }catch(e){err.textContent=e.name==='OperationError'?'Your personal password is incorrect.':e.message;}
  finally{b.disabled=false;}
 });
};

hubAPI.presencePanel=function(root){
 if(!DATA)return;
 var recent=tsPresence.filter(function(p){return Date.now()-Date.parse(p.at)<180000;});
 root.innerHTML=DATA.team.map(function(m){
  var p=m.id===ME?tsPresenceData():recent.filter(function(x){return x.who===m.id;})[0];
  var last=sharedList('activity').filter(function(a){return a.by===m.id;}).sort(function(a,b){return String(b.at).localeCompare(String(a.at));})[0];
  var text=p?(m.id===ME?'You are here':'Online')+' | '+esc(p.tab):'Not currently online';
  if(p&&p.lead&&findLead(p.lead))text+=' | <button class="btn small" data-leadtools="'+esc(p.lead)+'">'+esc(findLead(p.lead).company)+'</button>';
  var l=last&&findLead(last.lead);
  return '<div class="hubitem"><b>'+esc(m.name)+'</b><div class="note">'+text+'</div>'+
   (last?'<div class="note">Last activity: '+esc(last.text)+(l?' | '+esc(l.company):'')+' | '+esc(hubTime(last.at))+'</div>':'')+'</div>';
 }).join('')+(tsConfig().enabled&&tsConfig().url?'':'<div class="note">Connect automatic team sync to see teammates live.</div>');
};

function tsInbox(){
 return Object.keys(sharedAll()).map(function(k){return sharedAll()[k];}).filter(function(v){
  return v&&!v.deleted&&v.by!==ME&&((v.type==='note'&&(v.mentions||[]).indexOf(ME)>=0)||(v.type==='handover'&&v.to===ME));
 }).sort(function(a,b){return String(b.updated).localeCompare(String(a.updated));});
}
function tsSeen(v){return !!sharedGet('read:'+ME+':'+v.key);}
hubAPI.inboxPanel=function(root){
 var list=tsInbox();
 root.innerHTML=list.length?list.slice(0,100).map(function(v){
  var l=findLead(v.lead);
  return '<div class="hubitem"><b>'+esc(memberName(v.by))+'</b> '+(v.type==='handover'?'handed a lead to you':'mentioned you')+(!tsSeen(v)?' <span class="chip gold">New</span>':'')+
   '<div>'+esc(v.text||'')+'</div><div class="note">'+esc(hubTime(v.updated))+'</div>'+
   (l?'<button class="btn small" data-tsinbox="'+esc(v.key)+'">Open '+esc(l.company)+'</button>':'')+'</div>';
 }).join(''):'<div class="note">No mentions or handovers for you yet.</div>';
 Array.from(root.querySelectorAll('[data-tsinbox]')).forEach(function(b){
  b.addEventListener('click',function(){
   var v=sharedGet(b.getAttribute('data-tsinbox'));if(!v)return;
   sharedSet('read:'+ME+':'+v.key,'read',{});
   openLeadWorkspace(v.lead);renderHubToolbar();
  });
 });
};
onHub('toolbar',function(){
 var n=tsInbox().filter(function(v){return !tsSeen(v);}).length;
 return n?'<button class="btn small primary" data-hubopen="hub-team" data-fn="openInbox">Mentions and handovers ('+n+')</button>':'';
});
hubAPI.openInbox=function(){hubModal('Mentions and handovers','');hubAPI.inboxPanel(byId('hubmodalbody'));};


function tsDayStats(day){
 var L=loadLimits(),points=pointEvents();
 return DATA.team.map(function(m){
  var d=(L[m.id]||{})[day]||{};
  var p=points.filter(function(x){return x.who===m.id&&localDay(x.date)===day;});
  function count(type){return p.filter(function(x){return x.type===type;}).length;}
  return {id:m.id,name:m.name,email:Number(d.email)||0,whatsapp:Number(d.whatsapp)||0,linkedin:Number(d.linkedin)||0,form:Number(d.form)||0,
   call:Object.keys(d.recorded||{}).filter(function(k){return d.recorded[k]&&d.recorded[k].channel==='call';}).length,
   sent:count('send'),replies:count('reply'),points:p.reduce(function(n,x){return n+POINT_VALUES[x.type];},0)};
 });
}
hubAPI.summaryPanel=function(root){
 var day=root.getAttribute('data-day')||todayStr();
 var rows=tsDayStats(day);
 var notes=sharedList('note').filter(function(n){return localDay(n.at||n.updated)===day;}).length;
 var flags=sharedList('activity').filter(function(a){return localDay(a.at)===day&&/upfront|bad lead|scam/i.test(a.text);}).length;
 var due=DATA.leads.filter(function(l){var e=eff(l);return e.fuDue&&!e.blocked;}).length;
 var text='AFRI TITAN daily team summary for '+day+'\n\n'+rows.map(function(r){
  return r.name+': '+r.sent+' messages sent, '+r.replies+' replies, '+r.points+' points. Email '+r.email+', WhatsApp '+r.whatsapp+', LinkedIn '+r.linkedin+', contact forms '+r.form+', calls '+r.call+'.';
 }).join('\n')+'\n\nShared notes: '+notes+'\nSafety reports: '+flags+(day===todayStr()?'\nFollow ups due now: '+due:'');
 root.innerHTML='<label class="f">Day</label><input type="date" data-tsday value="'+esc(day)+'">'+preX(text)+copyBtn(text,'Copy daily summary')+
 '<div class="note">Includes progress saved here and updates received through sync or import.</div>';
 root.querySelector('[data-tsday]').addEventListener('change',function(){root.setAttribute('data-day',this.value||todayStr());hubAPI.summaryPanel(root);});
};

hubAPI.dashboardPanel=function(root){
 if(ME!=='zeyad'&&ME!=='lucky'){root.innerHTML='<div class="note">This dashboard is available to '+esc(memberName('zeyad'))+' and '+esc(memberName('lucky'))+'.</div>';return;}
 var stats={ready:0,sent:0,replied:0,declined:0,blocked:0,due:0,held:0};
 var per={};DATA.team.forEach(function(m){per[m.id]={sent:0,replies:0,ready:0,locked:0};});
 DATA.leads.forEach(function(l){
  var e=eff(l),lock=leadLock(l);
  if(e.blocked)stats.blocked++;
  else if(e.status==='not_sent'){if(l.held)stats.held++;else stats.ready++;}
  else if(stats[e.status]!==undefined)stats[e.status]++;
  if(e.fuDue&&!e.blocked)stats.due++;
  if(per[e.owner]&&e.status==='not_sent'&&!e.blocked&&!l.held)per[e.owner].ready++;
  if(lock&&per[lock.by])per[lock.by].locked++;
 });
 pointEvents().forEach(function(p){if(per[p.who]){if(p.type==='send')per[p.who].sent++;if(p.type==='reply')per[p.who].replies++;}});
 var deals=DATA.deals.filter(function(d){return d.group!=='Closed'&&!d.doNotDeal;});
 root.innerHTML='<div class="hubgrid">'+[
 ['Ready to contact',stats.ready],['Sent, waiting for reply',stats.sent],['Replied',stats.replied],['Follow ups due',stats.due],['Held',stats.held],['Do not contact',stats.blocked],
 ['Active deals',deals.length],['Waiting on us',deals.filter(function(d){return d.group==='Waiting on us';}).length]
 ].map(function(x){return '<div class="hubstat"><b>'+fmt(x[1],0)+'</b>'+esc(x[0])+'</div>';}).join('')+'</div>'+
 '<div class="hubscroll"><table><thead><tr><th>Name</th><th>Ready</th><th>Messages sent</th><th>Replies</th><th>Reserved leads</th></tr></thead><tbody>'+
 DATA.team.map(function(m){var p=per[m.id];return '<tr><td>'+esc(m.name)+'</td><td>'+p.ready+'</td><td>'+p.sent+'</td><td>'+p.replies+'</td><td>'+p.locked+'</td></tr>';}).join('')+
 '</tbody></table></div>'+hubHook('dashboardExtra').join('')+
 '<h3>Recent team activity</h3>'+tsHistory(sharedList('activity'),true,15);
};
function tsHistory(list,showLead,limit){
 list=list.slice().sort(function(a,b){return String(b.at||b.updated).localeCompare(String(a.at||a.updated));});
 if(!list.length)return '<div class="note">No activity recorded yet.</div>';
 return list.slice(0,limit||100).map(function(a){
  var l=showLead?findLead(a.lead):null;
  return '<div class="hubitem"><div>'+esc(a.text)+'</div><div class="note">'+esc(memberName(a.by))+' | '+esc(hubTime(a.at||a.updated))+
   (l?' | <button class="btn small" data-leadtools="'+esc(l.id)+'">'+esc(l.company)+'</button>':'')+'</div></div>';
 }).join('');
}

function tsMentions(text){
 var found=[],low=text.toLowerCase();
 DATA.team.forEach(function(m){
  var aliases=[m.name.toLowerCase(),m.name.split(' ')[0].toLowerCase(),m.id.toLowerCase()];
  if(aliases.some(function(a){
   var needle='@'+a,pos=low.indexOf(needle);
   while(pos>=0){
    var next=low.charAt(pos+needle.length);
    if(!next||!/[a-z0-9]/.test(next))return true;
    pos=low.indexOf(needle,pos+1);
   }
   return false;
  }))found.push(m.id);
 });
 return found;
}
hubAPI.checkSensitiveText=function(text){
 var t=String(text||'');
 if((DATA.inputRules.people||[]).concat(DATA.inputRules.commodities||[]).some(function(x){return t.toLowerCase().indexOf(x)>=0;}))return 'This entry contains material that is outside the hub.';
 if(/\b(swift|iban|bic)\s*(code|number)?\s*[:=]\s*\S+/i.test(t)||/\b[A-Z]{2}\d{2}[A-Z0-9]{11,30}\b/.test(t))return 'Do not save bank or SWIFT details in the hub.';
 return '';
};
var tsUpfront=/(?:up\s*front|advance|registration|activation|processing|release|commitment|administration|admin|documentation|inspection|facilitation|security|booking)\s+(?:fee|fees|payment|deposit|charge)|(?:pay|send|transfer|deposit)\s+(?:\S+\s+){0,4}(?:before|first|in advance)|(?:fee|payment|deposit)\s+(?:required\s+)?(?:before|in advance)|pay(?:ment)?\s+to\s+(?:a\s+)?personal\s+account/i;
hubAPI.upfrontRisk=function(text){
 return String(text||'').split(/[\n.!?;]+/).some(function(p){
  if(!tsUpfront.test(p))return false;
  var clean=p.replace(/\b(?:do not|don't|never|no|not|without|won't|will not|does not|cannot)\b[^,]{0,80}/ig,'');
  return tsUpfront.test(clean);
 });
};

hubAPI.leadWorkspace=function(id){
 var l=findLead(id);if(!l||!DATA)return;
 hubLeadContext=id;
 var e=eff(l),lock=leadLock(l);
 var notes=sharedList('note',id).sort(function(a,b){return String(b.at).localeCompare(String(a.at));});
 var canHandover=!lockedByOther(l)||ME==='zeyad'||ME==='lucky';
 var h='<div class="meta">'+esc([l.country,l.commodity||l.service,statusLabel(l,e),'Owner: '+(memberName(e.owner)||'Not assigned')].filter(Boolean).join(' | '))+'</div>';
 if(lock)h+='<div class="'+(lock.by===ME?'note':'warnbox')+'">'+esc(lock.by===ME?'Reserved for you until '+localDay(lock.until)+'.':lockText(lock))+'</div>';
 h+='<div class="hubactions">'+hubHook('leadTools',l).filter(function(v){return typeof v==='string';}).join('')+'</div>';
 h+='<h3>Shared notes</h3><label class="f" for="tsnote">Add a note for the team</label><textarea id="tsnote" rows="3" maxlength="4000" placeholder="Use @ and a full name to mention a teammate"></textarea><div class="hubactions">'+
 DATA.team.filter(function(m){return m.id!==ME;}).map(function(m){return '<button type="button" class="btn small" data-tsmention="'+esc(m.name)+'">@'+esc(m.name)+'</button>';}).join('')+
 '</div><div id="tsnotewarn"></div><button class="btn primary" id="tssavenote">Save shared note</button>';
 h+=notes.map(function(n){return '<div class="hubitem"><div style="white-space:pre-wrap">'+esc(n.text)+'</div>'+(hubAPI.upfrontRisk(n.text)?'<div class="warnbox hubred">Red flag: possible upfront fee or personal payment request. Stop and check with Zeyad or Lucky.</div>':'')+'<div class="note">'+esc(memberName(n.by))+' | '+esc(hubTime(n.at))+'</div></div>';}).join('');
 if(e.note)h+='<div class="hubitem"><b>Existing lead note</b><div style="white-space:pre-wrap">'+esc(e.note)+'</div></div>';
 h+='<h3>Handover</h3>';
 if(canHandover&&!e.blocked){
  h+='<label class="f" for="tshandover">Hand this lead to</label><select id="tshandover"><option value="">Choose a teammate</option>'+
  DATA.team.filter(function(m){return m.id!==ME;}).map(function(m){return '<option value="'+esc(m.id)+'">'+esc(m.name)+'</option>';}).join('')+
  '</select><label class="f" for="tshandonote">Handover note</label><textarea id="tshandonote" rows="2" maxlength="2000"></textarea><div class="hubactions"><button class="btn" id="tsdohandover">Hand over lead</button></div>';
 }else h+='<div class="note">'+(e.blocked?'This lead is blocked from contact.':'Only the person who reserved this lead can hand it over, unless Zeyad or Lucky transfers it.')+'</div>';
 var history=sharedList('activity',id);
 if(!history.length&&e.sentDate)h+='<h3>Activity history</h3><div class="note">First recorded sending: '+esc(e.sentDate)+'</div>';
 else h+='<h3>Activity history ('+history.length+')</h3>'+tsHistory(history,false,100);
 var root=hubModal(l.company,h);
 Array.from(root.querySelectorAll('[data-tsmention]')).forEach(function(b){
  b.addEventListener('click',function(){var t=byId('tsnote');t.value+=(t.value&&!/\s$/.test(t.value)?' ':'')+'@'+b.getAttribute('data-tsmention')+' ';t.focus();});
 });
 byId('tsnote').addEventListener('input',function(){
  byId('tsnotewarn').innerHTML=hubAPI.upfrontRisk(this.value)?'<div class="warnbox hubred">Red flag: possible upfront fee or personal payment request. Do not pay. Check with Zeyad or Lucky.</div>':'';
 });
 on('tssavenote',function(){
  var text=byId('tsnote').value.trim();if(!text){toast('Write a note first');return;}
  var problem=hubAPI.checkSensitiveText(text);if(problem){toast(problem);return;}
  var mentions=tsMentions(text);
  sharedSet('note:'+hubId(),'note',{text:text,mentions:mentions,at:new Date().toISOString()},id,true);
  addLeadActivity(id,mentions.length?'Added a shared note mentioning '+mentions.map(memberName).join(', '):'Added a shared note');
  if(!saveState()){toast('Could not save on this device');return;}
  toast('Shared note saved');hubAPI.leadWorkspace(id);
 });
 on('tsdohandover',function(){
  var to=byId('tshandover').value,text=byId('tshandonote').value.trim();
  if(!to||!member(to)){toast('Choose a teammate');return;}
  var currentLock=lockedByOther(l);
  if(currentLock&&ME!=='zeyad'&&ME!=='lucky'){toast(lockText(currentLock));return;}
  if(dncHit(l)){toast('This lead is blocked from contact');return;}
  var problem=hubAPI.checkSensitiveText(text);if(problem){toast(problem);return;}
  var x=ls(id),now=new Date();
  x.assignee=to;x.handoverAt=now.toISOString();
  x.contactLock={by:to,since:now.toISOString(),until:new Date(now.getTime()+7*86400000).toISOString()};
  x.contactLockCleared=false;touch(id);
  sharedSet('handover:'+hubId(),'handover',{to:to,text:text,at:now.toISOString()},id,true);
  addLeadActivity(id,'Handed over to '+memberName(to)+(text?': '+text:''));
  saveState();toast('Lead handed over to '+memberName(to));hubAPI.leadWorkspace(id);
 });
};
hubAPI.backToLead=function(){hubAPI.leadWorkspace(hubLeadContext);};

hubAPI.prepareInvite=async function(opened){
 var url=await tsDiscover(opened.data);
 if(!url)return;
 var k=await tsKeys(opened.raw),since=0,latest=new Map();
 for(var page=0;page<40;page++){
  var out=await tsPost(url,{action:'sync',auth:k.auth,since:since,changes:[]});
  for(var r of out.records||[]){
   var v=await tsDecrypt(k.enc,r);
   if(await tsId(k,v.key)!==r.id)throw new Error('Sync record could not be verified');
   var parts=JSON.parse(v.key);
   if(parts[0]==='profiles'&&!v.deleted)latest.set(parts[1],v.value);
  }
  if(!out.more)break;
  since=out.revision;
 }
 var ps=loadProfiles(),logins=tsRead(TS_LOGINS,{});
 latest.forEach(function(v,id){
  if(!opened.data.team.some(function(m){return m.id===id;}))return;
  tsValidateProfile(v.profile);
  var cur=ps[id];
  if(!cur||String(v.profile.updated||'')>=String(cur.updated||'')){
   ps[id]=v.profile;
   if(v.login)logins[id]=v.login;
  }
 });
 writeProfiles(ps);localStorage.setItem(TS_LOGINS,JSON.stringify(logins));
};

hubAPI.showDeviceLogin=function(url,prefill){
 authGen++;
 clearHub();
 authForm('Sign in on this device','Enter your full name and your personal password.','<label class="f authlabel" for="tsloginname">Your full name</label><input id="tsloginname" autocomplete="username" value="'+esc(prefill||'')+'">'+pwField('tsloginpw','Personal password','current-password'),'Sign in',
 linkBtn('tsinvite','Use invite code instead'));
 on('tsinvite',function(){showInvite();});
 submit(async function(){
  var name=byId('tsloginname').value.trim(),password=byId('tsloginpw').value;
  if(!name||!password){msg('Enter your full name and personal password.');return;}
  var gen=authGen;busy(true);msg('Checking...');
  try{
   await fetchData();
   var opened=await tsRemoteLogin(url,name,password);
   password='';
   if(gen!==authGen){wipe(opened.raw);return;}
   localStorage.setItem(ACTIVE_KEY,opened.id);localStorage.setItem(WHO_KEY,opened.id);
   var c=tsRead(TS_CONFIG,{});
   if(c.url!==url)tsStore({url:url,enabled:true,revision:0,records:{},initialized:false});
   else{c.enabled=true;tsStore(c);}
   ME=opened.id;SESSION={id:opened.id,raw:opened.raw};DATA=opened.data;
   currentTab='mywork';enterApp();
  }catch(e){
   if(gen!==authGen)return;
   msg(navigator.onLine?'Could not sign in. Check your full name and personal password.':'You are offline. Connect to the internet to sign in on a new device.');
   busy(false);
  }
 });
};
hubAPI.retryPassword=async function(id,password,url){
 var p=loadProfiles()[id];if(!p)throw new Error('No profile');
 return tsRemoteLogin(url,p.name,password);
};

}};})();
