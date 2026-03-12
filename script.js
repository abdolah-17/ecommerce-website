const bar = document.getElementById("bar");
const cross = document.getElementById("cross");
const nav = document.getElementById("navbar");
const navLinks = document.querySelectorAll("#navbar a");
const heroButton = document.querySelector("#hero button");

if (bar && nav) {
  bar.addEventListener("click", () => {
    nav.classList.add("active");
  });
}

if (cross && nav) {
  cross.addEventListener("click", () => {
    nav.classList.remove("active");
  });
}

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    nav?.classList.remove("active");
  });
});

if (heroButton) {
  heroButton.addEventListener("click", () => {
    window.location.href = "shop.html";
  });
}
