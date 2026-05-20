// ============================================
// قائمة الولايات الجزائرية (69 ولاية)
// ============================================
const algerianStates = [
    "أدرار", "الشلف", "الأغواط", "أم البواقي", "باتنة", "بجاية", "بسكرة", "بشار", "البليدة", "البويرة",
    "تمنراست", "تبسة", "تلمسان", "تيارت", "تيزي وزو", "الجزائر", "الجلفة", "جيجل", "سطيف", "سعيدة",
    "سكيكدة", "سيدي بلعباس", "عنابة", "قالمة", "قسنطينة", "المدية", "مستغانم", "المسيلة", "معسكر", "ورقلة",
    "وهران", "البيض", "إليزي", "برج بوعريريج", "بومرداس", "الطارف", "تندوف", "تيسمسيلت", "الوادي", "خنشلة",
    "سوق أهراس", "تيبازة", "ميلة", "عين الدفلى", "النعامة", "عين تموشنت", "غرداية", "غليزان",
    "تيميمون", "برج باجي مختار", "أولاد جلال", "بني عباس", "عين صالح", "عين قزام", "تقرت", "جانت", "المغير", "المنيعة",
    "آفلو", "بريكة", "قصر الشلالة", "مسعد", "عين وسارة", "بوسعادة", "الأبيض سيدي الشيخ", "القنطرة", "بئر العاتر", "قصر البخاري", "العريشة"
];

// ============================================
// استلام بيانات المنتج
// ============================================
const product = JSON.parse(localStorage.getItem('selectedProduct'));

if (product) {
    document.getElementById('productName').textContent = product.name;
    document.getElementById('productPrice').textContent = product.price + ' دج';
    
    // تعيين الفيديو
    const video = document.getElementById('productVideo');
    const videoSource = video.querySelector('source');
    videoSource.src = product.videoUrl;
    video.load();
    
    // تعيين الصورة الرئيسية للمعرض
    document.getElementById('mainImage').src = product.mainImage;
    
    // تعبئة قائمة الولايات (69 ولاية)
    const stateSelect = document.getElementById('state');
    algerianStates.forEach(state => {
        const option = document.createElement('option');
        option.value = state;
        option.textContent = state;
        stateSelect.appendChild(option);
    });
    
    // عرض الصور المصغرة
    const thumbnailContainer = document.getElementById('thumbnailContainer');
    thumbnailContainer.innerHTML = '';
    
    product.images.forEach((img, index) => {
        const thumb = document.createElement('img');
        thumb.src = img;
        thumb.className = 'thumbnail';
        if (index === 0) thumb.classList.add('active');
        thumb.onclick = () => {
            document.getElementById('mainImage').src = img;
            document.querySelectorAll('.thumbnail').forEach(t => t.classList.remove('active'));
            thumb.classList.add('active');
        };
        thumbnailContainer.appendChild(thumb);
    });
}

// ============================================
// التبديل بين الفيديو ومعرض الصور
// ============================================
function showVideo() {
    document.querySelector('.video-container').style.display = 'block';
    document.getElementById('imageGallery').style.display = 'none';
    document.querySelectorAll('.media-tab').forEach(tab => tab.classList.remove('active'));
    event.target.classList.add('active');
}

function showImageGallery() {
    document.querySelector('.video-container').style.display = 'none';
    document.getElementById('imageGallery').style.display = 'block';
    document.querySelectorAll('.media-tab').forEach(tab => tab.classList.remove('active'));
    event.target.classList.add('active');
}

// ============================================
// نموذج الطلب وإرسال إلى واتساب
// ============================================
document.getElementById('orderForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const orderData = {
        product: product,
        customer: {
            firstName: document.getElementById('firstName').value,
            lastName: document.getElementById('lastName').value,
            phone: document.getElementById('phone').value,
            state: document.getElementById('state').value,
            city: document.getElementById('city').value,
            address: document.getElementById('address').value
        },
        measurements: {
            length: document.getElementById('length').value,
            chest: document.getElementById('chest').value,
            waist: document.getElementById('waist').value,
            hip: document.getElementById('hip').value,
            shoulderWidth: document.getElementById('shoulderWidth').value,
            armCircumference: document.getElementById('armCircumference').value
        },
        notes: document.getElementById('notes').value
    };
    
    let message = `🛍️ *طلب جديد من Alaa Collection* 🛍️\n\n`;
    message += `*👕 المنتج:* ${orderData.product.name}\n`;
    message += `*💰 السعر:* ${orderData.product.price} دج\n\n`;
    message += `*👤 معلومات الزبون:*\n`;
    message += `الاسم الكامل: ${orderData.customer.firstName} ${orderData.customer.lastName}\n`;
    message += `رقم الهاتف: ${orderData.customer.phone}\n`;
    message += `الولاية: ${orderData.customer.state}\n`;
    message += `البلدية: ${orderData.customer.city}\n`;
    message += `العنوان: ${orderData.customer.address}\n\n`;
    message += `*📏 المقاسات (سم):*\n`;
    message += `السم: ${orderData.measurements.length} سم\n`;
    message += `الصدر: ${orderData.measurements.chest} سم\n`;
    message += `الخصر: ${orderData.measurements.waist} سم\n`;
    message += `الورك: ${orderData.measurements.hip} سم\n`;
    message += `عرض الكتفين: ${orderData.measurements.shoulderWidth} سم\n`;
    message += `محيط الذراع: ${orderData.measurements.armCircumference} سم\n\n`;
    
    if (orderData.notes) {
        message += `*📝 ملاحظات:*\n${orderData.notes}\n\n`;
    }
    
    message += `_تم إرسال الطلب من موقع Alaa Collection_`;
    
    window.open(`https://wa.me/213123456789?text=${encodeURIComponent(message)}`, '_blank');
    alert('✓ تم إرسال طلبك بنجاح! سيتم التواصل معك قريباً.');
    
    setTimeout(() => {
        window.location.href = 'index.html';
    }, 2000);
});

// ضبط ظهور الفيديو افتراضياً
document.addEventListener('DOMContentLoaded', () => {
    document.querySelector('.video-container').style.display = 'block';
    document.getElementById('imageGallery').style.display = 'none';
});