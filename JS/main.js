const root = document.documentElement;
const themeToggle = document.getElementById("theme-toggle");
const logo = document.getElementById("logo");
const currentYear = document.getElementById("current-year");
const themeColor = document.querySelector('meta[name="theme-color"]');

function updateTheme(theme, save = false) {
    root.dataset.theme = theme;

    if (logo) {
        logo.src = theme === "dark" ? "assets/logo-dark.png" : "assets/logo-light.png";
    }

    if (themeColor) {
        themeColor.content = theme === "dark" ? "#0d1117" : "#f6f8fa";
    }

    if (themeToggle) {
        const label = theme === "dark" ? "Включить светлую тему" : "Включить тёмную тему";
        themeToggle.setAttribute("aria-label", label);
        themeToggle.setAttribute("title", label);
    }

    if (save) {
        localStorage.setItem("theme", theme);
    }
}

function toggleTheme() {
    const nextTheme = root.dataset.theme === "dark" ? "light" : "dark";
    updateTheme(nextTheme, true);
}

if (themeToggle) {
    themeToggle.addEventListener("click", toggleTheme);
}

if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
}

updateTheme(root.dataset.theme || "dark");
