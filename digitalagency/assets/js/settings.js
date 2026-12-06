/**
 * @file Floating settings dock controller for theme switching, smooth scroll-to-top,
 * and dynamic LTR/RTL layout direction (including Bootstrap RTL stylesheet switching).
 * @version 1.2.0
 */

document.addEventListener("DOMContentLoaded", function () {
    const floatingSettings = document.getElementById("floatingSettings");
    const settingsTrigger = document.getElementById("settingsTrigger");
    const toggleThemeBtn = document.getElementById("toggleThemeBtn");
    const scrollTopBtn = document.getElementById("scrollTopBtn");
    const toggleDirBtn = document.getElementById("toggleDirBtn");
    const dirLabel = document.getElementById("dirLabel");
    const bootstrapCss = document.getElementById("bootstrapCss");

    const iconMoon = toggleThemeBtn ? toggleThemeBtn.querySelector(".icon-moon") : null;
    const iconSun = toggleThemeBtn ? toggleThemeBtn.querySelector(".icon-sun") : null;

    const LTR_BOOTSTRAP_URL = "assets/libs/bootstrap/css/bootstrap.min.css";
    const RTL_BOOTSTRAP_URL = "assets/libs/bootstrap/css/bootstrap.rtl.min.css";

    /**
     * Applies light or dark theme via `data-theme` on `<html>`, updates theme icons,
     * and persists selection in localStorage.
     *
     * @version 1.2.0
     * @param {boolean} isDark - True to enable dark theme, false for light theme.
     * @returns {void}
     */
    function applyTheme(isDark) {
        const theme = isDark ? "dark" : "light";
        document.documentElement.setAttribute("data-theme", theme);

        if (iconMoon) {
            iconMoon.classList.toggle("d-none", isDark);
        }

        if (iconSun) {
            iconSun.classList.toggle("d-none", !isDark);
        }

        localStorage.setItem("siteTheme", theme);
    }

    /**
     * Switches the Bootstrap stylesheet between LTR and RTL versions.
     *
     * @version 1.1.0
     * @param {boolean} isRtl - True to load Bootstrap RTL CSS, false to load standard LTR CSS.
     * @param {boolean} [reloadAfter=false] - Whether to reload the page after the stylesheet finishes loading.
     * @returns {void}
     */
    function switchBootstrapStylesheet(isRtl, reloadAfter = false) {
        if (!bootstrapCss) {
            if (reloadAfter) {
                window.location.reload();
            }
            return;
        }

        const targetHref = isRtl ? RTL_BOOTSTRAP_URL : LTR_BOOTSTRAP_URL;

        if (bootstrapCss.getAttribute("href") !== targetHref) {
            bootstrapCss.onload = function () {
                if (reloadAfter) {
                    window.location.reload();
                }
            };
            bootstrapCss.setAttribute("href", targetHref);
        } else if (reloadAfter) {
            window.location.reload();
        }
    }

    /**
     * Updates document direction (`dir`), language (`lang`), toggle label, Bootstrap CSS,
     * and saves the active direction in localStorage.
     *
     * @version 1.1.0
     * @param {boolean} isRtl - True for right-to-left (Arabic), false for left-to-right (English).
     * @param {boolean} [reloadAfter=false] - Whether to reload the page after switching the stylesheet.
     * @returns {void}
     */
    function applyDirection(isRtl, reloadAfter = false) {
        document.documentElement.setAttribute("dir", isRtl ? "rtl" : "ltr");
        document.documentElement.setAttribute("lang", isRtl ? "ar" : "en");

        if (dirLabel) {
            dirLabel.textContent = isRtl ? "LTR" : "RTL";
        }

        localStorage.setItem("siteDir", isRtl ? "rtl" : "ltr");
        switchBootstrapStylesheet(isRtl, reloadAfter);
    }

    /**
     * Smoothly scrolls the viewport back to the top of the page.
     *
     * @version 1.0.0
     * @returns {void}
     */
    function scrollToTop() {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    }

    /**
     * Initializes event listeners and restores saved theme and direction preferences on load.
     *
     * @version 1.2.0
     * @returns {void}
     */
    function initFloatingSettings() {
        if (settingsTrigger && floatingSettings) {
            settingsTrigger.addEventListener("click", function (e) {
                e.stopPropagation();
                floatingSettings.classList.toggle("is-open");
            });

            document.addEventListener("click", function (e) {
                if (!floatingSettings.contains(e.target)) {
                    floatingSettings.classList.remove("is-open");
                }
            });
        }

        const savedTheme = localStorage.getItem("siteTheme");
        applyTheme(savedTheme === "dark");

        if (toggleThemeBtn) {
            toggleThemeBtn.addEventListener("click", function () {
                const isCurrentlyDark = document.documentElement.getAttribute("data-theme") === "dark";
                applyTheme(!isCurrentlyDark);
            });
        }

        if (scrollTopBtn) {
            scrollTopBtn.addEventListener("click", scrollToTop);
        }

        const savedDir = localStorage.getItem("siteDir");
        if (savedDir === "rtl") {
            applyDirection(true, false);
        }

        if (toggleDirBtn) {
            toggleDirBtn.addEventListener("click", function () {
                const isCurrentlyRtl = document.documentElement.getAttribute("dir") === "rtl";
                applyDirection(!isCurrentlyRtl, false);
            });
        }
    }

    initFloatingSettings();
});