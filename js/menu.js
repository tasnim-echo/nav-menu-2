const mobileData = document.querySelector(".mobile-data");
const navMenu = document.querySelector(".nav-menu");

mobileData.addEventListener("click", function () {
  mobileData.classList.toggle("show-icon");

  navMenu.classList.toggle("show-menu");
});
