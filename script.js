const menutoggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");
const navMenu = document.querySelectorAll("#nav-links a");

// Toggle menu + animation
menutoggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");
    menutoggle.classList.toggle("active");
});

// Close menu when link is clicked
navMenu.forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
        menutoggle.classList.remove("active");
    });
});