/* ===== ՀՂՈՒՄՆԵՐ. "#"-ը փոխարինիր իրական հղումով (https://... ) ===== */
const LINKS = {
  email:     "mailto:aleqsm2@gmail.com",
  github:    "https://github.com/aleqsmkrtchyan",
  linkedin:  "https://www.linkedin.com/in/aleqs-mkrtchyan-35679643a/",
  fiverr:    "#",
  figma:     "https://www.figma.com",
  instagram: "#",
  telegram:  "#",
  cv:        "#",   /* CV-ի հղումը կամ ֆայլը, օր.՝ "cv.pdf" */
  blog:      "#",
  project1:  "#",
  project2:  "#",
  project3:  "#"
};

/* Ձևի ուղարկում. Formspree-ի հղումը դիր այստեղ (https://formspree.io/f/...).
   Դատարկ թողնելու դեպքում կբացվի էլ. փոստի ծրագիրը։ */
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

/* Տպվող տեքստի անիմացիա (Hero) */
const words = ["Ալեքս Մկրտչյան.", "Front-End Developer.", "Automation Specialist."];
const out = document.getElementById("typed");
let w = 0, c = 0, del = false;
function tick() {
  const word = words[w];
  out.textContent = word.slice(0, c);
  if (!del && c === word.length) { del = true; return setTimeout(tick, 1600); }
  if (del && c === 0) { del = false; w = (w + 1) % words.length; }
  c += del ? -1 : 1;
  setTimeout(tick, del ? 45 : 90);
}
if (matchMedia("(prefers-reduced-motion: reduce)").matches) out.textContent = words[0]; else tick();

/* Բաժինների հայտնվելը սքրոլի ժամանակ */
const io = "IntersectionObserver" in window && new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
}), { threshold: .12 });
document.querySelectorAll(".reveal").forEach(el => io ? io.observe(el) : el.classList.add("in"));

/* Կապի ձև */
const form = document.getElementById("feedback"), note = document.getElementById("formNote");
form.addEventListener("submit", async e => {
  e.preventDefault();
  if (!form.checkValidity()) { note.textContent = "Լրացրու անունը, էլ. հասցեն և հաղորդագրությունը։"; return; }
  const d = Object.fromEntries(new FormData(form));
  if (FORM_ENDPOINT) {
    try {
      const r = await fetch(FORM_ENDPOINT, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(d) });
      if (!r.ok) throw 0;
      note.textContent = "Շնորհակալություն, հաղորդագրությունն ուղարկվեց։";
      form.reset();
    } catch (err) { note.textContent = "Չստացվեց ուղարկել։ Փորձիր նորից կամ գրիր էլ. փոստով։"; }
  } else {
    const body = `${d.type}\n\n${d.message}\n\nԱնուն՝ ${d.name}\nԷլ. հասցե՝ ${d.email}\nՀեռախոս՝ ${d.phone || "-"}`;
    location.href = `${LINKS.email}?subject=${encodeURIComponent("Պորտֆոլիո՝ " + d.type)}&body=${encodeURIComponent(body)}`;
    note.textContent = "Բացվում է էլ. փոստի ծրագիրը, սեղմիր «Send»։";
  }
});

document.getElementById("year").textContent = new Date().getFullYear();
