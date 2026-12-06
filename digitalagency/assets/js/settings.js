document.addEventListener("DOMContentLoaded", function () {
    const floatingSettings = document.getElementById("floatingSettings");
    const settingsTrigger = document.getElementById("settingsTrigger");
    const toggleThemeBtn = document.getElementById("toggleThemeBtn");
    const scrollTopBtn = document.getElementById("scrollTopBtn");
    const toggleDirBtn = document.getElementById("toggleDirBtn");
    const dirLabel = document.getElementById("dirLabel");
    const iconMoon = toggleThemeBtn.querySelector(".icon-moon");
    const iconSun = toggleThemeBtn.querySelector(".icon-sun");

    // فتح / إغلاق الشريط بالضغط (مفيد للموبايل واللمس)
    settingsTrigger.addEventListener("click", function (e) {
        e.stopPropagation();
        floatingSettings.classList.toggle("is-open");
    });

    document.addEventListener("click", function (e) {
        if (!floatingSettings.contains(e.target)) {
            floatingSettings.classList.remove("is-open");
        }
    });

    // 1. استعادة وحفظ الثيم (Dark / Light)
    function applyTheme(isDark) {
        document.body.classList.toggle("dark-theme", isDark);
        iconMoon.classList.toggle("d-none", isDark);
        iconSun.classList.toggle("d-none", !isDark);
        localStorage.setItem("siteTheme", isDark ? "dark" : "light");
    }

    const savedTheme = localStorage.getItem("siteTheme");
    if (savedTheme === "dark") {
        applyTheme(true);
    }

    toggleThemeBtn.addEventListener("click", function () {
        const isCurrentlyDark = document.body.classList.contains("dark-theme");
        applyTheme(!isCurrentlyDark);
    });

    // 2. العودة لأعلى الصفحة بسلاسة
    scrollTopBtn.addEventListener("click", function () {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });

    // 3. تبديل اتجاه الصفحة للعربي (RTL / LTR)
    function applyDirection(isRtl) {
        document.documentElement.setAttribute("dir", isRtl ? "rtl" : "ltr");
        document.documentElement.setAttribute("lang", isRtl ? "ar" : "en");
        dirLabel.textContent = isRtl ? "LTR" : "RTL";
        localStorage.setItem("siteDir", isRtl ? "rtl" : "ltr");
    }

    const savedDir = localStorage.getItem("siteDir");
    if (savedDir === "rtl") {
        applyDirection(true);
    }

    toggleDirBtn.addEventListener("click", function () {
        const isCurrentlyRtl = document.documentElement.getAttribute("dir") === "rtl";
        applyDirection(!isCurrentlyRtl);
    });
});