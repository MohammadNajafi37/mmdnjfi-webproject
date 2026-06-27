// ================== لیست رویدادهای تاریخی ==================
// هر رویداد شامل تاریخ میلادی، عنوان و توضیح اختیاری است
const historicalEvents = [
    { date: "1925-12-15", title: "آغاز سلطنت رضا شاه", desc: "پایان دوره قاجار", region: "Iran" },
    { date: "1941-09-16", title: "کناره‌گیری رضا شاه", desc: "آغاز سلطنت محمدرضا شاه", region: "Iran" },
    { date: "1951-03-20", title: "ملی شدن صنعت نفت", desc: "به رهبری دکتر مصدق", region: "Iran" },
    { date: "1953-08-19", title: "کودتای ۲۸ مرداد", desc: "سقوط دولت مصدق", region: "Iran" },
    { date: "1963-06-05", title: "قیام ۱۵ خرداد", desc: "اعتراضات مردمی", region: "Iran" },
    { date: "1978-09-08", title: "جمعه سیاه", desc: "میدان ژاله تهران", region: "Iran" },
    { date: "1979-02-11", title: "پیروزی انقلاب اسلامی", desc: "سقوط رژیم پهلوی", region: "Iran" },
    { date: "1980-09-22", title: "آغاز جنگ ایران و عراق", desc: "جنگ تحمیلی", region: "Iran" },
    { date: "1989-06-04", title: "رحلت امام خمینی", desc: "بنیان‌گذار جمهوری اسلامی", region: "Iran" },
    { date: "1997-08-02", title: "انتخاب محمد خاتمی", desc: "ریاست جمهوری", region: "Iran" },

    { date: "1501-04-01", title: "تأسیس دولت صفوی و رسمی شدن تشیع در ایران" },
    { date: "1736-03-08", title: "تاجگذاری نادرشاه افشار" },
    { date: "1796-03-21", title: "تأسیس سلسله قاجار" },
    { date: "1906-08-05", title: "صدور فرمان مشروطیت در ایران" },
    { date: "1907-10-07", title: "تصویب قانون اساسی مشروطه" },
    { date: "1921-02-21", title: "کودتای سید ضیاء و رضاخان" },
    { date: "1925-12-12", title: "انقراض قاجار و آغاز پهلوی" },
    { date: "1935-03-21", title: "تغییر نام رسمی کشور از پرشیا به ایران" },
    { date: "1951-03-20", title: "ملی شدن صنعت نفت ایران" },
    { date: "1953-08-19", title: "کودتای ۲۸ مرداد" },
    { date: "1979-02-11", title: "پیروزی انقلاب اسلامی ایران" },
    { date: "1979-03-30", title: "همه‌پرسی جمهوری اسلامی" },
    { date: "1980-09-22", title: "آغاز جنگ ایران و عراق" },
    { date: "1988-07-20", title: "پذیرش قطعنامه ۵۹۸" },
    { date: "1989-06-04", title: "رحلت امام خمینی" },
    { date: "1997-05-23", title: "انتخاب محمد خاتمی به ریاست جمهوری" },
    { date: "2005-06-24", title: "انتخاب محمود احمدی‌نژاد" },
    { date: "2013-06-14", title: "انتخاب حسن روحانی" },
    { date: "2022-09-16", title: "آغاز اعتراضات سراسری در ایران" },

    { date: "1095-11-27", title: "آغاز جنگ‌های صلیبی" },
    { date: "1453-05-29", title: "فتح قسطنطنیه" },
    { date: "1492-10-12", title: "کشف آمریکا توسط کریستف کلمب" },
    { date: "1776-07-04", title: "استقلال ایالات متحده آمریکا" },
    { date: "1789-07-14", title: "انقلاب فرانسه" },
    { date: "1914-07-28", title: "آغاز جنگ جهانی اول" },
    { date: "1939-09-01", title: "آغاز جنگ جهانی دوم" },
    { date: "1945-05-08", title: "پایان جنگ جهانی دوم در اروپا" },
    { date: "1961-04-12", title: "اولین پرواز انسان به فضا" },
    { date: "1969-07-20", title: "فرود انسان بر ماه" },
    { date: "1989-11-09", title: "سقوط دیوار برلین" },
    { date: "2020-03-11", title: "اعلام پاندمی کرونا" },
    { date: "2020-08-04", title: "انفجار بندر بیروت" },
    { date: "2021-08-15", title: "سقوط کابل و بازگشت طالبان به قدرت" },
    { date: "2022-02-24", title: "آغاز جنگ روسیه و اوکراین" },
    { date: "2022-09-16", title: "آغاز اعتراضات سراسری در ایران" },
    { date: "2023-10-07", title: "آغاز جنگ اسرائیل و حماس" },
    { date: "2024-05-19", title: "سانحه بالگرد ابراهیم رئیسی" },
    { date: "2024-07-26", title: "آغاز المپیک پاریس" },
    { date: "2025-06-13", title: "آغاز جنگ ۱۲ روزه ایران و اسرائیل" },
    { date: "2025-06-24", title: "پایان جنگ ۱۲ روزه ایران و اسرائیل" },
];


// ================== نام ماه‌ها ==================
// آرایه‌ای از نام ماه‌ها برای سه تقویم: میلادی (g)، شمسی (j) و قمری (h)
const monthNames = {
    g: ["ژانویه", "فوریه", "مارس", "آوریل", "مه", "ژوئن", "ژوئیه", "اوت", "سپتامبر", "اکتبر", "نوامبر", "دسامبر"],
    j: ["فروردین", "اردیبهشت", "خرداد", "تیر", "مرداد", "شهریور", "مهر", "آبان", "آذر", "دی", "بهمن", "اسفند"],
    h: ["محرم", "صفر", "ربیع‌الاول", "ربیع‌الثانی", "جمادی‌الاول", "جمادی‌الثانی", "رجب", "شعبان", "رمضان", "شوال", "ذیقعده", "ذیحجه"]
};


// ================== مدیریت تب‌ها ==================
// این تابع تب انتخاب شده را نمایش داده و بقیه را مخفی می‌کند
// tab: نام تب (convert / diff / events)
// btn: دکمه‌ای که کلیک شده تا کلاس active بگیرد
function showTab(tab, btn) {
    // مخفی کردن تمام محتواهای تب
    document.querySelectorAll('.tab-content').forEach(c => c.style.display = 'none');
    // حذف کلاس active از همه دکمه‌های تب
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    // نمایش تب انتخاب شده
    document.getElementById(tab + '-tab').style.display = 'block';
    // فعال کردن دکمه کلیک شده
    btn.classList.add('active');
}

// ================== توابع تبدیل تاریخ ==================

// تابع کمکی: تقسیم صحیح (بدون اعشار) — معادل Math.floor(a/b)
function div(a, b) { return ~~(a / b); }

// تبدیل تاریخ شمسی (جلالی) به میلادی (گرگوری)
// ورودی: jy=سال، jm=ماه، jd=روز شمسی
// خروجی: { gy, gm, gd } — سال، ماه، روز میلادی
function toGregorian(jy, jm, jd) {
    jy += 1595;
    // محاسبه تعداد روزهای کل بر اساس فرمول تبدیل جلالی به گرگوری
    let days = -355668 + (365 * jy) + div(jy, 33) * 8 + div((jy % 33) + 3, 4) + jd + ((jm < 7) ? (jm - 1) * 31 : ((jm - 7) * 30) + 186);
    // محاسبه سال میلادی از روی تعداد روزها
    let gy = 400 * div(days, 146097);
    days %= 146097;
    if (days > 36524) {
        gy += 100 * div(--days, 36524);
        days %= 36524;
        if (days >= 365) days++;
    }
    gy += 4 * div(days, 1461);
    days %= 1461;
    if (days > 365) {
        gy += div(days - 1, 365);
        days = (days - 1) % 365;
    }
    let gd = days + 1;
    // آرایه تعداد روزهای هر ماه میلادی (فوریه با بررسی کبیسه)
    let sal_a = [0, 31, ((gy % 4 === 0 && gy % 100 !== 0) || (gy % 400 === 0)) ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
    let gm;
    // پیدا کردن ماه با کم کردن روزهای هر ماه
    for (gm = 1; gm <= 12 && gd > sal_a[gm]; gm++) { gd -= sal_a[gm]; }
    return { gy, gm, gd };
}

// تبدیل تاریخ میلادی (گرگوری) به شمسی (جلالی)
// ورودی: gy=سال، gm=ماه، gd=روز میلادی
// خروجی: { jy, jm, jd } — سال، ماه، روز شمسی
function toJalali(gy, gm, gd) {
    // تعداد روزهای تجمعی هر ماه میلادی از ابتدای سال
    let g_d_m = [0, 31, 59, 90, 120, 151, 181, 212, 243, 273, 304, 334];
    let jy = (gy <= 1600) ? 0 : 979;
    gy -= (gy <= 1600) ? 621 : 1600;
    // اگر ماه بیشتر از ۲ باشد، سال تنظیم می‌شود (برای محاسبه سال کبیسه)
    let gy2 = (gm > 2) ? (gy + 1) : gy;
    // محاسبه تعداد کل روزها
    let days = (365 * gy) + div(gy2 + 3, 4) - div(gy2 - 99, 100) + div(gy2 + 399, 400) - 80 + gd + g_d_m[gm - 1];
    // محاسبه سال شمسی
    jy += 33 * div(days, 12053);
    days %= 12053;
    jy += 4 * div(days, 1461);
    days %= 1461;
    if (days > 365) {
        jy += div(days - 1, 365);
        days = (days - 1) % 365;
    }
    // محاسبه ماه و روز شمسی
    // ماه‌های ۱ تا ۶ هر کدام ۳۱ روز دارند، ماه‌های ۷ تا ۱۲ هر کدام ۳۰ روز
    let jm = (days < 186) ? 1 + div(days, 31) : 7 + div(days - 186, 30);
    let jd = 1 + ((days < 186) ? (days % 31) : ((days - 186) % 30));
    return { jy, jm, jd };
}

// تبدیل تاریخ قمری (هجری) به میلادی (گرگوری)
// ورودی: hy=سال، hm=ماه، hd=روز قمری
// خروجی: { gy, gm, gd } — سال، ماه، روز میلادی
function hijriToGregorian(hy, hm, hd) {
    // محاسبه شماره روز جولیانی از تاریخ قمری
    const jd = Math.floor((11 * hy + 3) / 30) + 354 * (hy - 1) + 30 * (hm - 1) - Math.floor((hm - 1) / 2) + hd + 1948440 - 385;
    // تبدیل از روز جولیانی به میلادی
    let l = jd + 68569;
    let n = Math.floor((4 * l) / 146097);
    l = l - Math.floor((146097 * n + 3) / 4);
    let i = Math.floor((4000 * (l + 1)) / 1461001);
    l = l - Math.floor((1461 * i) / 4) + 31;
    let j = Math.floor((80 * l) / 2447);
    let gd = l - Math.floor((2447 * j) / 80);
    l = Math.floor(j / 11);
    let gm = j + 2 - 12 * l;
    let gy = 100 * (n - 49) + i + l;
    return { gy, gm, gd };
}

// تبدیل تاریخ میلادی (گرگوری) به قمری (هجری)
// ورودی: gy=سال، gm=ماه، gd=روز میلادی
// خروجی: { hy, hm, hd } — سال، ماه، روز قمری
function gregorianToHijri(gy, gm, gd) {
    // محاسبه شماره روز جولیانی از تاریخ میلادی
    const jd = Math.floor((1461 * (gy + 4800 + Math.floor((gm - 14) / 12))) / 4) + Math.floor((367 * (gm - 2 - 12 * Math.floor((gm - 14) / 12))) / 12) - Math.floor((3 * Math.floor((gy + 4900 + Math.floor((gm - 14) / 12)) / 100)) / 4) + gd - 32075;
    // تبدیل از روز جولیانی به قمری
    const l = jd - 1948440 + 10632;
    const n = Math.floor((l - 1) / 10631);
    const l2 = l - 10631 * n + 354;
    const j = (Math.floor((10985 - l2) / 5316)) * (Math.floor((50 * l2) / 17719)) + Math.floor(l2 / 5670) * Math.floor((43 * l2) / 15238);
    const l3 = l2 - (Math.floor((30 - j) / 15)) * Math.floor((17719 * j) / 50) - Math.floor(j / 16) * Math.floor((15238 * j) / 43) + 29;
    const hm = Math.floor((24 * l3) / 709);
    const hd = l3 - Math.floor((709 * hm) / 24);
    const hy = 30 * n + j - 30;
    return { hy, hm, hd };
}

// ================== تبدیل تک تاریخ ==================
// این تابع وقتی کاربر دکمه "تبدیل" را می‌زند اجرا می‌شود
// تاریخ وارد شده را می‌خواند و به دو تقویم دیگر تبدیل می‌کند
function convertSingle() {
    // دریافت نوع تقویم انتخابی و مقادیر سال، ماه، روز
    const type = document.getElementById("typeC").value;
    const y = +document.getElementById("yC").value;
    const m = +document.getElementById("mC").value;
    const d = +document.getElementById("dC").value;
    // اعتبارسنجی: همه فیلدها باید پر باشند
    if (!y || !m || !d) { alert("همه فیلدها را پر کن!"); return; }
    let g, j, h;
    if (type === "j") {
        // ورودی شمسی: تبدیل به میلادی و قمری
        g = toGregorian(y, m, d);
        j = { jy: y, jm: m, jd: d };
        h = gregorianToHijri(g.gy, g.gm, g.gd);
    } else if (type === "g") {
        // ورودی میلادی: تبدیل به شمسی و قمری
        g = { gy: y, gm: m, gd: d };
        j = toJalali(y, m, d);
        h = gregorianToHijri(y, m, d);
    } else if (type === "h") {
        // ورودی قمری: تبدیل به میلادی و شمسی
        g = hijriToGregorian(y, m, d);
        j = toJalali(g.gy, g.gm, g.gd);
        h = { hy: y, hm: m, hd: d };
    }
    // نمایش نتیجه با نام ماه در پرانتز
    document.getElementById("outC").innerHTML =
        `<b>میلادی:</b> ${g.gy}/${g.gm} (${monthNames.g[g.gm-1]})/${g.gd}<br>` +
        `<b>شمسی:</b> ${j.jy}/${j.jm} (${monthNames.j[j.jm-1]})/${j.jd}<br>` +
        `<b>قمری:</b> ${h.hy}/${h.hm} (${monthNames.h[h.hm-1]})/${h.hd}`;
}

// ================== محاسبه اختلاف زمان ==================

// تابع کمکی: تاریخ با هر نوع تقویم را دریافت کرده و هر سه فرمت را برمی‌گرداند
// این تابع در calculateDiff استفاده می‌شود تا هر دو تاریخ به میلادی تبدیل شوند
function convertDate(type, y, m, d) {
    let g, j, h;
    if (type === "j") {
        g = toGregorian(y, m, d);
        j = { jy: y, jm: m, jd: d };
        h = gregorianToHijri(g.gy, g.gm, g.gd);
    } else if (type === "g") {
        g = { gy: y, gm: m, gd: d };
        j = toJalali(y, m, d);
        h = gregorianToHijri(y, m, d);
    } else if (type === "h") {
        g = hijriToGregorian(y, m, d);
        j = toJalali(g.gy, g.gm, g.gd);
        h = { hy: y, hm: m, hd: d };
    }
    return { g, j, h };
}

// تابع کمکی: تبدیل تعداد روز به سال، ماه و روز قابل خواندن
// مثال: 400 روز → 1 سال و 1 ماه و 5 روز
function convertDays(totalDays) {
    const years = Math.floor(totalDays / 365);
    const remainingDays = totalDays % 365;

    const months = Math.floor(remainingDays / 30);
    const days = remainingDays % 30;

    return { years, months, days };
}

// محاسبه اختلاف زمانی بین دو تاریخ
// هر دو تاریخ می‌توانند از تقویم‌های متفاوت باشند
function calculateDiff() {
    // دریافت تاریخ اول
    const y1 = +document.getElementById("y1").value,
        m1 = +document.getElementById("m1").value,
        d1 = +document.getElementById("d1").value,
        type1 = document.getElementById("type1").value;

    // دریافت تاریخ دوم
    const y2 = +document.getElementById("y2").value,
        m2 = +document.getElementById("m2").value,
        d2 = +document.getElementById("d2").value,
        type2 = document.getElementById("type2").value;

    // اعتبارسنجی: همه فیلدها پر باشند
    if (!y1 || !m1 || !d1 || !y2 || !m2 || !d2) {
        alert("همه فیلدها را پر کن!");
        return;
    }

    // تبدیل هر دو تاریخ به میلادی برای مقایسه
    const date1 = convertDate(type1, y1, m1, d1);
    const date2 = convertDate(type2, y2, m2, d2);

    // تبدیل به timestamp (میلی‌ثانیه از مبدأ) برای محاسبه اختلاف
    const t1 = new Date(date1.g.gy, date1.g.gm - 1, date1.g.gd).getTime();
    const t2 = new Date(date2.g.gy, date2.g.gm - 1, date2.g.gd).getTime();

    // اختلاف مطلق به میلی‌ثانیه
    let diffMs = Math.abs(t2 - t1);

    // تبدیل میلی‌ثانیه به روز، ساعت، دقیقه، ثانیه
    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
    diffMs %= (1000 * 60 * 60 * 24);
    const diffH = Math.floor(diffMs / (1000 * 60 * 60));
    diffMs %= (1000 * 60 * 60);
    const diffM = Math.floor(diffMs / (1000 * 60));
    diffMs %= (1000 * 60);
    const diffS = Math.floor(diffMs / 1000);

    // تبدیل روزها به فرمت سال/ماه/روز برای خوانایی بهتر
    const converted = convertDays(diffDays);

    let out =
        `<b>اختلاف دقیق:</b><br>
${converted.years} سال ${converted.months} ماه ${converted.days} روز<br>
${diffH} ساعت، ${diffM} دقیقه، ${diffS} ثانیه
`;

    document.getElementById("outDiff").innerHTML = out;
}

// تابع کمکی: تجزیه رشته تاریخ شمسی با فرمت DD/MM/YYYY
// خروجی: آبجکت { jy, jm, jd } یا null در صورت اشتباه
function parseShamsiDate(str) {
    // فرمت: DD/MM/YYYY
    const parts = str.split("/");
    if (parts.length !== 3) return null;

    const d = parseInt(parts[0], 10);
    const m = parseInt(parts[1], 10);
    const y = parseInt(parts[2], 10);

    if (isNaN(d) || isNaN(m) || isNaN(y)) return null;

    return { jy: y, jm: m, jd: d };
}

// ================== نمایش رویدادهای تاریخی ==================
// این تابع رویدادهایی که در بازه تاریخی وارد شده قرار دارند را فیلتر و نمایش می‌دهد
function showEvents() {
    console.log("showEvents اجرا شد");

    const out = document.getElementById("outEvents");

    // گرفتن مقادیر باکس‌های تاریخ شروع
    const startDay = +document.getElementById("startDay").value;
    const startMonth = +document.getElementById("startMonth").value;
    const startYear = +document.getElementById("startYear").value;

    // گرفتن مقادیر باکس‌های تاریخ پایان
    const endDay = +document.getElementById("endDay").value;
    const endMonth = +document.getElementById("endMonth").value;
    const endYear = +document.getElementById("endYear").value;

    // نوع تقویم ورودی: میلادی یا شمسی
    const type = document.getElementById("inputType").value;

    // بررسی کامل بودن فیلدها
    if (!startDay || !startMonth || !startYear || !endDay || !endMonth || !endYear) {
        out.innerHTML = "لطفاً همه فیلدها را پر کنید";
        return;
    }

    let startG, endG;

    // اگر ورودی شمسی بود، ابتدا به میلادی تبدیل می‌شود
    if (type === "jalali") {
        startG = toGregorian(startYear, startMonth, startDay);
        endG = toGregorian(endYear, endMonth, endDay);
    } else { // gregorian — ورودی میلادی مستقیم استفاده می‌شود
        const s = new Date(startYear, startMonth - 1, startDay);
        const e = new Date(endYear, endMonth - 1, endDay);
        startG = { gy: s.getFullYear(), gm: s.getMonth() + 1, gd: s.getDate() };
        endG = { gy: e.getFullYear(), gm: e.getMonth() + 1, gd: e.getDate() };
    }

    // تبدیل به timestamp برای مقایسه
    const t1 = new Date(startG.gy, startG.gm - 1, startG.gd).getTime();
    const t2 = new Date(endG.gy, endG.gm - 1, endG.gd).getTime();

    let html = "";

    // فیلتر کردن رویدادها: فقط آن‌هایی که در بازه زمانی قرار دارند
    historicalEvents.forEach(ev => {
        const evDate = new Date(ev.date);
        const evTime = evDate.getTime();

        // Math.min و Math.max برای پشتیبانی از بازه معکوس (تاریخ اول بزرگ‌تر از دوم)
        if (evTime >= Math.min(t1, t2) && evTime <= Math.max(t1, t2)) {
            // تبدیل تاریخ میلادی رویداد به شمسی برای نمایش
            const evJ = toJalali(evDate.getFullYear(), evDate.getMonth() + 1, evDate.getDate());

            html += `
                  <div class="event">
                      <b>${ev.title}</b><br>
                      میلادی: ${ev.date}<br>
                      شمسی: ${evJ.jy}/${evJ.jm}/${evJ.jd}
                  </div>
              `;
        }
    });

    // اگر هیچ رویدادی پیدا نشد، پیام مناسب نمایش داده می‌شود
    out.innerHTML = html || "در این بازه رویدادی ثبت نشده است";
}


// ================== نمایش تاریخ و ساعت زنده ==================
// این تابع هر ثانیه اجرا می‌شود و تاریخ + ساعت را به‌روز می‌کند
function updateDateTime() {
    const now = new Date();

    // دریافت اجزای تاریخ و ساعت میلادی
    const gy = now.getFullYear();
    const gm = now.getMonth() + 1;
    const gd = now.getDate();
    const gHour = now.getHours();
    const gMin = now.getMinutes();
    const gSec = now.getSeconds();

    // تبدیل تاریخ امروز به شمسی
    const j = toJalali(gy, gm, gd);
    const jy = j.jy,
        jm = j.jm,
        jd = j.jd;

    // نمایش تاریخ شمسی و میلادی و ساعت در عنصر currentDateTime
    // padStart(2,'0') برای نمایش دو رقمی ساعت/دقیقه/ثانیه (مثلاً 09 به‌جای 9)
    document.getElementById("currentDateTime").innerHTML =
        `📅 شمسی: ${jy}/${jm}/${jd} — میلادی: ${gy}/${gm}/${gd} | ⏰ ${gHour.toString().padStart(2,'0')}:${gMin.toString().padStart(2,'0')}:${gSec.toString().padStart(2,'0')}`;
}

// آپدیت هر ثانیه
setInterval(updateDateTime, 1000);
// اجرا هنگام لود صفحه تا از اول تاریخ و ساعت نمایش داده شود
updateDateTime();
