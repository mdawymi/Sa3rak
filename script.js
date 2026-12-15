
console.log("Sarak scanner is ready");

let scanner = null;
let scannerLibraryLoaded = false;

function toggleMenu() {
  const menu = document.getElementById("menu");
  menu.hidden = !menu.hidden;
}

function loadScannerLibrary() {
  return new Promise((resolve, reject) => {
    if (window.Html5Qrcode) {
      resolve();
      return;
    }

    const script = document.createElement("script");
    script.src = "https://unpkg.com/html5-qrcode";
    script.onload = () => resolve();
    script.onerror = () => reject(
      new Error("تعذر تحميل مكتبة الماسح")
    );

    document.head.appendChild(script);
  });
}

async function startCamera() {
  alert("زر الكاميرا شغّال");
  const input = document.getElementById("barcodeInput");

  const overlay = document.createElement("div");
  overlay.id = "scannerOverlay";

  overlay.style.cssText = `
    position:fixed;
    inset:0;
    z-index:9999;
    background:#102c25;
    display:flex;
    flex-direction:column;
    align-items:center;
    justify-content:center;
    padding:20px;
    color:white;
    font-family:Arial;
  `;

  overlay.innerHTML = `
    <h2>امسح باركود المنتج</h2>
    <p>وجّه الكاميرا نحو الباركود</p>
    <div id="reader" style="width:100%;max-width:420px;background:white;border-radius:15px;overflow:hidden"></div>
    <button id="closeScanner" style="margin-top:25px;padding:14px 35px;border:0;border-radius:12px;background:#0b9877;color:white;font-size:17px">
      إغلاق الكاميرا
    </button>
  `;

  document.body.appendChild(overlay);

  document.getElementById("closeScanner").onclick =
    closeScanner;

  try {
    await loadScannerLibrary();

    scanner = new Html5Qrcode("reader");

    await scanner.start(
      { facingMode: "environment" },
      {
        fps: 10,
        qrbox: { width: 250, height: 150 }
      },
      async (decodedText) => {
        input.value = decodedText;
        await closeScanner();
        alert("تم قراءة الباركود بنجاح!");
      },
      () => {}
    );

  } catch (error) {
    alert(
      "تعذر تشغيل الكاميرا. تأكد من السماح باستخدام الكاميرا، وأن الصفحة مفتوحة من عنوان آمن HTTPS."
    );
    await closeScanner();
  }
}

async function closeScanner() {
  if (scanner) {
    try {
      await scanner.stop();
      scanner.clear();
    } catch (error) {
      console.log(error);
    }
    scanner = null;
  }

  const overlay = document.getElementById("scannerOverlay");
  if (overlay) overlay.remove();
}

function searchProducts() {
  const barcode = document
    .getElementById("barcodeInput")
    .value.trim();

  if (!barcode) {
    alert("أدخل رقم الباركود أولاً");
    return;
  }

  document.getElementById("resultMessage").textContent =
    "رقم الباركود: " + barcode +
    " — جاهز للبحث بعد ربط قاعدة البيانات.";

  document.getElementById("results").hidden = false;
  document.querySelector(".search").hidden = true;
}

function hideResults() {
  document.getElementById("results").hidden = true;
  document.querySelector(".search").hidden = false;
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
