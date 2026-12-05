// Ganti dengan nomor WhatsApp asli (format 62, tanpa + dan spasi)
const WA = "628977431843";
const wa = t => "https://wa.me/" + WA + "?text=" + encodeURIComponent(t);
const hello = "Halo, saya ingin meminta penawaran jasa coring beton.";

document.querySelectorAll("a.wa").forEach(a => {
  a.href = wa(a.dataset.msg || hello);
  a.target = "_blank"; a.rel = "noopener";
});
document.getElementById("yr").textContent = new Date().getFullYear();

// Menu ponsel
const nav = document.getElementById("nav"), burger = document.getElementById("burger");
burger.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  burger.setAttribute("aria-expanded", open);
  burger.setAttribute("aria-label", open ? "Tutup menu" : "Buka menu");
});
nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
  nav.classList.remove("open"); burger.setAttribute("aria-expanded", "false");
}));

// Filter portofolio
const items = document.querySelectorAll(".work figure"), fbtn = document.querySelectorAll(".filters button");
fbtn.forEach(b => b.addEventListener("click", () => {
  fbtn.forEach(x => x.setAttribute("aria-pressed", x === b));
  items.forEach(i => i.hidden = b.dataset.f !== "all" && i.dataset.c !== b.dataset.f);
}));

// Perbesar foto
const lb = document.getElementById("lb"), lbc = document.getElementById("lbc");
items.forEach(i => {
  i.tabIndex = 0;
  const show = () => { lbc.innerHTML = i.innerHTML; lb.showModal(); };
  i.addEventListener("click", show);
  i.addEventListener("keydown", e => { if (e.key === "Enter") show(); });
});
document.getElementById("lbx").addEventListener("click", () => lb.close());
lb.addEventListener("click", e => { if (e.target === lb) lb.close(); });

// Formulir ke WhatsApp
document.getElementById("form").addEventListener("submit", e => {
  e.preventDefault();
  const d = new FormData(e.target);
  const t = "Halo, saya " + d.get("nama") + ".\nLokasi proyek: " + d.get("lokasi") + "\nKebutuhan: " + d.get("pesan");
  window.open(wa(t), "_blank", "noopener");
});

// Animasi: scroll reveal, penghitung angka, jeda animasi hero saat tidak terlihat
(function () {
  if (!("IntersectionObserver" in window)) return;
  const scene = document.querySelector(".scene");
  if (scene) new IntersectionObserver(e => scene.classList.toggle("off", !e[0].isIntersecting)).observe(scene);

  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  document.documentElement.classList.add("js");

  const sel = "main section:not(.hero) :is(h2,h3.sub,.lead,.filters,.grid>*,.why>*,.steps>li,.stats>div,.work>figure,.info>p,form,.cta-band p,.cta-band .btn)";
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    const el = e.target; io.unobserve(el); el.classList.add("in");
    setTimeout(() => { el.classList.remove("rv", "in"); el.style.transitionDelay = ""; }, 1000 + Number(el.dataset.d));
  }), { threshold: .12, rootMargin: "0px 0px -6% 0px" });
  document.querySelectorAll(sel).forEach(el => {
    const d = Math.min([...el.parentNode.children].indexOf(el), 5) * 80;
    el.dataset.d = d; el.style.transitionDelay = d + "ms";
    el.classList.add("rv"); io.observe(el);
  });

  const cio = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    const n = e.target, end = Number(n.dataset.count), t0 = performance.now();
    cio.unobserve(n);
    const tick = t => {
      const p = Math.min((t - t0) / 1400, 1);
      n.textContent = Math.round(end * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }), { threshold: .6 });
  document.querySelectorAll("[data-count]").forEach(n => { n.textContent = "0"; cio.observe(n); });
})();
