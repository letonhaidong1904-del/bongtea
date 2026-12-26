var C="bongtea-v4";
self.addEventListener("install",function(e){self.skipWaiting();e.waitUntil(caches.open(C).then(function(c){return c.addAll(["./","./index.html","./icon.png"]);}));});
self.addEventListener("activate",function(e){e.waitUntil(self.clients.claim());});
// Mở từ bộ nhớ máy trước (nhanh, không cần mạng), có mạng thì tự cập nhật ngầm
self.addEventListener("fetch",function(e){
  if(e.request.method!=="GET")return;
  e.respondWith(caches.open(C).then(function(c){
    return c.match(e.request).then(function(hit){
      var net=fetch(e.request).then(function(r){if(r.ok)c.put(e.request,r.clone());return r;});
      if(hit){e.waitUntil(net.catch(function(){}));return hit;}
      return net;
    });
  }));
});
