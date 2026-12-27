// 오륜 중등1부 출석부: 새 글 푸시 알림
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('push', function (e) {
  var d = {};
  try { d = e.data ? e.data.json() : {}; } catch (x) { d = { title: '새 글', body: e.data ? e.data.text() : '' }; }
  var jobs = [self.registration.showNotification(d.title || '중등1부 출석부', {
    body: d.body || '게시판에 새 글이 올라왔어요.', icon: 'icon-192.png?v=3', badge: 'icon-192.png', tag: d.tag || 'oryun-post', renotify: true, data: { url: './' }
  })];
  if (self.navigator.setAppBadge && d.unread) jobs.push(self.navigator.setAppBadge(d.unread).catch(function () { }));
  e.waitUntil(Promise.all(jobs));
});
self.addEventListener('notificationclick', function (e) {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function (list) {
    for (var i = 0; i < list.length; i++) if ('focus' in list[i]) return list[i].focus();
    return self.clients.openWindow('./');
  }));
});
