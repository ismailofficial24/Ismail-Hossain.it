const menuButton = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

if (menuButton && navLinks) {
  menuButton.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
    });
  });
}

const yearElement = document.getElementById("year");
if (yearElement) yearElement.textContent = new Date().getFullYear();
/* Theme preference: saved choice, or device preference on first visit. */
const themeToggle=document.querySelector(".theme-toggle");
const themeIcon=document.querySelector(".theme-icon");
const themeLabel=document.querySelector(".theme-label");
let savedTheme=null;try{savedTheme=localStorage.getItem("portfolio-theme")}catch(_){}
const prefersLight=window.matchMedia&&window.matchMedia("(prefers-color-scheme: light)").matches;
function applyTheme(theme){document.documentElement.dataset.theme=theme;const light=theme==="light";if(themeToggle){themeToggle.setAttribute("aria-pressed",String(light));themeToggle.setAttribute("aria-label",light?"Switch to dark mode":"Switch to light mode")}if(themeIcon)themeIcon.textContent=light?"☾":"☀";if(themeLabel)themeLabel.textContent=light?"Dark mode":"Light mode"}
applyTheme(savedTheme==="light"||savedTheme==="dark"?savedTheme:(prefersLight?"light":"dark"));
if(themeToggle)themeToggle.addEventListener("click",()=>{const next=document.documentElement.dataset.theme==="light"?"dark":"light";applyTheme(next);try{localStorage.setItem("portfolio-theme",next)}catch(_){}});
