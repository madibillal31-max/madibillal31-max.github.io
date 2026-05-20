// ============================================
// 📦 قائمة المنتجات - أضف منتجك الجديد هنا
// ============================================
const products = [
    { 
        id: 1, 
        name: "قفطان تقليدي فاخر", 
        price: 12000,
        stock: 5,  // عدد القطع المتوفرة
        videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
        mainImage: "https://images.unsplash.com/photo-1534787238916-9ba6764efd4f?w=500",
        images: [
            "https://images.unsplash.com/photo-1534787238916-9ba6764efd4f?w=500",
            "https://images.unsplash.com/photo-1564257631407-4deb1f99d992?w=500",
            "https://images.unsplash.com/photo-1583391733956-6c1827f99875?w=500",
            "https://images.unsplash.com/photo-1606760227091-3dd870d97f1d?w=500",
            "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=500"
        ]
    },
    // ========================================
    // 👇 انسخ هذا القالب لإضافة منتج جديد
    // ========================================
    // { }
    //     id: 2, 
    //     name: "جلابة حريرية", 
    //     price: 8500,
    //     stock: 3,
    //     videoUrl: "رابط الفيديو",
    //     mainImage: "رابط الصورة الرئيسية",
    //     images: ["صورة1", "صورة2", "صورة3", "صورة4", "صورة5"]
    // },
];

// ============================================
// حفظ واستعادة المخزون من localStorage
// ============================================
function initializeStock() {
    products.forEach(p => {
        localStorage.setItem(`stock_${p.id}`, p.stock);
    });
    localStorage.setItem('allProducts', JSON.stringify(products));
}

function loadSavedStock() {
    products.forEach(product => {
        const savedStock = localStorage.getItem(`stock_${product.id}`);
        if (savedStock !== null) {
            product.stock = parseInt(savedStock);
        }
    });
}

// تحميل المخزون المحفوظ
if (localStorage.getItem('stock_1') === null) {
    initializeStock();
} else {
    loadSavedStock();
}

// ============================================
// عرض المنتجات في الصفحة الرئيسية
// ============================================
function displayProducts() {
    const grid = document.getElementById('productsGrid');
    if (!grid) return;
    
    grid.innerHTML = '';
    products.forEach(product => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.onclick = () => {
            localStorage.setItem('selectedProduct', JSON.stringify(product));
            window.location.href = 'product.html';
        };
        
        const stockText = product.stock > 0 
            ? `<span style="color: #28a745; font-size: 0.85rem; display: block; margin-top: 5px;">📦 متبقي: ${product.stock}</span>` 
            : `<span style="color: #dc3545; font-size: 0.85rem; display: block; margin-top: 5px;">🔄 حجز مسبق</span>`;
        
        card.innerHTML = `
            <img src="${product.mainImage}" alt="${product.name}" class="product-img">
            <div class="product-info">
                <h3 class="product-title">${product.name}</h3>
                <p class="product-price">${product.price} دج</p>
                ${stockText}
            </div>
        `;
        grid.appendChild(card);
    });
}

document.addEventListener('DOMContentLoaded', displayProducts);