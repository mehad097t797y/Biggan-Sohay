self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',()=>{});
self.addEventListener('push',e=>{const d=e.data?e.data.json():{};e.waitUntil(registration.showNotification(d.title||'বিজ্ঞান সহায়',{body:d.body,icon:'icon-192.png',badge:'icon-192.png',data:d.link,vibrate:[200,100,200]}))});
self.addEventListener('notificationclick',e=>{e.notification.close();const l=e.notification.data||'',m=/^room:(\d+)$/.exec(l);const u=new URL(m?'./?room='+m[1]+'#/room':'./'+l,registration.scope).href;
e.waitUntil(clients.matchAll({type:'window'}).then(w=>w[0]?w[0].focus().then(c=>c.navigate(u)):clients.openWindow(u)))});
