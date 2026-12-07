const btn = document.getElementById("welcomeBtn");

btn.addEventListener("click", function () {
    alert("أهلاً بيك في صفحتي!");
});
function sayHello() {
    alert("أهلاً وسهلاً بك في صفحة النتائج!");
}

// دالة التحقق من الدرجة
function checkGrade() {
    // جلب القيمة من مربع الإدخال وتحويلها إلى رقم
    let degree = Number(document.getElementById("score").value);

    // التحقق من الشرط وعرض النتيجة في الصفحة
    if (degree >= 50) {
        document.getElementById("result").innerText = "النتيجة: ناجح، مبروك!";
    } else {
        document.getElementById("result").innerText = "النتيجة: للأسف، راسب.";
    }
}
