// بيانات صيدلية كمثال
const pharmacyData = {
    name: "صيدلية الكنز",
    address: "حي الرمال، غزة",
    hours: "8:00 ص - 10:00 م",
    phone: "+97082821234",
    whatsapp: "+970590000000",
    drugs: [
        { name: "Panadol", status: "متوفر" },
        { name: "Vitamin C", status: "متوفر" },
        { name: "Augmentin", status: "غير متوفر" },
        { name: "Cataflam", status: "متوفر" },
        { name: "Insulin", status: "غير متوفر" }
    ]
};

// تعيين المعلومات في الصفحة
document.getElementById("pharmacyName").textContent = pharmacyData.name;
document.getElementById("pharmacyAddress").textContent = pharmacyData.address;
document.getElementById("pharmacyHours").textContent = pharmacyData.hours;
document.getElementById("pharmacyPhone").textContent = pharmacyData.phone;
document.getElementById("pharmacyWhatsApp").textContent = pharmacyData.whatsapp;

// تحديث رابط الاتصال والواتساب
document.querySelector('a[href^="tel"]').href = `tel:${pharmacyData.phone}`;
document.querySelector('a[href^="https://wa.me"]').href = `https://wa.me/${pharmacyData.whatsapp.replace(/\D/g,'')}`;

// إضافة الأدوية لقائمة drugList
const drugList = document.getElementById("drugList");
drugList.innerHTML = ""; // تنظيف القائمة قبل الإضافة

pharmacyData.drugs.forEach(drug => {
    const item = document.createElement("div");
    item.className = "drug-item";
    item.innerHTML = `
        <span>${drug.name}</span>
        <span class="drug-status ${drug.status === "متوفر" ? "available" : "missing"}">
            ${drug.status}
        </span>
    `;
    drugList.appendChild(item);
});

// تحديث عدد الأدوية
document.getElementById("drugCount").textContent = `${pharmacyData.drugs.length} دواء`;
