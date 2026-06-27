// ================== محاسبه شاخص توده بدنی (BMI) ==================
// فرمول BMI: وزن (کیلوگرم) تقسیم بر مجذور قد (متر)
// این تابع با کلیک دکمه "محاسبه BMI" اجرا می‌شود
function calculateBMI() {
    // دریافت گروه سنی انتخابی (زیر یا بالای 19 سال)
    const age = document.getElementById("ageGroup").value;
    // دریافت قد به سانتی‌متر و تبدیل به عدد با علامت +
    const h = +document.getElementById("height").value;
    // دریافت وزن به کیلوگرم
    const w = +document.getElementById("weight").value;

    // اعتبارسنجی: اگر قد یا وزن وارد نشده باشد، خطا نشان بده
    if (!h || !w) { alert("لطفاً قد و وزن را وارد کنید"); return; }

    // محاسبه BMI: وزن تقسیم بر مجذور قد به متر
    // قد از سانتی‌متر به متر تبدیل می‌شود: h / 100
    // ** یعنی توان دوم
    const bmi = w / ((h / 100) ** 2);

    let status = "";     // وضعیت وزنی (کمبود / نرمال / اضافه / چاقی)
    let weightInfo = ""; // راهنمای وزن‌گیری یا کاهش وزن

    if (age === "above19") {
        // محاسبه حداقل و حداکثر وزن سالم بر اساس BMI نرمال (18.5 تا 24.9)
        const minWeight = 18.5 * (h / 100) ** 2;
        const maxWeight = 24.9 * (h / 100) ** 2;

        if (bmi < 18.5) {
            // BMI کمتر از 18.5: کمبود وزن
            status = "کمبود وزن";
            weightInfo = `📉 باید حداقل ${ (minWeight-w).toFixed(1) } کیلوگرم اضافه کنی تا به وزن نرمال برسی`;
        } else if (bmi < 25) {
            // BMI بین 18.5 تا 24.9: وزن نرمال و سالم
            status = "وزن نرمال";
            weightInfo = `✅ وزن شما در محدوده سالم است (${ minWeight.toFixed(1) } - ${ maxWeight.toFixed(1) } کیلوگرم)`;
        } else if (bmi < 30) {
            // BMI بین 25 تا 29.9: اضافه وزن
            status = "اضافه وزن";
            weightInfo = `⚠️ باید حداقل ${ (w-maxWeight).toFixed(1) } کیلوگرم کم کنی تا به وزن نرمال برسی`;
        } else {
            // BMI 30 و بالاتر: چاقی
            status = "چاقی";
            weightInfo = `⚠️ باید حداقل ${ (w-maxWeight).toFixed(1) } کیلوگرم کم کنی تا به وزن نرمال برسی`;
        }
    } else {
        // برای زیر 19 سال، جداول رشد ویژه نوجوانان باید استفاده شود
        status = "برای زیر 19 سال از نمودارهای مخصوص استفاده کنید";
    }

    // نمایش نتیجه در صفحه: BMI، وضعیت و راهنمای وزن
    // toFixed(2) یعنی دو رقم اعشار
    document.getElementById("bmiResult").innerHTML =
        `BMI شما: ${bmi.toFixed(2)} <br>وضعیت: ${status} <br>${weightInfo}`;
}

// ================== ساعت و تاریخ زنده در صفحه BMI ==================
// این تابع هر ثانیه اجرا می‌شود و تاریخ شمسی، میلادی و ساعت را به‌روز می‌کند
function updateClock() {
    const now = new Date(); // دریافت زمان فعلی سیستم

    // تاریخ شمسی با استفاده از Intl (قابلیت داخلی مرورگر)
    // fa-IR یعنی فارسی ایران که به‌طور خودکار تاریخ شمسی برمی‌گرداند
    const shamsi = now.toLocaleDateString('fa-IR', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });

    // تاریخ میلادی به انگلیسی با نام کامل ماه
    const miladi = now.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });

    // ساعت به فارسی
    const time = now.toLocaleTimeString('fa-IR');

    // نمایش هر مقدار در عنصر مربوطه در HTML
    document.getElementById("shamsiDate").innerText = shamsi;
    document.getElementById("miladiDate").innerText = miladi;
    document.getElementById("clock").innerText = time;
}

// اجرای تابع هر ۱۰۰۰ میلی‌ثانیه (= یک ثانیه) برای به‌روزرسانی زنده
setInterval(updateClock, 1000);
// اجرای اولیه هنگام لود صفحه تا از همان ابتدا تاریخ و ساعت نشان داده شود
updateClock();
