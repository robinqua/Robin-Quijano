const menuBtn = document.getElementById("menuBtn");
const navMenu = document.getElementById("nav-menu");
const darkModeBtn = document.getElementById("darkModeBtn");

// Mobile menu toggle
menuBtn.addEventListener("click", () => {
    navMenu.classList.toggle("active");
});

// Dark mode toggle
darkModeBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark");
    darkModeBtn.textContent =
        document.body.classList.contains("dark") ? "☀️" : "🌙";
});
