/* ═══════════════════════════════════════════════════════════
   Zay — the fitting-room avatar.
   Moving the pointer across the stage scrubs through LOOKS.
   Each look = a set of colours + which garment parts are "on".
   To add a look: copy one entry in LOOKS and point `sketch`
   at a file in assets/img (sk-XXX.webp).
   ═══════════════════════════════════════════════════════════ */
(function () {
  "use strict";

  var GREEN = "#3E6A4A", GREEN_D = "#2C4D36", CREAM = "#F3E6CB", CREAM_D = "#E2CFA6";
  var NAVY = "#1F3A6E", NAVY_D = "#162A52", ROPE = "#D2C3A1", WHITE = "#FFFFFF";

  var LOOKS = [
    {
      id: "rafa-crew", sketch: "404", stage: "#2146FF", swatch: [GREEN, CREAM],
      sleeve: 62,
      parts: ["mandarin", "bib", "cap"],
      vars: { top: CREAM, sleeve: CREAM, cuff: CREAM_D, collar: GREEN, pants: GREEN, shoe: "#C9C8A8",
              apron: GREEN, trim: CREAM, "apron-line": GREEN_D, hat: CREAM, band: GREEN },
      en: { tab: "Crew", project: "Rafa restaurant", name: "Floor crew", say: "Apron on — ready to serve!",
            pieces: ["Mandarin-collar shirt", "Bib apron with embroidered trim", "Tailored trousers", "Matching cap"] },
      ar: { tab: "طاقم", project: "مطعم رافا", name: "طاقم الصالة", say: "المريلة جاهزة… وأنا في الخدمة!",
            pieces: ["قميص بياقة ماندرين", "مريلة بتطريز جانبي", "بنطلون مفصّل", "قبعة متناسقة"] }
    },
    {
      id: "rafa-chef", sketch: "413", stage: "#FFC42E", swatch: [GREEN, CREAM_D],
      sleeve: 93,
      parts: ["mandarin", "flap", "stripes", "cap", "logo"],
      vars: { top: GREEN, sleeve: GREEN, cuff: CREAM, collar: CREAM, pants: GREEN_D, stripe: "#B9C4A4", shoe: "#D9C9A8",
              flap: CREAM, hat: GREEN, band: GREEN_D, logo: CREAM },
      en: { tab: "Chef", project: "Rafa restaurant", name: "Kitchen chef", say: "Yes, chef!",
            pieces: ["Two-tone asymmetric jacket", "Pinstripe trousers", "Chef cap"] },
      ar: { tab: "شيف", project: "مطعم رافا", name: "شيف المطبخ", say: "حاضر يا شيف!",
            pieces: ["جاكيت بلونين بقصّة مائلة", "بنطلون مقلّم", "قبعة شيف"] }
    },
    {
      id: "rafa-host", sketch: "402", stage: "#FF6A1F", swatch: [GREEN_D, CREAM],
      sleeve: 96,
      parts: ["points", "vest"],
      vars: { top: CREAM, sleeve: CREAM, cuff: CREAM_D, collar: CREAM, pants: GREEN, shoe: "#D9C9A8",
              vest: GREEN, btn: GREEN_D },
      en: { tab: "Host", project: "Rafa restaurant", name: "The host", say: "Welcome! Your table is ready.",
            pieces: ["Tailored waistcoat", "Classic shirt", "Pleated trousers", "Name badge"] },
      ar: { tab: "مضيف", project: "مطعم رافا", name: "المضيف", say: "أهلاً بك! طاولتك جاهزة.",
            pieces: ["صديري مفصّل", "قميص كلاسيكي", "بنطلون بكسرات", "بطاقة اسم"] }
    },
    {
      id: "bah-waiter", sketch: "412", stage: "#FFC42E", swatch: [NAVY, "#F4EAD5"],
      sleeve: 58, ropeY: 0,
      parts: ["points", "bib", "rope", "gingham"],
      vars: { top: "#F4EAD5", sleeve: "#F4EAD5", cuff: NAVY, collar: "#F4EAD5", pants: NAVY, shoe: WHITE,
              apron: NAVY, trim: "#F4EAD5", "apron-line": "#8FA3CF", rope: ROPE },
      en: { tab: "Waiter", project: "Bahriyat restaurant", name: "The waiter", say: "Fresh catch, fresh look!",
            pieces: ["Roll-sleeve shirt", "Navy bib apron", "Rope belt", "Gingham bandana"] },
      ar: { tab: "نادل", project: "مطعم بحريات", name: "النادل", say: "صيد طازج… وإطلالة أطزج!",
            pieces: ["قميص بأكمام مطوية", "مريلة كحلية", "حزام حبل", "باندانا كاروهات"] }
    },
    {
      id: "bah-chef", sketch: "424", stage: "#FF6A1F", swatch: ["#F4EAD5", NAVY],
      sleeve: 74, ropeY: 68,
      parts: ["mandarin", "db", "waist", "rope", "cap"],
      vars: { top: "#F4EAD5", sleeve: "#F4EAD5", cuff: NAVY, collar: NAVY, pants: NAVY, shoe: WHITE,
              apron: NAVY, "apron-line": "#8FA3CF", piping: NAVY, rope: ROPE, hat: "#F4EAD5", band: NAVY },
      en: { tab: "Chef", project: "Bahriyat restaurant", name: "The chef", say: "Order up!",
            pieces: ["Piped chef jacket", "Waist apron", "Rope tie", "Chef hat"] },
      ar: { tab: "شيف", project: "مطعم بحريات", name: "الشيف", say: "الطلب جاهز!",
            pieces: ["جاكيت شيف بحواف كحلية", "مريلة خصر", "رباط حبل", "قبعة شيف"] }
    },
    {
      id: "bah-polo", sketch: "420", stage: "#A9BCFF", swatch: [NAVY, "#F4EAD5"],
      sleeve: 96,
      parts: ["points", "placket", "bandana", "logo"],
      vars: { top: NAVY, sleeve: NAVY_D, cuff: NAVY_D, collar: "#F4EAD5", pants: NAVY, shoe: WHITE,
              bandana: NAVY, logo: "#F4EAD5", placket: NAVY_D },
      en: { tab: "Polo", project: "Bahriyat restaurant", name: "Everyday crew", say: "Quick, comfy and on brand.",
            pieces: ["Contrast-collar polo", "Long under-sleeves", "Bandana cap"] },
      ar: { tab: "بولو", project: "مطعم بحريات", name: "طاقم كل يوم", say: "سريع، مريح، وبهوية واضحة.",
            pieces: ["بولو بياقة مغايرة", "أكمام داخلية طويلة", "باندانا للرأس"] }
    }
  ];

  var INK = "#0F1A45";
  var O = 'stroke="' + INK + '" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"';

  /* stroke-drawn pieces get an ink underlay so they read as outlined */
  function lined(d, cls, w, extra) {
    return '<path d="' + d + '" fill="none" stroke="' + INK + '" stroke-width="' + (w + 5) + '" stroke-linecap="round"/>' +
           '<path data-c class="' + cls + '" d="' + d + '" fill="none" stroke-width="' + w + '" stroke-linecap="round" ' + (extra || "") + '/>';
  }

  function arm(side) {
    var d = side === "l" ? "M136,224 L110,366" : "M264,224 L290,366";
    var hx = side === "l" ? 108 : 292;
    return '<g class="arm-' + side + '">' +
      '<path d="' + d + '" fill="none" stroke="' + INK + '" stroke-width="41" stroke-linecap="round"/>' +
      '<circle cx="' + hx + '" cy="381" r="19.5" fill="' + INK + '"/>' +
      '<path d="' + d + '" fill="none" stroke="var(--skin)" stroke-width="35" stroke-linecap="round"/>' +
      '<circle cx="' + hx + '" cy="381" r="17" fill="var(--skin)"/>' +
      '<path data-c class="cuff s-cuff" pathLength="100" d="' + d + '" fill="none" stroke-width="36" stroke-linecap="round"/>' +
      '<path data-c class="sleeve s-sleeve" pathLength="100" d="' + d + '" fill="none" stroke-width="36" stroke-linecap="round"/>' +
      '</g>';
  }

  var SVG =
  '<svg class="zay" viewBox="0 0 400 620" role="img" aria-label="Zay">' +
    '<defs>' +
      '<pattern id="zayGingham" width="18" height="18" patternUnits="userSpaceOnUse" patternTransform="rotate(12)">' +
        '<rect width="18" height="18" fill="#F4EAD5"/><rect width="9" height="18" fill="#1F3A6E" opacity=".5"/><rect width="18" height="9" fill="#1F3A6E" opacity=".5"/>' +
      '</pattern>' +
    '</defs>' +
    '<ellipse class="shadow" cx="200" cy="598" rx="116" ry="13" fill="' + INK + '" opacity=".2"/>' +
    '<g class="body">' +
      arm("l") + arm("r") +

      /* legs + shoes */
      '<path data-c class="c-shoe" ' + O + ' d="M138,584 Q138,560 160,557 H190 Q198,557 198,565 V584 Q198,591 191,591 H145 Q138,591 138,584 Z"/>' +
      '<path data-c class="c-shoe" ' + O + ' d="M262,584 Q262,560 240,557 H210 Q202,557 202,565 V584 Q202,591 209,591 H255 Q262,591 262,584 Z"/>' +
      '<path data-c class="c-pants" ' + O + ' d="M144,372 H256 L253,560 Q253,566 247,566 H211 Q205,566 205,560 L203,436 H197 L195,560 Q195,566 189,566 H153 Q147,566 147,560 Z"/>' +
      '<g class="part" data-part="stripes"><path data-c class="s-stripe" fill="none" stroke-width="2.5" stroke-linecap="round" d="M159,410 V560 M171,410 V560 M183,410 V560 M217,410 V560 M229,410 V560 M241,410 V560"/></g>' +

      /* torso */
      '<path data-c class="c-top" ' + O + ' d="M128,214 Q128,196 150,194 H250 Q272,196 272,214 L264,392 Q264,400 254,400 H146 Q136,400 136,392 Z"/>' +

      /* chef jacket: diagonal two-tone flap */
      '<g class="part" data-part="flap"><path data-c class="c-flap" ' + O + ' d="M150,194 H226 L134,354 L128,214 Q128,196 150,194 Z"/></g>' +

      /* chef jacket: double-breasted piping + buttons + emblem */
      '<g class="part" data-part="db">' +
        '<path data-c class="s-piping" fill="none" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" d="M216,200 Q214,238 178,248 L176,398"/>' +
        '<circle cx="190" cy="274" r="4.500" fill="#8A5A3B"/><circle cx="190" cy="308" r="4.500" fill="#8A5A3B"/><circle cx="190" cy="342" r="4.500" fill="#8A5A3B"/>' +
        '<g transform="translate(238,256)"><path d="M0,-13 L5,-5 L13,0 L5,5 L0,13 L-5,5 L-13,0 L-5,-5 Z" fill="#1F3A6E"/><path d="M-9,-9 L9,9 M9,-9 L-9,9" stroke="#8E2B4A" stroke-width="4" stroke-linecap="round"/><circle r="3" fill="#F4EAD5"/></g>' +
      '</g>' +

      /* waistcoat */
      '<g class="part" data-part="vest">' +
        '<path data-c class="c-vest" ' + O + ' d="M148,196 L184,194 L200,304 L216,194 L252,196 Q268,200 268,216 L264,392 Q264,400 254,400 H214 L200,414 L186,400 H146 Q136,400 136,392 L132,216 Q132,200 148,196 Z"/>' +
        '<circle data-c class="c-btn" cx="200" cy="322" r="4"/><circle data-c class="c-btn" cx="200" cy="346" r="4"/><circle data-c class="c-btn" cx="200" cy="370" r="4"/><circle data-c class="c-btn" cx="200" cy="394" r="4"/>' +
        '<rect x="222" y="250" width="30" height="14" rx="3" fill="#F3E6CB" stroke="' + INK + '" stroke-width="2"/>' +
        '<path d="M228,257 H246" stroke="' + INK + '" stroke-width="2" stroke-linecap="round" opacity=".6"/>' +
      '</g>' +

      /* polo placket */
      '<g class="part" data-part="placket">' +
        '<rect x="192" y="204" width="16" height="48" rx="5" fill="var(--placket)" stroke="' + INK + '" stroke-width="2.5"/>' +
        '<circle cx="200" cy="222" r="3" fill="#F4EAD5"/><circle cx="200" cy="238" r="3" fill="#F4EAD5"/>' +
      '</g>' +

      /* small chest logo */
      '<g class="part" data-part="logo"><path data-c class="s-logo" fill="none" stroke-width="3.500" stroke-linecap="round" d="M226,250 q6,-11 12,0 t12,0"/></g>' +

      /* neck + collars */
      '<path d="M184,166 H216 V198 Q200,213 184,198 Z" fill="var(--skin-d)" ' + O + '/>' +
      '<g class="part" data-part="mandarin"><path data-c class="c-collar" ' + O + ' d="M177,191 Q200,206 223,191 L225,206 Q200,223 175,206 Z"/></g>' +
      '<g class="part" data-part="points">' +
        '<path data-c class="c-collar" ' + O + ' d="M183,189 L200,207 L181,224 L172,198 Z"/>' +
        '<path data-c class="c-collar" ' + O + ' d="M217,189 L200,207 L219,224 L228,198 Z"/>' +
      '</g>' +

      /* waist apron */
      '<g class="part" data-part="waist">' +
        '<path data-c class="c-apron" ' + O + ' d="M133,388 H267 L271,504 Q271,512 263,512 H137 Q129,512 129,504 Z"/>' +
        '<rect data-c class="s-line" x="146" y="418" width="42" height="50" rx="6" fill="rgba(255,255,255,.12)" stroke-width="2.500"/>' +
        '<path data-c class="s-line" fill="none" stroke-width="1.500" d="M152,430 L182,460 M152,444 L170,462 M164,424 L184,444 M182,430 L152,460 M170,424 L150,444 M184,444 L166,462" opacity=".7"/>' +
      '</g>' +

      /* bib apron */
      '<g class="part" data-part="bib">' +
        lined("M179,202 L171,240 M221,202 L229,240", "s-apron", 8) +
        '<path data-c class="c-apron" ' + O + ' d="M166,236 H234 L240,306 L268,318 L270,470 Q270,480 260,480 H140 Q130,480 130,470 L132,318 L160,306 Z"/>' +
        '<path data-c class="s-trim" fill="none" stroke-width="3.500" stroke-linecap="round" d="M160,314 H240"/>' +
        '<path data-c class="s-trim" fill="none" stroke-width="3.500" stroke-linecap="round" d="M186,274 q7,-12 14,0 t14,0"/>' +
        '<path data-c class="s-line" fill="rgba(0,0,0,.14)" stroke-width="2.500" stroke-linejoin="round" d="M178,366 L246,356 V412 Q246,420 238,420 H186 Q178,420 178,412 Z"/>' +
        '<rect data-c class="c-trim" x="150" y="350" width="11" height="78" rx="3" opacity=".95"/>' +
        '<path d="M155.500,356 V422" stroke="#8E2B4A" stroke-width="3" stroke-dasharray="3 5" stroke-linecap="round" opacity=".75"/>' +
        '<path d="M200,448 V480" stroke="' + INK + '" stroke-width="2.500" stroke-linecap="round" opacity=".55"/>' +
      '</g>' +

      /* rope belt */
      '<g class="part rope" data-part="rope">' +
        lined("M131,320 Q200,333 269,320", "s-rope", 6) +
        lined("M190,330 Q183,360 188,392 M197,330 Q206,356 203,382", "s-rope", 4) +
        '<circle data-c class="c-rope" cx="193" cy="327" r="7" ' + O + '/>' +
      '</g>' +

      /* head */
      '<g class="head">' +
        '<circle cx="141" cy="134" r="11" fill="var(--skin)" ' + O + '/><circle cx="259" cy="134" r="11" fill="var(--skin)" ' + O + '/>' +
        '<ellipse cx="200" cy="124" rx="60" ry="62" fill="var(--skin)" ' + O + '/>' +
        '<path d="M141,122 Q132,52 200,50 Q268,52 259,122 Q254,92 228,86 Q204,100 168,88 Q147,96 141,122 Z" fill="var(--hair)" ' + O + '/>' +
        '<circle cx="158" cy="156" r="10" fill="#FF7A8A" opacity=".5"/><circle cx="242" cy="156" r="10" fill="#FF7A8A" opacity=".5"/>' +
        '<path d="M165,114 Q177,107 189,114 M211,114 Q223,107 235,114" fill="none" stroke="var(--hair)" stroke-width="4.500" stroke-linecap="round"/>' +
        '<g class="eyes">' +
          '<ellipse cx="177" cy="134" rx="11" ry="13" fill="#fff" stroke="' + INK + '" stroke-width="2.500"/>' +
          '<ellipse cx="223" cy="134" rx="11" ry="13" fill="#fff" stroke="' + INK + '" stroke-width="2.500"/>' +
          '<g class="pupils"><circle cx="177" cy="135" r="6" fill="' + INK + '"/><circle cx="223" cy="135" r="6" fill="' + INK + '"/>' +
          '<circle cx="179" cy="132" r="2" fill="#fff"/><circle cx="225" cy="132" r="2" fill="#fff"/></g>' +
        '</g>' +
        '<path class="smile" d="M184,158 Q200,174 216,158" fill="none" stroke="#5A2A16" stroke-width="4.500" stroke-linecap="round"/>' +
        '<path class="smile-open" d="M183,157 Q200,182 217,157 Z" fill="#5A2A16" stroke="#5A2A16" stroke-width="4" stroke-linejoin="round"/>' +

        /* cap / chef hat */
        '<g class="part part--hat" data-part="cap">' +
          '<path data-c class="c-hat" ' + O + ' d="M143,104 Q138,38 200,36 Q262,38 257,104 Z"/>' +
          '<path data-c class="c-band" ' + O + ' d="M139,86 H261 V108 Q200,96 139,108 Z"/>' +
        '</g>' +
        /* solid bandana */
        '<g class="part part--hat" data-part="bandana">' +
          '<path fill="var(--bandana)" ' + O + ' d="M256,96 L292,80 L284,104 Z"/><path fill="var(--bandana)" ' + O + ' d="M256,100 L292,120 L268,122 Z"/>' +
          '<path fill="var(--bandana)" ' + O + ' d="M140,110 Q132,40 200,38 Q268,40 260,110 Q200,86 140,110 Z"/>' +
        '</g>' +
        /* gingham bandana */
        '<g class="part part--hat" data-part="gingham">' +
          '<path fill="url(#zayGingham)" ' + O + ' d="M256,96 L292,80 L284,104 Z"/><path fill="url(#zayGingham)" ' + O + ' d="M256,100 L292,120 L268,122 Z"/>' +
          '<path fill="url(#zayGingham)" ' + O + ' d="M140,110 Q132,40 200,38 Q268,40 260,110 Q200,86 140,110 Z"/>' +
        '</g>' +
      '</g>' +
    '</g>' +
  '</svg>';

  /* ───────── wiring ───────── */
  var stage = document.getElementById("stage");
  if (!stage) return;

  var mount = document.getElementById("avatar");
  mount.innerHTML = SVG;
  var svg = mount.querySelector("svg");
  var parts = [].slice.call(svg.querySelectorAll("[data-part]"));
  var sleeves = [].slice.call(svg.querySelectorAll(".sleeve"));
  var cuffs = [].slice.call(svg.querySelectorAll(".cuff"));
  var pupils = svg.querySelector(".pupils");

  var rail = document.getElementById("rail");
  var bubble = document.getElementById("bubble");
  var num = document.getElementById("stageNum");
  var scan = document.getElementById("stageScan");
  var fx = document.getElementById("stageFx");
  var paper = document.getElementById("lookPaper");
  var img = document.getElementById("lookImg");
  var elProject = document.getElementById("lookProject");
  var elName = document.getElementById("lookName");
  var elPieces = document.getElementById("lookPieces");
  var cta = document.getElementById("lookCta");

  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var current = -1, greeted = false, lastTouch = 0, inView = false;
  var SPARK_COLORS = ["#FFC42E", "#FF6A1F", "#2146FF", "#FFFFFF"];

  function lang() { return document.documentElement.lang === "ar" ? "ar" : "en"; }
  function t(key) { var d = window.I18N[lang()]; return (d && d[key]) || window.I18N.en[key] || key; }

  LOOKS.forEach(function (L, i) {
    var b = document.createElement("button");
    b.type = "button"; b.className = "rail__btn"; b.setAttribute("role", "tab");
    b.style.setProperty("--a", L.swatch[0]); b.style.setProperty("--b", L.swatch[1]);
    b.innerHTML = '<span class="rail__sw"></span><span class="rail__lbl"></span>';
    b.addEventListener("click", function () { touch(); go(i); });
    rail.appendChild(b);
    new Image().src = "assets/img/sk-" + L.sketch + ".webp";
  });
  var tabs = [].slice.call(rail.children);

  function retrigger(el, cls) { el.classList.remove(cls); void el.getBoundingClientRect(); el.classList.add(cls); }
  svg.addEventListener("animationend", function (e) {
    if (e.animationName === "swap") svg.classList.remove("swap");
    if (e.animationName === "wave") svg.classList.remove("wave");
  });

  function sparkle() {
    if (reduce) return;
    for (var i = 0; i < 12; i++) {
      var s = document.createElement("span");
      var ang = (i / 12) * Math.PI * 2 + Math.random() * .5;
      var dist = 130 + Math.random() * 120;
      s.className = "spark";
      s.style.setProperty("--dx", Math.cos(ang) * dist + "px");
      s.style.setProperty("--dy", Math.sin(ang) * dist * 1.15 + "px");
      s.style.setProperty("--s", 12 + Math.random() * 18 + "px");
      s.style.setProperty("--c", SPARK_COLORS[i % SPARK_COLORS.length]);
      fx.appendChild(s);
      (function (n) { setTimeout(function () { n.remove(); }, 950); })(s);
    }
  }

  function renderText() {
    var L = LOOKS[current], tx = L[lang()];
    tabs.forEach(function (b, i) {
      var x = LOOKS[i][lang()];
      b.querySelector(".rail__lbl").textContent = x.tab;
      b.setAttribute("aria-label", x.project + " — " + x.name);
    });
    elProject.textContent = tx.project;
    elName.textContent = tx.name;
    elPieces.innerHTML = tx.pieces.map(function (p, i) { return '<li style="--i:' + i + '">' + p + "</li>"; }).join("");
    img.alt = tx.project + " — " + tx.name;
    bubble.textContent = greeted ? tx.say : t("fit.hello");
    cta.href = "https://wa.me/" + window.SITE.whatsapp + "?text=" +
      encodeURIComponent(t("wa.look").replace("{look}", tx.project + " — " + tx.name));
  }

  function go(i, quiet) {
    i = (i + LOOKS.length) % LOOKS.length;
    if (i === current) return;
    var first = current === -1;
    current = i;
    var L = LOOKS[i];

    Object.keys(L.vars).forEach(function (k) { svg.style.setProperty("--" + k, L.vars[k]); });
    parts.forEach(function (p) { p.classList.toggle("on", L.parts.indexOf(p.dataset.part) > -1); });
    sleeves.forEach(function (s) { s.style.strokeDasharray = L.sleeve + " 300"; });
    cuffs.forEach(function (c) { c.style.strokeDasharray = Math.min(100, L.sleeve + 7) + " 300"; });
    svg.style.setProperty("--rope-y", (L.ropeY || 0) + "px");

    stage.style.setProperty("--stage", L.stage);
    stage.dataset.shape = i % 3;
    num.textContent = (i < 9 ? "0" : "") + (i + 1);
    tabs.forEach(function (b, n) { b.classList.toggle("is-active", n === i); b.setAttribute("aria-selected", n === i); });

    if (!first && !quiet) greeted = true;
    img.src = "assets/img/sk-" + L.sketch + ".webp";
    renderText();

    if (!first) {
      retrigger(svg, "swap");
      if (greeted) retrigger(bubble, "pop");
      retrigger(paper, "flip");
      if (!quiet) sparkle();
    }
  }

  function touch() { lastTouch = Date.now(); stage.classList.add("is-used"); }

  /* scrub: pointer x across the stage picks the look */
  function scrub(e) {
    var r = stage.getBoundingClientRect();
    var x = Math.max(0, Math.min(r.width - 1, e.clientX - r.left));
    scan.style.setProperty("--x", x + "px");
    var i = Math.floor((x / r.width) * LOOKS.length);
    if (i !== current) { touch(); go(i); }
  }
  stage.addEventListener("pointermove", function (e) {
    if (e.target.closest && e.target.closest(".stage__arrow")) return;
    stage.classList.add("is-scrubbing");
    scrub(e);
  });
  stage.addEventListener("pointerdown", function (e) {
    if (e.target.closest && e.target.closest(".stage__arrow")) return;
    scrub(e);
  });
  stage.addEventListener("pointerleave", function () { stage.classList.remove("is-scrubbing"); });
  stage.addEventListener("pointerenter", function () { if (!reduce) retrigger(svg, "wave"); });

  document.getElementById("lookPrev").addEventListener("click", function () { touch(); go(current - 1); });
  document.getElementById("lookNext").addEventListener("click", function () { touch(); go(current + 1); });
  stage.addEventListener("keydown", function (e) {
    if (e.key === "ArrowRight") { touch(); go(current + 1); e.preventDefault(); }
    if (e.key === "ArrowLeft") { touch(); go(current - 1); e.preventDefault(); }
  });

  /* eyes follow the pointer anywhere on the page */
  window.addEventListener("pointermove", function (e) {
    if (!inView) return;
    var r = svg.getBoundingClientRect();
    var cx = r.left + r.width * 0.5, cy = r.top + r.height * (134 / 620);
    var dx = e.clientX - cx, dy = e.clientY - cy;
    var d = Math.sqrt(dx * dx + dy * dy) || 1;
    var k = Math.min(1, d / 160);
    pupils.style.transform = "translate(" + (dx / d) * 4.5 * k + "px," + (dy / d) * 5 * k + "px)";
  }, { passive: true });

  /* gentle auto-play until someone interacts (and again after a quiet spell) */
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(function (en) {
      inView = en[0].isIntersecting;
      if (inView && !stage.dataset.waved && !reduce) { stage.dataset.waved = "1"; retrigger(svg, "wave"); }
    }, { threshold: 0.35 }).observe(stage);
  } else { inView = true; }

  setInterval(function () {
    if (reduce || !inView || document.hidden) return;
    if (Date.now() - lastTouch < 9000) return;
    go(current + 1, true);
  }, 3200);

  go(0);
  window.Zay = { refresh: renderText, go: go, looks: LOOKS };
})();
