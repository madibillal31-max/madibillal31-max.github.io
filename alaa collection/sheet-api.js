// رابط Google Sheets Web App الخاص بك
const GOOGLE_SHEET_URL = "https://script.google.com/macros/s/AKfycbzk_ZtuDYuC5MXZddpioYcF5TQFaiRo17sc7_tBZYvzOpTYdUr_lDXLbD5sVp-r9DD09A/exec";

// قائمة الولايات (69 ولاية)
const algerianStates = [
    "أدرار", "الشلف", "الأغواط", "أم البواقي", "باتنة", "بجاية", "بسكرة", "بشار", "البليدة", "البويرة",
    "تمنراست", "تبسة", "تلمسان", "تيارت", "تيزي وزو", "الجزائر", "الجلفة", "جيجل", "سطيف", "سعيدة",
    "سكيكدة", "سيدي بلعباس", "عنابة", "قالمة", "قسنطينة", "المدية", "مستغانم", "المسيلة", "معسكر", "ورقلة",
    "وهران", "البيض", "إليزي", "برج بوعريريج", "بومرداس", "الطارف", "تندوف", "تيسمسيلت", "الوادي", "خنشلة",
    "سوق أهراس", "تيبازة", "ميلة", "عين الدفلى", "النعامة", "عين تموشنت", "غرداية", "غليزان",
    "تيميمون", "برج باجي مختار", "أولاد جلال", "بني عباس", "عين صالح", "عين قزام", "تقرت", "جانت", "المغير", "المنيعة",
    "آفلو", "بريكة", "قصر الشلالة", "مسعد", "عين وسارة", "بوسعادة", "الأبيض سيدي الشيخ", "القنطرة", "بئر العاتر", "قصر البخاري", "العريشة"
];

function populateStates() {
    const stateSelect = document.getElementById('state');
    if (!stateSelect) return;
    algerianStates.forEach(state => {
        const option = document.createElement('option');
        option.value = state;
        option.textContent = state;
        stateSelect.appendChild(option);
    });
}

// دالة لتحديث المخزون بعد الحجز (فقط إذا كان هناك مخزون)
function updateStockAfterBooking(productId, remainingStock) {
    localStorage.setItem(`stock_${productId}`, remainingStock);
    
    const allProducts = localStorage.getItem('allProducts');
    if (allProducts) {
        let products = JSON.parse(allProducts);
        const index = products.findIndex(p => p.id == productId);
        if (index !== -1) {
            products[index].stock = remainingStock;
            localStorage.setItem('allProducts', JSON.stringify(products));
        }
    }
}

async function submitOrder(event) {
    event.preventDefault();
    
    const productId = parseInt(document.getElementById('productIdHidden').value);
    const productName = document.getElementById('productNameHidden').value;
    const productPrice = document.getElementById('productPriceHidden').value;
    
    // الحصول على التاريخ المختار
    const deliveryDate = document.getElementById('deliveryDate').value;
    if (!deliveryDate) {
        alert('⚠️ الرجاء اختيار تاريخ الاستلام المفضل');
        return;
    }
    
    // الحصول على المخزون الحالي
    let currentStock = localStorage.getItem(`stock_${productId}`);
    currentStock = currentStock !== null ? parseInt(currentStock) : 0;
    
    // تحديد نوع الطلب
    let orderType = "";
    let messageToCustomer = "";
    let newStock = currentStock;
    
    if (currentStock > 0) {
        // ✅ حجز عادي - ينقص المخزون
        orderType = "✅ حجز عادي";
        newStock = currentStock - 1;
        updateStockAfterBooking(productId, newStock);
        messageToCustomer = `✅ تم حجز طلبك بنجاح!\n📅 تاريخ الاستلام: ${deliveryDate}\n📦 القطع المتبقية: ${newStock}`;
        
        // تحديث العرض في الصفحة
        const stockDiv = document.getElementById('stockStatus');
        if (newStock > 0) {
            stockDiv.innerHTML = `<div class="stock-available">📦 القطع المتوفرة: ${newStock}</div>`;
        } else {
            stockDiv.innerHTML = `<div class="stock-preorder">🔄 نفد المخزون - يمكنك الحجز المسبق</div>`;
            document.getElementById('submitBtn').textContent = '📩 حجز مسبق';
        }
        
    } else {
        // 🔄 حجز على نفاد المخزون (Pre-order)
        orderType = "🔄 طلب مسبق (نفد المخزون)";
        messageToCustomer = `🔄 تم تسجيل طلبك المسبق!\n📅 تاريخ الاستلام المفضل: ${deliveryDate}\n📋 سيتم إعلامك عند توفر المنتج.\n\nشكراً لثقتك بنا 💚`;
    }
    
    // جمع بيانات الطلب
    const orderData = {
        productName: productName,
        productPrice: productPrice,
        firstName: document.getElementById('firstName').value,
        lastName: document.getElementById('lastName').value,
        phone: document.getElementById('phone').value,
        state: document.getElementById('state').value,
        city: document.getElementById('city').value,
        address: document.getElementById('address').value,
        length: document.getElementById('length').value,
        chest: document.getElementById('chest').value,
        waist: document.getElementById('waist').value,
        hip: document.getElementById('hip').value,
        shoulderWidth: document.getElementById('shoulderWidth').value,
        armCircumference: document.getElementById('armCircumference').value,
        notes: document.getElementById('notes').value,
        deliveryDate: deliveryDate,     // 📅 التاريخ المختار
        orderType: orderType,           // نوع الطلب
        remainingStock: newStock,       // المخزون المتبقي
        timestamp: new Date().toLocaleString('ar-EG')
    };
    
    // التحقق من الحقول المطلوبة
    if (!orderData.firstName || !orderData.lastName || !orderData.phone || !orderData.state) {
        alert('⚠️ الرجاء تعبئة جميع الحقول المطلوبة');
        return;
    }
    
    const submitBtn = document.querySelector('.submit-order-btn');
    const originalText = submitBtn.textContent;
    submitBtn.textContent = '⏳ جاري الحجز...';
    submitBtn.disabled = true;
    
    try {
        // إرسال إلى Google Sheets
        await fetch(GOOGLE_SHEET_URL, {
            method: 'POST',
            mode: 'no-cors',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(orderData)
        });
        
        // إظهار رسالة مناسبة
        alert(messageToCustomer);
        
        // تفريغ النموذج
        document.getElementById('orderForm').reset();
        const stateSelect = document.getElementById('state');
        if (stateSelect) stateSelect.selectedIndex = 0;
        
        // إعادة تعيين التاريخ إلى أقل قيمة ممكنة
        const tomorrow = new Date();
        tomorrow.setDate(tomorrow.getDate() + 1);
        const year = tomorrow.getFullYear();
        const month = String(tomorrow.getMonth() + 1).padStart(2, '0');
        const day = String(tomorrow.getDate()).padStart(2, '0');
        document.getElementById('deliveryDate').value = `${year}-${month}-${day}`;
        
    } catch (error) {
        console.error('خطأ:', error);
        alert('❌ حدث خطأ. الرجاء المحاولة مرة أخرى.');
    } finally {
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
    }
}

// استعادة المخزون وعرض الحالة المناسبة عند تحميل الصفحة
function restoreStockDisplay() {
    const productId = document.getElementById('productIdHidden')?.value;
    if (productId) {
        const savedStock = localStorage.getItem(`stock_${productId}`);
        const currentStock = savedStock !== null ? parseInt(savedStock) : 0;
        const stockDiv = document.getElementById('stockStatus');
        
        if (currentStock > 0) {
            stockDiv.innerHTML = `<div class="stock-available">📦 القطع المتوفرة: ${currentStock}</div>`;
            document.getElementById('submitBtn').textContent = '📩 تأكيد الحجز';
        } else {
            stockDiv.innerHTML = `<div class="stock-preorder">🔄 نفد المخزون - يمكنك الحجز المسبق</div>`;
            document.getElementById('submitBtn').textContent = '📩 حجز مسبق';
        }
    }
}

document.addEventListener('DOMContentLoaded', () => {
    populateStates();
    restoreStockDisplay();
    const form = document.getElementById('orderForm');
    if (form) form.addEventListener('submit', submitOrder);
});