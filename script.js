/* Panji Vr — Portfolio v5: ungu premium + gerak LOOP terus
   (sapuan cahaya berkala per kartu via --sd, glow kursor via --gx/--gy,
   gradasi mengalir di CSS) + reveal, huruf kinetik, counter, parallax,
   smooth scroll easing, lightbox. Tanpa library. Hormati reduced-motion. */
(function () {
  var RM = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var FINE = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  var pages = Array.prototype.slice.call(document.querySelectorAll(".page"));
  var rvEls = Array.prototype.slice.call(document.querySelectorAll(".rv"));

  /* ---------- Sapuan cahaya berkala: beri delay bergantian per kartu ---------- */
  pages.forEach(function (p, i) { p.style.setProperty("--sd", ((i % 6) * 1.35) + "s"); });

  /* ---------- Huruf kinetik hero: pecah judul jadi huruf berjenjang ---------- */
  document.querySelectorAll(".hero-title .line").forEach(function (line, li) {
    var nodes = Array.prototype.slice.call(line.childNodes);
    line.innerHTML = "";
    var idx = 0;
    nodes.forEach(function (node) {
      if (node.nodeType === 3) {
        node.textContent.split("").forEach(function (ch) {
          var s = document.createElement("span");
          s.className = "ltr";
          s.textContent = ch;
          s.style.animationDelay = (li * 0.14 + idx * 0.055) + "s";
          line.appendChild(s);
          idx++;
        });
      } else {
        var w = document.createElement("span");
        w.className = "ltr";
        w.style.animationDelay = (li * 0.14 + idx * 0.055) + "s";
        w.appendChild(node);
        line.appendChild(w);
        idx++;
      }
    });
  });

  /* ---------- Wordmark footer: pecah jadi huruf, terungkap saat masuk layar ---------- */
  var giant = document.querySelector(".footer-giant");
  if (giant) {
    var raw = giant.textContent;
    giant.textContent = "";
    giant.setAttribute("aria-hidden", "true");
    raw.split("").forEach(function (ch, i) {
      var s = document.createElement("span");
      s.className = "gl";
      s.innerHTML = ch === " " || ch === "\u00A0" ? "&nbsp;" : ch;
      s.style.transitionDelay = (i * 0.055) + "s";
      giant.appendChild(s);
    });
    if ("IntersectionObserver" in window && !RM) {
      var gio = new IntersectionObserver(function (en) {
        if (en[0].isIntersecting) { giant.classList.add("in"); gio.disconnect(); }
      }, { threshold: 0.25 });
      gio.observe(giant);
      setTimeout(function () { giant.classList.add("in"); }, 6000);
    } else {
      giant.classList.add("in");
    }
  }

  /* ---------- Reveal on scroll + stagger per seksi ---------- */
  var group = 0;
  Array.prototype.slice.call(document.querySelectorAll(".deck > *")).forEach(function (el) {
    if (el.classList.contains("sec-label")) { group = 0; return; }
    if (el.classList.contains("page")) {
      el.style.transitionDelay = Math.min(group, 3) * 70 + "ms";
      group++;
      el.addEventListener("transitionend", function h(e) {
        if (e.propertyName === "opacity") { el.style.transitionDelay = "0ms"; el.removeEventListener("transitionend", h); }
      });
    }
  });
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
      });
    }, { threshold: 0.06, rootMargin: "0px 0px -3% 0px" });
    rvEls.forEach(function (p) { io.observe(p); });
    setTimeout(function () { rvEls.forEach(function (p) { p.classList.add("in"); }); }, 3500);
  } else {
    rvEls.forEach(function (p) { p.classList.add("in"); });
  }

  /* ---------- Counter statistik: menghitung naik saat terlihat ---------- */
  var stats = document.querySelector(".hero-stats");
  if (stats && "IntersectionObserver" in window && !RM) {
    var counted = false;
    var cio = new IntersectionObserver(function (en) {
      if (!en[0].isIntersecting || counted) return;
      counted = true; cio.disconnect();
      stats.querySelectorAll(".num[data-count]").forEach(function (el) {
        var target = parseInt(el.getAttribute("data-count"), 10);
        var t0 = null, dur = 1500;
        function step(ts) {
          if (!t0) t0 = ts;
          var p = Math.min((ts - t0) / dur, 1);
          var eased = 1 - Math.pow(2, -10 * p);
          el.textContent = Math.round(target * (p === 1 ? 1 : eased));
          if (p < 1) requestAnimationFrame(step);
        }
        requestAnimationFrame(step);
      });
    }, { threshold: 0.35 });
    cio.observe(stats);
  }

  /* ---------- Parallax halus galeri (hanya kartu dekat layar) ---------- */
  var nearPages = [];
  if (!RM && "IntersectionObserver" in window) {
    var nio = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        var i = nearPages.indexOf(en.target);
        if (en.isIntersecting && i === -1) nearPages.push(en.target);
        if (!en.isIntersecting && i !== -1) { nearPages.splice(i, 1); en.target.style.setProperty("--py", "0px"); }
      });
    }, { rootMargin: "25% 0px 25% 0px" });
    pages.forEach(function (p) { nio.observe(p); });
  }
  function parallax() {
    if (!nearPages.length) return;
    var vh = window.innerHeight;
    nearPages.forEach(function (el) {
      var r = el.getBoundingClientRect();
      var prog = (r.top + r.height / 2 - vh / 2) / vh;
      var py = Math.max(-10, Math.min(10, prog * -11));
      el.style.setProperty("--py", py.toFixed(1) + "px");
    });
  }

  /* ---------- Hover hidup: gambar mengikuti arah masuk kursor ---------- */
  if (FINE && !RM) {
    pages.forEach(function (p) {
      p.addEventListener("mousemove", function (e) {
        var r = p.getBoundingClientRect();
        var dx = (e.clientX - r.left) / r.width - 0.5;
        var dy = (e.clientY - r.top) / r.height - 0.5;
        p.style.setProperty("--mx", (dx * 12).toFixed(1) + "px");
        p.style.setProperty("--my", (dy * 10).toFixed(1) + "px");
        p.style.setProperty("--gx", (((e.clientX - r.left) / r.width) * 100).toFixed(1) + "%");
        p.style.setProperty("--gy", (((e.clientY - r.top) / r.height) * 100).toFixed(1) + "%");
      });
      p.addEventListener("mouseleave", function () {
        p.style.setProperty("--mx", "0px");
        p.style.setProperty("--my", "0px");
      });
    });
  }

  /* ---------- Progress bar + nav state + back-to-top + parallax (satu rAF) ---------- */
  var bar = document.getElementById("progress");
  var nav = document.getElementById("nav");
  var toTop = document.getElementById("toTop");
  var ticking = false;
  function onScroll() {
    var h = document.documentElement;
    var max = h.scrollHeight - h.clientHeight;
    var pct = max > 0 ? (h.scrollTop / max) * 100 : 0;
    bar.style.width = pct + "%";
    if (h.scrollTop > 40) nav.classList.add("scrolled"); else nav.classList.remove("scrolled");
    if (h.scrollTop > 700) toTop.classList.add("show"); else toTop.classList.remove("show");
    parallax();
    ticking = false;
  }
  window.addEventListener("scroll", function () {
    if (!ticking) { ticking = true; requestAnimationFrame(onScroll); }
  }, { passive: true });
  onScroll();
  toTop.addEventListener("click", function () { smoothTo(0); });

  /* ---------- Smooth scroll dengan easing (anchor) ---------- */
  function smoothTo(targetY) {
    if (RM) { window.scrollTo(0, targetY); return; }
    var startY = window.scrollY, dist = targetY - startY, t0 = null;
    var dur = Math.min(1100, Math.max(450, Math.abs(dist) * 0.45));
    function step(ts) {
      if (!t0) t0 = ts;
      var p = Math.min((ts - t0) / dur, 1);
      var e = p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
      window.scrollTo(0, startY + dist * e);
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  document.querySelectorAll('a[href^="#"]').forEach(function (a) {
    a.addEventListener("click", function (e) {
      var id = a.getAttribute("href");
      if (id.length < 2) { e.preventDefault(); smoothTo(0); return; }
      var el = document.querySelector(id);
      if (!el) return;
      e.preventDefault();
      /* Offset lompat mengikuti tinggi header AKTUAL (header HP kini dua baris
         gara-gara bilah navigasi — angka mati 84px membuat label seksi tertutup header) */
      var navEl = document.getElementById("nav");
      var off = (navEl ? navEl.offsetHeight : 84) + 14;
      var y = el.getBoundingClientRect().top + window.scrollY - off;
      if (id === "#top") y = 0;
      smoothTo(Math.max(0, y));
      history.replaceState(null, "", id);
    });
  });

  /* ---------- Scrollspy ---------- */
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

  /* ---------- Lightbox ---------- */
  var lb = document.getElementById("lightbox");
  var lbImg = document.getElementById("lbImg");
  var lbCount = document.getElementById("lbCount");
  var cur = 1, total = pages.length;
  function src(n) { return "img/p" + (n < 10 ? "0" + n : n) + ".jpg"; }
  function show(n) {
    cur = ((n - 1 + total) % total) + 1;
    lbImg.src = src(cur);
    lbCount.textContent = cur + " / " + total;
    [cur - 1, cur + 1].forEach(function (m) {
      var nn = ((m - 1 + total) % total) + 1;
      var im = new Image(); im.src = src(nn);
    });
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
  var tx = null;
  lb.addEventListener("touchstart", function (e) { tx = e.changedTouches[0].clientX; }, { passive: true });
  lb.addEventListener("touchend", function (e) {
    if (tx === null) return;
    var dx = e.changedTouches[0].clientX - tx;
    if (Math.abs(dx) > 48) show(dx < 0 ? cur + 1 : cur - 1);
    tx = null;
  }, { passive: true });
})();
