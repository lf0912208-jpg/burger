let burger = document.querySelector(".header-burger");
let nav = document.querySelector(".header-nav");
let links = document.querySelectorAll(".header-menu__link");
links.forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.toggle("open");
  });
});
burger.addEventListener("click", () => {
  nav.classList.toggle("open");
});