let meds = []; // مصفوفة لتخزين الأدوية

function addMed(){

  let trade = document.getElementById("med_trade").value;
  let sci   = document.getElementById("med_sci").value;
  let qty   = document.getElementById("med_qty").value;
  let cat   = document.getElementById("med_cat").value;
  let price = document.getElementById("med_price").value;

  if(trade === ""){
    alert("الرجاء إدخال بيانات الدواء");
    return;
  }

  // إضافة الدواء للمصفوفة
  meds.push({
    trade,
    sci,
    qty,
    cat,
    price
  });

  let table = document
    .getElementById("medTable")
    .querySelector("tbody");

  table.innerHTML += `
    <tr>
      <td>${trade}</td>
      <td>${sci}</td>
      <td>${qty}</td>
      <td>${cat}</td>
      <td>${price}</td>
    </tr>
  `;

  // تفريغ الحقول
  document.getElementById("med_trade").value="";
  document.getElementById("med_sci").value="";
  document.getElementById("med_qty").value="";
  document.getElementById("med_cat").value="";
  document.getElementById("med_price").value="";
}

function saveData() {

  // بيانات الصيدلية
  let pharmacyData = {
    name: document.getElementById("ph_name").value,
    owner: document.getElementById("ph_owner").value,
    phone: document.getElementById("ph_phone").value,
    time: document.getElementById("ph_time").value,
    location: document.getElementById("ph_location").value,
    medicines: meds
  };

  if(pharmacyData.name === ""){
    alert("الرجاء إدخال بيانات الصيدلية أولًا");
    return;
  }

  // حفظ البيانات
  localStorage.setItem("pharmacyData", JSON.stringify(pharmacyData));

  alert("تم حفظ البيانات بنجاح ✅");
}
