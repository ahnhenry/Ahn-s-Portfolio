const NAME = "Ahn Henry";
const PAGES = {'index': 'Home', 'about': 'About me', 'projects': 'Projects', 'experience': 'Experience', 'education': 'Education', 'certifications': 'Certifications', 'skills': 'Skills', 'contact': 'Contact'};
const current = document.body.dataset.page;
const link = ([id, label]) => `<a href="${id}.html"${id === current ? ' aria-current="page"' : ""}>${label}</a>`;
const main = document.querySelector("main");

const win = document.createElement("div");
win.className = "win";
win.innerHTML = `<div class="title"><i></i><i></i><i></i><span><span class="name"></span> © ${new Date().getFullYear()}</span></div>
<header><a class="logo name" href="index.html"></a></header>
<nav aria-label="Main">${Object.entries(PAGES).map(link).join("")}</nav>
<div class="body"><aside><div class="box"><strong>Browse</strong>${Object.entries(PAGES).slice(1).map(link).join("")}</div>
<footer class="chrome"><span>All rights reserved</span><span>"In a world filled with despair, we must still dare to dream."<br>- Michael Jackson</span></footer>`;
document.body.prepend(win);
win.querySelector(".body").append(main);
document.querySelectorAll(".name").forEach(e => e.textContent = NAME);


document.querySelectorAll(".thumbs button").forEach(button => button.addEventListener("click", () => {
  const img = button.querySelector("img"), viewer = document.querySelector(".viewer");
  viewer.src = img.src;
  viewer.alt = img.alt;
  document.querySelectorAll(".thumbs button").forEach(b => b.setAttribute("aria-pressed", b === button));
}));
