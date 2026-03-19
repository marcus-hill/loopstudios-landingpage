const openNavButton = document.getElementById("header__mobileNavButtonOpen");
const closeNavButton = document.getElementById("header__mobileNavButtonClose");
const mobileNav = document.getElementById("mobileNavContainer");

openNavButton.addEventListener("click", () => {
  mobileNav.style.display = "inline";
  mobileNav.hidden = false;
});

closeNavButton.addEventListener("click", () => {
  mobileNav.style.display = "none";
  mobileNav.hidden = true;
  mobileNav.setAttribute("aria-hidden", "true");
});
