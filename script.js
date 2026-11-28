let currentLanguage = "en";
function toggleLanguage() {
  currentLanguage = currentLanguage === "en" ? "hi" : "en";
  document.documentElement.lang = currentLanguage;
  document.querySelectorAll("[data-en][data-hi]").forEach((element) => {
    element.innerHTML = element.dataset[currentLanguage];
  });
  const button = document.getElementById("langBtn");
  if (button) button.textContent = currentLanguage === "en" ? "हिन्दी" : "English";
}
function toggleMenu() {
  const links = document.querySelector(".links");
  if (links) links.classList.toggle("open");
}
document.querySelectorAll(".links a").forEach((link) => link.addEventListener("click", () => {
  document.querySelector(".links")?.classList.remove("open");
}));
const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();