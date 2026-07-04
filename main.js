// start input
let inp1 = document.getElementById("inp1");
let inp2 = document.getElementById("inp2");
let inp3 = document.getElementById("inp3");
let monthly = document.getElementById('monthly');
// end input

// التركيز التلقائي على الخانة الأولى عند فتح الصفحة
window.onload = function(){
    inp1.focus();
}

// دالة الحساب الذكية والموزعة
function calculateLoan() {
    let loan = Number(inp1.value);     
    let rate = Number(inp2.value);     
    let months = Number(inp3.value);   
    
    // التحقق: إذا كانت أي خانة فارغة أو عدد الأشهر صفر لمنع أخطاء الحساب
    if (inp1.value === "" || inp2.value === "" || inp3.value === "" || months === 0) {
        monthly.innerText = "Monthly Payment: $0.00";
        return;
    }
    
    // المعادلة الاحترافية الموزعة لحساب القسط الشهري بدقة
    let baseMonthly = loan / months; 
    let interestMonthly = baseMonthly * (rate / 100); 
    let monthlyPayment = baseMonthly + interestMonthly; 
    
    // طباعة النتيجة النهائية في عنصر الـ HTML الخاص بك وتقريبها لخانة عشرية
    monthly.innerText = "Monthly Payment: $" + monthlyPayment.toFixed(2);
}

// تفعيل الحساب التلقائي الحي أثناء الكتابة (بدون زر)
inp1.oninput = calculateLoan;
inp2.oninput = calculateLoan;
inp3.oninput = calculateLoan;