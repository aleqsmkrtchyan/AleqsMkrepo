/* ===== ՀՂՈՒՄՆԵՐ. "#"-ը փոխարինիր իրական հղումով (https://... ) ===== */
const LINKS = {
  email:     "mailto:aleqsm2@gmail.com",
  github:    "https://github.com/aleqsmkrtchyan",
  linkedin:  "https://www.linkedin.com/in/aleqs-mkrtchyan-35679643a/",
  fiverr:    "#",
  figma:     "https://www.figma.com",
  instagram: "#",
  telegram:  "#",
  cv:        "MyCV/CV_Alex.pdf",   
  blog:      "#",
  project1:  "Naxagcer/Բառարան.html",
  project2:  "Naxagcer/cyberguard_security_suite.html",
  project3:  "#"
};

/* Ձևի ուղարկում. Formspree-ի հղումը դիր այստեղ (https://formspree.io/f/...).
   Դատարկ թողնելու դեպքում կբացվի էլ. փոստի ծրագիրը։ */
const FORM_ENDPOINT = "";

document.querySelectorAll("[data-link]").forEach(a => {
  const url = LINKS[a.dataset.link];
  if (url && url !== "#") {
    a.href = url;
    if (url.startsWith("http") || a.dataset.link === "cv") {
      a.target = "_blank";
      a.rel = "noopener";
    }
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
  document.body.classList.toggle("menu-open", open);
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

/* Բաժինների անիմացիա սքրոլի ժամանակ */
(function(){
  if(!("IntersectionObserver" in window)||matchMedia("(prefers-reduced-motion: reduce)").matches){
    document.documentElement.classList.remove("js");
    return;
  }
  const map=[
    [".hero-text > *","up"],[".hero-img","right"],
    [".tiles .tile","left"],[".about-text > *","up"],
    [".head",  "up"],[".cards .card","up"],
    [".tools .label, .tools h2","up"],[".tool","zoom"],[".tools > .pill","up"],
    [".portfolio .center","up"],[".work:not(.flip) .shot","left"],[".work.flip .shot","right"],[".work:not(.flip) .work-text","right"],[".work.flip .work-text","left"],
    [".resume .center","up"],[".res-grid > div","up"],[".entry","up"],
    [".contact-head > *","up"],[".icard","left"],[".form","right"],
    [".site-footer > *","up"]
  ];
  const all=[];
  map.forEach(function(m){
    document.querySelectorAll(m[0]).forEach(function(el,i){
      if(el.classList.contains("rv"))return;
      el.classList.add("rv");el.dataset.a=m[1];
      el.style.setProperty("--d",(i%6)*90+"ms");all.push(el);
    });
  });
  const o=new IntersectionObserver(function(es){es.forEach(function(e){
    if(!e.isIntersecting)return;
    const el=e.target;o.unobserve(el);el.classList.add("in");
    setTimeout(function(){el.classList.remove("rv","in")},1300);
  })},{threshold:.12});
  all.forEach(function(el){o.observe(el)});
})();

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
    const body = `${d.type}

${d.message}

Անուն՝ ${d.name}
Էլ. հասցե՝ ${d.email}
Հեռախոս՝ ${d.phone || "-"}`;
    location.href = `${LINKS.email}?subject=${encodeURIComponent("Պորտֆոլիո՝ " + d.type)}&body=${encodeURIComponent(body)}`;
    note.textContent = "Բացվում է էլ. փոստի ծրագիրը, սեղմիր «Send»։";
  }
});

document.getElementById("year").textContent = new Date().getFullYear();
