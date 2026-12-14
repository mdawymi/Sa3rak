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
