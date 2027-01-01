(function(){window.afriHubModules=window.afriHubModules||{};window.afriHubModules["hub-system"]=function(env){with(env){

hubAPI.displayPanel=function(){
 var d=hubDisplayPrefs();
 hubModal('Display and offline',
 '<label class="f" for="systheme">Theme</label>'+
 '<select id="systheme"><option value="dark">Dark</option><option value="light">Light</option></select>'+
 '<label class="f" for="syssize">Text size</label><select id="syssize"><option value="small">Small</option><option value="normal">Normal</option><option value="large">Large</option><option value="xlarge">Extra large</option></select>'+
 '<h3>Offline use</h3><p id="sysoffline">'+('serviceWorker' in navigator?'The hub saves its main files for offline use. You still need your personal password to open it.':'This browser does not support offline use.')+'</p>'+
 '<p class="note" id="sysnetwork">'+(navigator.onLine?'You are online.':'You are offline.')+' Changes made offline stay on this device and sync when you reconnect.</p>'+
 '<button class="btn primary" id="syssaveoffline">Save all hub tools for offline use</button>');
 byId('systheme').value=d.theme;byId('syssize').value=d.size;
 function change(){
  localStorage.setItem('afriTitanHubDisplay.v1',JSON.stringify({theme:byId('systheme').value,size:byId('syssize').value}));
  hubApplyDisplay();
 }
 byId('systheme').addEventListener('change',change);
 byId('syssize').addEventListener('change',change);
 on('syssaveoffline',async function(){
  var b=this;b.disabled=true;
  try{
   if(!('serviceWorker' in navigator))throw new Error('Offline use is not supported.');
   var reg=await navigator.serviceWorker.register('./sw.js',{scope:'./'});
   await navigator.serviceWorker.ready;
   var images=[];
   var c=typeof commodityData!=='undefined'?commodityData:null;
   if(!c){try{c=await (await fetch('commodities.json')).json();}catch(e){}}
   if(c){
    var scan=function(o){
     if(typeof o==='string'){if(/^\.?\/?commodities\/[a-z0-9-]+\.jpg$/.test(o))images.push('./'+o.replace(/^\.?\//,''));}
     else if(o&&typeof o==='object')Object.keys(o).forEach(function(k){scan(o[k]);});
    };
    scan(c);
   }
   var worker=reg.active||(await navigator.serviceWorker.ready).active;
   worker.postMessage({type:'offline-save',images:Array.from(new Set(images))});
   if(byId('sysoffline'))byId('sysoffline').textContent='Saving hub tools and images...';
  }catch(e){if(byId('sysoffline'))byId('sysoffline').textContent=e.message;b.disabled=false;}
 });
};
if('serviceWorker' in navigator)navigator.serviceWorker.addEventListener('message',function(ev){
 if(ev.data&&ev.data.type==='offline-saved'){
  var el=byId('sysoffline'),b=byId('syssaveoffline');
  if(el)el.textContent=ev.data.failed?'Some files could not be saved. Try again when your connection is stable.':'The hub is saved for offline use on this device.';
  if(b)b.disabled=false;
 }
});
onHub('toolbar',function(){return navigator.onLine?'':'<span class="chip gold">Offline</span>';});
window.addEventListener('online',function(){if(DATA)renderHubToolbar();});
window.addEventListener('offline',function(){if(DATA)renderHubToolbar();});

}};})();
