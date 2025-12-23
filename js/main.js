// js/main.js

document.addEventListener('DOMContentLoaded', () => {

    // 1. وظيفة فتح الخرائط (Directions)
    // نجمع جميع أزرار الاتجاهات باستخدام الفئة directions-btn
    const directionButtons = document.querySelectorAll('.directions-btn');
    
    // نمر على كل زر ونضيف مستمع الحدث (Event Listener)
    directionButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            // نحصل على الإحداثيات من سمة data-coords
            const coords = e.currentTarget.getAttribute('data-coords');
            
            if (coords) {
                // نفتح رابط Google Maps. 'q=' يحدد نقطة الوجهة
                const mapUrl = `https://www.google.com/maps/dir/?api=1&destination=${coords}`;
                
                // فتح الرابط في نافذة جديدة
                window.open(mapUrl, '_blank');
            }
        });
    });


    // 2. وظيفة البحث والتصفية
    const searchInput = document.getElementById('searchInput');
    const searchButton = document.getElementById('searchButton');
    // نجمع جميع كروت الصيدليات باستخدام الفئة pharmacy-card-item
    const pharmacyCards = document.querySelectorAll('.pharmacy-card-item'); 

    function handleSearch() {
        const searchTerm = searchInput.value.trim().toLowerCase();
        
        pharmacyCards.forEach(card => {
            // نحصل على اسم الصيدلية من data-name
            const pharmacyName = card.getAttribute('data-name').toLowerCase();
            
            // نتحقق مما إذا كان اسم الصيدلية يحتوي على مصطلح البحث
            const isMatch = pharmacyName.includes(searchTerm);

            // إظهار أو إخفاء الكارت
            if (isMatch) {
                // إزالة خاصية الإخفاء لإظهاره بشكل صحيح ضمن نظام grid
                card.style.removeProperty('display'); 
            } else {
                card.style.display = 'none'; // إخفاء الكارت
            }
        });
    }

    // ربط الدالة بحدث الضغط على زر "ابحث"
    searchButton.addEventListener('click', handleSearch);

    // ربط الدالة بحدث الضغط على Enter في حقل البحث
    searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            handleSearch();
        }
    });

});