/* Uniform Edit by Hana — language switch, scroll animations, gallery, contact form */
(function () {
  "use strict";

  var root = document.documentElement;
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return [].slice.call((c || document).querySelectorAll(s)); };

  /* ───────── language ───────── */
  function dict() { return window.I18N[root.lang === "ar" ? "ar" : "en"]; }
  function t(k) { return dict()[k] || window.I18N.en[k] || k; }

  function splitWords(el) {
    var i = 0;
    (function walk(node) {
      [].slice.call(node.childNodes).forEach(function (n) {
        if (n.nodeType === 3) {
          var frag = document.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach(function (w) {
            if (!w) return;
            if (/^\s+$/.test(w)) { frag.appendChild(document.createTextNode(" ")); return; }
            var o = document.createElement("span"); o.className = "w";
            var s = document.createElement("span"); s.textContent = w; s.style.setProperty("--i", i++);
            o.appendChild(s); frag.appendChild(o);
          });
          node.replaceChild(frag, n);
        } else if (n.nodeType === 1) { walk(n); }
      });
    })(el);
  }

  function waLink(text) { return "https://wa.me/" + window.SITE.whatsapp + "?text=" + encodeURIComponent(text); }

  function setLang(lang, animate) {
    root.lang = lang;
    root.dir = lang === "ar" ? "rtl" : "ltr";
    try { localStorage.setItem("ueh-lang", lang); } catch (e) {}

    $$("[data-i18n]").forEach(function (el) { el.textContent = t(el.dataset.i18n); });
    $$("[data-i18n-html]").forEach(function (el) {
      el.innerHTML = t(el.dataset.i18nHtml);
      if (el.hasAttribute("data-split")) splitWords(el);
    });
    $$("[data-i18n-attr]").forEach(function (el) {
      el.dataset.i18nAttr.split(",").forEach(function (pair) {
        var p = pair.split(":"); el.setAttribute(p[0].trim(), t(p[1].trim()));
      });
    });
    $("#langLabel").textContent = t("lang.switch");
    document.title = "Uniform Edit by Hana — " + t("slogan");
    $$("[data-wa]").forEach(function (a) { a.href = waLink(t("wa.default")); });
    if (window.Zay) window.Zay.refresh();
    buildMarquees();
    if (animate && !reduce) {
      $("main").animate([{ opacity: .2, transform: "translateY(10px)" }, { opacity: 1, transform: "none" }],
        { duration: 450, easing: "cubic-bezier(.2,.8,.2,1)" });
    }
  }

  /* ───────── marquees: duplicate content so the loop is seamless ───────── */
  function buildMarquees() {
    $$("[data-marquee]").forEach(function (track) {
      $$("[data-clone]", track).forEach(function (n) { n.remove(); });
      var originals = [].slice.call(track.children);
      var loops = 0;
      // fill well past one screen width, then double it for the -50% loop
      while (track.scrollWidth < window.innerWidth * 1.5 && loops++ < 8) {
        originals.forEach(function (n) { var c = n.cloneNode(true); c.dataset.clone = "1"; track.appendChild(c); });
      }
      [].slice.call(track.children).forEach(function (n) {
        var c = n.cloneNode(true); c.dataset.clone = "1"; c.setAttribute("aria-hidden", "true"); track.appendChild(c);
      });
    });
  }

  /* ───────── sketchbook ───────── */
  var SKETCHES = ["410", "424", "416", "412", "405", "413", "419", "408", "402", "417",
                  "415", "423", "404", "420", "406", "411", "418", "425", "403", "414", "409", "422"];
  var lbItems = [];
  function buildBook() {
    var rows = [$("#bookRow1"), $("#bookRow2")];
    SKETCHES.forEach(function (id, i) {
      var src = "assets/img/sk-" + id + ".webp";
      lbItems.push(src);
      var b = document.createElement("button");
      b.type = "button"; b.className = "sheet"; b.dataset.lb = src;
      b.setAttribute("aria-label", "Sketch " + (i + 1));
      b.innerHTML = '<img src="' + src + '" alt="" loading="lazy" width="720" height="1280">';
      rows[i % 2].appendChild(b);
    });
    rows.forEach(function (row) {
      [].slice.call(row.children).forEach(function (n) {
        var c = n.cloneNode(true); c.setAttribute("aria-hidden", "true"); c.tabIndex = -1; row.appendChild(c);
      });
    });
    $$(".photo").forEach(function (p) { lbItems.push(p.dataset.lb); });
  }

  /* ───────── lightbox ───────── */
  function initLightbox() {
    var lb = $("#lightbox"), img = $("#lbImg"), idx = 0;
    function show(i) {
      idx = (i + lbItems.length) % lbItems.length;
      img.src = lbItems[idx];
      img.style.animation = "none"; void img.offsetWidth; img.style.animation = "";
    }
    document.addEventListener("click", function (e) {
      var el = e.target.closest("[data-lb]");
      if (!el) return;
      show(Math.max(0, lbItems.indexOf(el.dataset.lb)));
      if (lb.showModal) lb.showModal(); else lb.setAttribute("open", "");
    });
    $("#lbClose").addEventListener("click", function () { lb.close(); });
    $("#lbPrev").addEventListener("click", function () { show(idx - 1); });
    $("#lbNext").addEventListener("click", function () { show(idx + 1); });
    lb.addEventListener("click", function (e) { if (e.target === lb) lb.close(); });
    lb.addEventListener("keydown", function (e) {
      if (e.key === "ArrowLeft") show(idx - 1);
      if (e.key === "ArrowRight") show(idx + 1);
    });
  }

  /* ───────── reveal on scroll ───────── */
  function initReveal() {
    var els = $$(".reveal");
    $$(".tiles, .steps, .photos, .compare-grid").forEach(function (g) {
      [].slice.call(g.children).forEach(function (c, i) { c.style.setProperty("--stagger", i % 4); });
    });
    if (!("IntersectionObserver" in window) || reduce) { els.forEach(function (e) { e.classList.add("is-in"); }); return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); }
      });
    }, { threshold: 0.14, rootMargin: "0px 0px -6% 0px" });
    els.forEach(function (e) { io.observe(e); });
  }

  /* ───────── scroll: progress thread, sticky nav, parallax, active link ───────── */
  function initScroll() {
    var bar = $("#threadBar"), nav = $("#nav"), fab = $(".fab");
    var depthEls = $$("[data-depth]");
    var links = $$(".nav__links a");
    var sections = links.map(function (a) { return $(a.getAttribute("href")); });
    var mx = 0, my = 0, ticking = false;

    function frame() {
      ticking = false;
      var y = window.scrollY, max = document.documentElement.scrollHeight - window.innerHeight;
      bar.style.transform = "scaleX(" + (max > 0 ? y / max : 0) + ")";
      nav.classList.toggle("is-stuck", y > 40);
      fab.classList.toggle("is-on", y > 420);
      if (!reduce && y < window.innerHeight * 1.2) {
        depthEls.forEach(function (el) {
          var d = parseFloat(el.dataset.depth);
          el.style.setProperty("--py", (y * d * -1 + my * d * 60).toFixed(1) + "px");
          el.style.setProperty("--px", (mx * d * 90).toFixed(1) + "px");
        });
      }
      var mid = y + window.innerHeight * 0.4, active = -1;
      sections.forEach(function (s, i) { if (s && s.offsetTop <= mid) active = i; });
      links.forEach(function (a, i) { a.classList.toggle("is-active", i === active); });
    }
    function request() { if (!ticking) { ticking = true; requestAnimationFrame(frame); } }
    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("resize", request);
    window.addEventListener("pointermove", function (e) {
      mx = e.clientX / window.innerWidth - 0.5; my = e.clientY / window.innerHeight - 0.5; request();
    }, { passive: true });
    frame();
  }

  /* ───────── mobile nav + language button ───────── */
  function initNav() {
    var burger = $("#burger"), menu = $("#navLinks");
    function close() { menu.classList.remove("is-open"); burger.setAttribute("aria-expanded", "false"); }
    burger.addEventListener("click", function () {
      var open = menu.classList.toggle("is-open");
      burger.setAttribute("aria-expanded", open);
    });
    menu.addEventListener("click", function (e) { if (e.target.closest("a")) close(); });
    $("#langToggle").addEventListener("click", function () { setLang(root.lang === "ar" ? "en" : "ar", true); });
  }

  /* ───────── sketch / real-life compare sliders ───────── */
  function initCompare() {
    $$(".compare").forEach(function (c) {
      var range = $(".compare__range", c);
      var touched = false;
      range.addEventListener("input", function () { touched = true; c.style.setProperty("--pos", range.value + "%"); });
      range.addEventListener("pointerdown", function () { touched = true; });
      // a little self-demo the first time it scrolls into view
      if (reduce || !("IntersectionObserver" in window)) return;
      var io = new IntersectionObserver(function (en) {
        if (!en[0].isIntersecting) return;
        io.disconnect();
        var start = null;
        requestAnimationFrame(function step(ts) {
          if (start === null) start = ts;
          var p = Math.min(1, (ts - start) / 1800);
          var v = 50 + Math.sin(p * Math.PI * 2) * 30 * (1 - p * 0.3);
          if (touched) return;
          range.value = v; c.style.setProperty("--pos", v + "%");
          if (p < 1) requestAnimationFrame(step);
        });
      }, { threshold: 0.6 });
      io.observe(c);
    });
  }

  /* ───────── contact form → WhatsApp / email ───────── */
  function initForm() {
    var form = $("#briefForm");
    function compose() {
      var f = new FormData(form), lines = [t("wa.form.intro"), ""];
      var sector = f.get("sector");
      var sectorLabel = sector ? t(sector === "events" ? "sec.eventsLong" : "sec." + sector) : "";
      [["wa.form.name", f.get("name")], ["wa.form.business", f.get("business")],
       ["wa.form.type", sectorLabel], ["wa.form.details", f.get("message")]].forEach(function (p) {
        var v = (p[1] || "").toString().trim();
        if (v) lines.push(t(p[0]) + ": " + v);
      });
      return lines.join("\n");
    }
    function valid() {
      var name = form.elements.name, field = name.closest(".field");
      field.classList.remove("is-bad");
      if (name.value.trim()) return true;
      void field.offsetWidth; field.classList.add("is-bad");
      name.focus();
      return false;
    }
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!valid()) return;
      window.open(waLink(compose()), "_blank", "noopener");
    });
    $("#formMail").addEventListener("click", function (e) {
      e.preventDefault();
      location.href = "mailto:" + window.SITE.email + "?subject=" + encodeURIComponent(t("mail.subject")) +
        "&body=" + encodeURIComponent(compose());
    });
    // tiles in "Services" pre-select the matching pill in the form
    $$(".tile[data-sector]").forEach(function (tile) {
      tile.addEventListener("click", function () {
        var r = form.querySelector('input[value="' + tile.dataset.sector + '"]');
        if (r) r.checked = true;
      });
    });
  }

  /* ───────── boot ───────── */
  buildBook();
  var saved = null;
  try { saved = localStorage.getItem("ueh-lang"); } catch (e) {}
  var fromUrl = /[?&]lang=(ar|en)/.exec(location.search);
  setLang(fromUrl ? fromUrl[1] : saved || "en", false);
  initNav();
  initReveal();
  initScroll();
  initCompare();
  initLightbox();
  initForm();
  $("#year").textContent = new Date().getFullYear();

  var rz;
  window.addEventListener("resize", function () { clearTimeout(rz); rz = setTimeout(buildMarquees, 250); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(buildMarquees);
})();
