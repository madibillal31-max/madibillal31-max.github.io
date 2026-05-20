// ========================================
// 📦 قائمة المنتجات - أضف/احذف/عدل هنا فقط
// ========================================
const productsData = {
    1: {
        name: "قفطان تقليدي فاخر",
        price: 12000,
        defaultStock: 5,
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
    2: {
        name: "جلابة حريرية",
        price: 8500,
        defaultStock: 3,
        videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
        mainImage: "https://images.unsplash.com/photo-1564257631407-4deb1f99d992?w=500",
        images: [
            "https://images.unsplash.com/photo-1564257631407-4deb1f99d992?w=500",
            "https://images.unsplash.com/photo-1534787238916-9ba6764efd4f?w=500",
            "https://images.unsplash.com/photo-1583391733956-6c1827f99875?w=500",
            "https://images.unsplash.com/photo-1606760227091-3dd870d97f1d?w=500",
            "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=500"
        ]
    },
    3: {
        name: "كيمونو مغربي",
        price: 15000,
        defaultStock: 4,
        videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
        mainImage: "https://images.unsplash.com/photo-1583391733956-6c1827f99875?w=500",
        images: [
            "https://images.unsplash.com/photo-1583391733956-6c1827f99875?w=500",
            "https://images.unsplash.com/photo-1534787238916-9ba6764efd4f?w=500",
            "https://images.unsplash.com/photo-1564257631407-4deb1f99d992?w=500",
            "https://images.unsplash.com/photo-1606760227091-3dd870d97f1d?w=500",
            "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=500"
        ]
    },
    4: {
        name: "فستان تقليدي بديل",
        price: 9800,
        defaultStock: 100,
        videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
        mainImage: "https://images.unsplash.com/photo-1606760227091-3dd870d97f1d?w=500",
        images: [
            "https://images.unsplash.com/photo-1606760227091-3dd870d97f1d?w=500",
            "https://images.unsplash.com/photo-1534787238916-9ba6764efd4f?w=500",
            "https://images.unsplash.com/photo-1564257631407-4deb1f99d992?w=500",
            "https://images.unsplash.com/photo-1583391733956-6c1827f99875?w=500",
            "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=500"
        ]
    }
};

// ========================================
// 📝 قالب إضافة منتج جديد (انسخ والصق)
// ========================================
// 5: {
//     name: "اسم المنتج الجديد",
//     price: 10000,
//     defaultStock: 5,
//     videoUrl: "رابط الفيديو",
//     mainImage: "رابط الصورة الرئيسية",
//     images: [
//         "رابط صورة 1",
//         "رابط صورة 2",
//         "رابط صورة 3",
//         "رابط صورة 4",
//         "رابط صورة 5"
//     ]
// },

// ========================================
// دوال مساعدة (لا تعدلها)
// ========================================
function getProductsList() {
    const products = [];
    for (let id in productsData) {
        products.push({
            id: parseInt(id),
            name: productsData[id].name,
            price: productsData[id].price,
            stock: productsData[id].defaultStock,
            image: productsData[id].mainImage
        });
    }
    return products;
}

function getProductById(id) {
    return productsData[id];
}