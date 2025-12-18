// التنقل بين الصفحات
function goPage(page){
    window.location.href = page;
}

// إضافة منتج والذهاب لصفحة cart
function addToCart(productName){
    // حفظ اسم المنتج
    localStorage.setItem("selectedProduct", productName);

    // الانتقال لصفحة الكارت
    window.location.href = "cart.html";
}