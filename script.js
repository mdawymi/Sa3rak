console.log("Sarak app is running");

function toggleMenu() {
  const menu = document.getElementById("menu");
  menu.hidden = !menu.hidden;
}

function searchProducts() {
  const barcode = document.getElementById("barcodeInput").value.trim();

  if (!barcode) {
    alert("أدخل رقم الباركود أولاً");
    return;
  }

  document.getElementById("resultMessage").textContent =
    "تم استلام الباركود: " + barcode +
    ". البحث الفعلي بالأسعار سيُربط بقاعدة البيانات لاحقاً.";

  document.getElementById("results").hidden = false;
  document.querySelector(".search").hidden = true;
}

function hideResults() {
  document.getElementById("results").hidden = true;
  document.querySelector(".search").hidden = false;
}

function startCamera() {
  alert("سنجهّز تشغيل كاميرا الهاتف ومسح الباركود في الخطوة القادمة.");
}

function showStoreLogin() {
  hidePanels();
  document.getElementById("menu").hidden = true;
  document.getElementById("storeLogin").hidden = false;
  document.querySelector(".search").hidden = true;
}

function showSettings() {
  hidePanels();
  document.getElementById("menu").hidden = true;
  document.getElementById("settings").hidden = false;
  document.querySelector(".search").hidden = true;
}

function hidePanels() {
  document.getElementById("storeLogin").hidden = true;
  document.getElementById("settings").hidden = true;
  document.querySelector(".search").hidden = false;
}
