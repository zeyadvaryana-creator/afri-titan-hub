
var CACHE='afri-titan-hub-c65617a9fef2';
var ASSETS=["./", "./index.html", "./manifest.webmanifest", "./icon-192.png", "./icon-512.png", "./hub-team.js?v=eee3159f8f1d", "./hub-outreach.js?v=43a71e61049b", "./hub-quality.js?v=5fedb58fabb0", "./hub-deals.js?v=23ae50a0dce3", "./hub-learning.js?v=4fc81b0113f1", "./hub-system.js?v=2ef2b78b6b84", "./hub-u1-outreach.js?v=620cd5c68b8b", "./hub-u2-deals.js?v=cbce96a91194", "./hub-u3-leads-safety.js?v=f0d4898bd290", "./hub-u4-team-market-fun.js?v=ead61afedbd1"];
var SCOPE=new URL(self.registration.scope);
self.addEventListener('install',function(event){
 event.waitUntil(caches.open(CACHE).then(async function(cache){
   await cache.addAll(ASSETS.map(function(a){return new Request(new URL(a,SCOPE),{cache:'reload'});}));
   var data=new URL('data.enc.json',SCOPE).href;
   var r=await fetch(data,{cache:'no-store'});
   if(r.ok)await cache.put(data,r);
 }).then(function(){return self.skipWaiting();}));
});
self.addEventListener('activate',function(event){
 event.waitUntil(caches.keys().then(function(keys){
   return Promise.all(keys.filter(function(k){return k.indexOf('afri-titan-hub-')===0&&k!==CACHE;}).map(function(k){return caches.delete(k);}));
 }).then(function(){return self.clients.claim();}));
});
function allowed(url){
 if(url.origin!==SCOPE.origin||url.pathname.indexOf(SCOPE.pathname)!==0)return false;
 var rel=url.pathname.slice(SCOPE.pathname.length);
 return rel===''||rel==='index.html'||rel==='manifest.webmanifest'||rel==='data.enc.json'||
 rel==='commodities.json'||rel==='news.json'||rel==='sync-endpoint.json'||
 /^hub-(team|outreach|quality|deals|learning|system)\.js$/.test(rel)||
 /^icon-(192|512)\.png$/.test(rel)||/^commodities\/[a-z0-9-]+\.jpg$/.test(rel);
}
async function networkFirst(req,url){
 var cache=await caches.open(CACHE);
 var rel=url.pathname.slice(SCOPE.pathname.length);
 var key=new URL(rel===''?'index.html':rel,SCOPE).href;
 try{
   var response=await Promise.race([
    fetch(req),
    new Promise(function(_,reject){setTimeout(function(){reject(new Error('Network timeout'));},8000);})
   ]);
   if(response&&response.ok&&response.type==='basic'){
    await cache.put(key,response.clone());
    return response;
   }
   if(response&&response.status===404)await cache.delete(key);
   else{
    var fallback=await cache.match(key);
    if(fallback)return fallback;
   }
   return response;
 }catch(e){
   var saved=await cache.match(key);
   if(saved)return saved;
   throw e;
 }
}
async function cacheFirst(req){
 var cache=await caches.open(CACHE);
 var saved=await cache.match(req);
 if(saved)return saved;
 var response=await fetch(req);
 if(response&&response.ok&&response.type==='basic')await cache.put(req,response.clone());
 return response;
}
self.addEventListener('fetch',function(event){
 var req=event.request;
 if(req.method!=='GET')return;
 var url=new URL(req.url);
 if(!allowed(url))return;
 var rel=url.pathname.slice(SCOPE.pathname.length);
 if(/^hub-.*\.js$/.test(rel)||/^commodities\//.test(rel)||/^icon-/.test(rel))
   event.respondWith(cacheFirst(req));
 else event.respondWith(networkFirst(req,url));
});
self.addEventListener('message',function(event){
 if(!event.data||event.data.type!=='offline-save')return;
 event.waitUntil((async function(){
  var cache=await caches.open(CACHE),failed=0;
  var list=ASSETS.concat(['./data.enc.json','./commodities.json','./news.json']).concat(event.data.images||[]);
  for(var i=0;i<list.length;i++){
   try{
    var url=new URL(list[i],SCOPE);
    if(!allowed(url))continue;
    var r=await fetch(url.href,{cache:'no-cache'});
    if(r.ok)await cache.put(/^hub-/.test(url.pathname.slice(SCOPE.pathname.length))?url.href:new URL(url.pathname,SCOPE.origin).href,r);
    else if(r.status!==404)failed++;
   }catch(e){failed++;}
  }
  if(event.source)event.source.postMessage({type:'offline-saved',failed:failed});
 })());
});
