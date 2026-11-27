/* ===== ՔՈ ՀՂՈՒՄՆԵՐԸ ՏԵՂԱՓՈԽԻՐ ԱՅՍՏԵՂ =====
   Փոխարինիր "#"-ը իրական հղումով (օր.՝ "https://github.com/aleqsmkrtchyan").
   Էլ. հասցեն գրիր "mailto:քո@email.com" տեսքով։ */
const LINKS = {
  email:     "mailto:aleqsm2@gmail.com",
  github:    "https://github.com/aleqsmkrtchyan",
  fiverr:    "#",
  figma:     "https://www.figma.com",
  instagram: "#",
  linkedin:  "https://www.linkedin.com/in/aleqs-mkrtchyan-35679643a/",
  telegram:  "https://t.me/mkrtchyan_21",
  project1:  "#",
  project2:  "#",
  project3:  "#"
};

/* Ձևի ուղարկում. տե՛ս https://formspree.io (անվճար), ստեղծիր ձև և այստեղ դիր քո հղումը։
   Եթե դատարկ է, ձևը կբացի էլ. փոստի ծրագիրը՝ պատրաստ նամակով։ */
const FORM_ENDPOINT = "";

document.querySelectorAll("[data-link]").forEach(a => {
  const url = LINKS[a.dataset.link];
  if (url && url !== "#") {
    a.href = url;
    if (url.startsWith("http")) { a.target = "_blank"; a.rel = "noopener"; }
  } else {
    a.addEventListener("click", e => e.preventDefault());
    a.title = "Հղումը դեռ չի ավելացվել";
  }
});

/* Մոբայլի կողային ընտրացանկ */
const nav = document.getElementById("nav"), scrim = document.getElementById("scrim"),
      burger = document.getElementById("burger");
function menu(open) {
  nav.classList.toggle("open", open);
  scrim.classList.toggle("show", open);
  burger.setAttribute("aria-expanded", open);
}
burger.onclick = () => menu(true);
document.getElementById("navClose").onclick = () => menu(false);
scrim.onclick = () => menu(false);
nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => menu(false)));
document.addEventListener("keydown", e => { if (e.key === "Escape") menu(false); });

/* Թեմա (մութ/լուսավոր) */
const root = document.documentElement;
try { const t = localStorage.getItem("theme"); if (t) root.dataset.theme = t; } catch (e) {}
document.getElementById("theme").onclick = () => {
  const dark = root.dataset.theme
    ? root.dataset.theme === "dark"
    : matchMedia("(prefers-color-scheme: dark)").matches;
  root.dataset.theme = dark ? "light" : "dark";
  try { localStorage.setItem("theme", root.dataset.theme); } catch (e) {}
};

/* Կարծիքների / հարցերի ձև */
const form = document.getElementById("feedback"), note = document.getElementById("formNote");
form.addEventListener("submit", async e => {
  e.preventDefault();
  if (!form.checkValidity()) { note.textContent = "Լրացրու բոլոր դաշտերը ճիշտ։"; return; }
  const d = Object.fromEntries(new FormData(form));
  if (FORM_ENDPOINT) {
    try {
      const r = await fetch(FORM_ENDPOINT, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(d) });
      if (!r.ok) throw 0;
      note.textContent = "Շնորհակալություն, հաղորդագրությունն ուղարկվեց։";
      form.reset();
    } catch (err) { note.textContent = "Չստացվեց ուղարկել։ Փորձիր նորից կամ գրիր էլ. փոստով։"; }
  } else {
    const body = `${d.type}\n\n${d.message}\n\nԱնուն՝ ${d.name}\nԷլ. հասցե՝ ${d.email}`;
    location.href = `${LINKS.email}?subject=${encodeURIComponent("Պորտֆոլիո՝ " + d.type)}&body=${encodeURIComponent(body)}`;
    note.textContent = "Բացվում է էլ. փոստի ծրագիրը, սեղմիր «Send»։";
  }
});

document.getElementById("year").textContent = new Date().getFullYear();
