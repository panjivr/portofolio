/* Portfolio — Panji Vatorrohman: reveal, progress, scrollspy, lightbox */
(function () {
  var pages = Array.prototype.slice.call(document.querySelectorAll(".page"));
  var rvEls = Array.prototype.slice.call(document.querySelectorAll(".rv"));

  /* Reveal on scroll */
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
      });
    }, { threshold: 0.06, rootMargin: "0px 0px -3% 0px" });
    rvEls.forEach(function (p) { io.observe(p); });
    setTimeout(function () { rvEls.forEach(function (p) { p.classList.add("in"); }); }, 3000);
  } else {
    rvEls.forEach(function (p) { p.classList.add("in"); });
  }

  /* Progress bar + back-to-top */
  var bar = document.getElementById("progress");
  var toTop = document.getElementById("toTop");
  function onScroll() {
    var h = document.documentElement;
    var max = h.scrollHeight - h.clientHeight;
    var pct = max > 0 ? (h.scrollTop / max) * 100 : 0;
    bar.style.width = pct + "%";
    if (h.scrollTop > 700) toTop.classList.add("show"); else toTop.classList.remove("show");
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  toTop.addEventListener("click", function () { window.scrollTo({ top: 0, behavior: "smooth" }); });

  /* Scrollspy */
  var links = {};
  document.querySelectorAll("[data-spy]").forEach(function (a) { links[a.getAttribute("data-spy")] = a; });
  if ("IntersectionObserver" in window) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting && links[en.target.id]) {
          Object.keys(links).forEach(function (k) { links[k].classList.remove("active"); });
          links[en.target.id].classList.add("active");
        }
      });
    }, { rootMargin: "-30% 0px -60% 0px" });
    Object.keys(links).forEach(function (id) {
      var el = document.getElementById(id);
      if (el) spy.observe(el);
    });
  }

  /* Lightbox */
  var lb = document.getElementById("lightbox");
  var lbImg = document.getElementById("lbImg");
  var lbCount = document.getElementById("lbCount");
  var cur = 1, total = pages.length;
  function src(n) { return "img/p" + (n < 10 ? "0" + n : n) + ".jpg"; }
  function show(n) {
    cur = ((n - 1 + total) % total) + 1;
    lbImg.src = src(cur);
    lbCount.textContent = cur + " / " + total;
  }
  function open(n) { lb.hidden = false; document.body.style.overflow = "hidden"; show(n); }
  function close() { lb.hidden = true; document.body.style.overflow = ""; lbImg.src = ""; }
  pages.forEach(function (p) {
    p.addEventListener("click", function () { open(parseInt(p.getAttribute("data-i"), 10)); });
  });
  document.getElementById("lbClose").addEventListener("click", close);
  document.getElementById("lbPrev").addEventListener("click", function (e) { e.stopPropagation(); show(cur - 1); });
  document.getElementById("lbNext").addEventListener("click", function (e) { e.stopPropagation(); show(cur + 1); });
  lb.addEventListener("click", function (e) { if (e.target === lb) close(); });
  document.addEventListener("keydown", function (e) {
    if (lb.hidden) return;
    if (e.key === "Escape") close();
    if (e.key === "ArrowLeft") show(cur - 1);
    if (e.key === "ArrowRight") show(cur + 1);
  });
})();
