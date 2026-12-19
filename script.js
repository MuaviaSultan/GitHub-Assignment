
const button = document.getElementById("changeBtn");

button.addEventListener("click", function() {
    button.textContent = "Button Clicked!";
});
const menuToggle = document.getElementById("menuToggle");
const siteMenu = document.getElementById("siteMenu");

menuToggle.addEventListener("click", function () {
    siteMenu.classList.toggle("hidden");

    if (siteMenu.classList.contains("hidden")) {
        menuToggle.textContent = "☰ Menu";
        menuToggle.setAttribute("aria-expanded", "false");
    } else {
        menuToggle.textContent = "✕ Close";
        menuToggle.setAttribute("aria-expanded", "true");
    }
});