document.addEventListener("DOMContentLoaded", function () {
    const scrollIndicator = document.getElementById("scrollIndicator");
    const progressBar = document.getElementById("scrollProgressBar");
    const scrollText = document.getElementById("scrollText");

    window.addEventListener("scroll", function () {
        const scrollTop = window.scrollY || document.documentElement.scrollTop;
        const docHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;

        if (docHeight > 0) {
            const scrollPercent = (scrollTop / docHeight) * 100;
            progressBar.style.height = scrollPercent + "%";

            if (scrollPercent >= 95) {
                scrollText.textContent = "Back to top";
            } else {
                scrollText.textContent = "Scroll down";
            }
        }
    });

    scrollIndicator.addEventListener("click", function () {
        const scrollTop = window.scrollY || document.documentElement.scrollTop;
        const docHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrollPercent = (scrollTop / docHeight) * 100;

        if (scrollPercent >= 95) {
            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });
        } else {
            window.scrollBy({
                top: window.innerHeight * 0.85,
                behavior: "smooth"
            });
        }
    });
});