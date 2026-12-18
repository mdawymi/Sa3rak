self.addEventListener("push", function(event) {
  let data = {
    title: "سعرك",
    body: "فيه تحديث جديد للأسعار"
  };

  if (event.data) {
    try {
      data = event.data.json();
    } catch (e) {
      data.body = event.data.text();
    }
  }

  event.waitUntil(
    self.registration.showNotification(data.title || "سعرك", {
      body: data.body || "",
      icon: "./icon-192.png",
      badge: "./icon-192.png",
      data: {
        url: "./"
      }
    })
  );
});

self.addEventListener("notificationclick", function(event) {
  event.notification.close();

  event.waitUntil(
    clients.openWindow("./")
  );
});
