console.log("Sarak app is running");
function searchProducts() {
  const input = document.getElementById("searchInput");
  const product = input.value.trim();

  if (!product) {
    alert("اكتب اسم المنتج أولاً");
    return;
  }

  alert("جاري البحث عن: " + product);
}
function showCustomer() {
  document.querySelector(".welcome").style.display = "none";
  document.querySelector(".choice").style.display = "none";
  document.querySelector(".search").style.display = "block";
}

function showStore() {
  alert("منطقة صاحب المتجر قيد التجهيز");
}
