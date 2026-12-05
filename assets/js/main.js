// Site-wide behaviour: scroll reveals, hand-drawn scribbles, copy-to-clipboard.
(function () {
  "use strict";

  // Fade sections in (and draw their scribbles) as they scroll into view.
  // Elements marked .reveal or .scribble. Without JS or with reduced motion they simply show.
  var els = document.querySelectorAll(".reveal, .scribble");
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!("IntersectionObserver" in window) || reduced) {
    els.forEach(function (el) { el.classList.add("is-in"); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px" });
    els.forEach(function (el) { io.observe(el); });
  }

  // <button data-copy="text">: copy text and confirm in the button itself.
  document.addEventListener("click", function (e) {
    var btn = e.target.closest("[data-copy]");
    if (!btn || !navigator.clipboard) return;
    navigator.clipboard.writeText(btn.getAttribute("data-copy")).then(function () {
      var label = btn.textContent;
      btn.textContent = "Copied";
      setTimeout(function () { btn.textContent = label; }, 1600);
    });
  });
})();

// Sticky header: solid once the page scrolls, hidden while scrolling down.
(function () {
  "use strict";
  var header = document.querySelector("[data-header]");
  if (!header) return;
  var last = window.scrollY, ticking = false;
  function update() {
    var y = window.scrollY;
    header.classList.toggle("is-scrolled", y > 8);
    var cartOpen = document.querySelector(".cart.is-open");
    header.classList.toggle("is-hidden", !cartOpen && y > 240 && y > last + 2);
    if (y < last - 2) header.classList.remove("is-hidden");
    last = y; ticking = false;
  }
  window.addEventListener("scroll", function () { if (!ticking) { requestAnimationFrame(update); ticking = true; } }, { passive: true });
  header.addEventListener("focusin", function () { header.classList.remove("is-hidden"); });
  update();
})();

// Work index: a preview image follows the cursor over each project row.
(function () {
  "use strict";
  var list = document.querySelector("[data-work-index]");
  var box = document.querySelector("[data-work-preview]");
  if (!list || !box || !window.matchMedia("(hover: hover)").matches) return;
  var img = box.querySelector("img");
  var x = 0, y = 0, cx = 0, cy = 0, raf = null;
  function follow() {
    cx += (x - cx) * 0.18; cy += (y - cy) * 0.18;
    box.style.left = cx + "px"; box.style.top = cy + "px";
    raf = box.classList.contains("is-on") ? requestAnimationFrame(follow) : null;
  }
  list.querySelectorAll("a[data-preview]").forEach(function (a) {
    a.addEventListener("mouseenter", function (e) {
      img.src = a.dataset.preview;
      box.style.setProperty("--tint", a.style.getPropertyValue("--tint"));
      if (!box.classList.contains("is-on")) { cx = e.clientX + 180; cy = e.clientY; }
      box.classList.add("is-on");
      if (!raf) raf = requestAnimationFrame(follow);
    });
    a.addEventListener("mouseleave", function () { box.classList.remove("is-on"); });
  });
  list.addEventListener("mousemove", function (e) { x = e.clientX + 180; y = e.clientY; });
})();

// Product pages: a buy bar slides up on phones once the main button is off screen.
(function () {
  "use strict";
  var bar = document.querySelector("[data-buy-bar]");
  var form = document.querySelector("form[data-add-to-cart]");
  if (!bar || !form || !("IntersectionObserver" in window)) return;
  var btn = form.querySelector("button[type=submit]");
  new IntersectionObserver(function (entries) {
    bar.classList.toggle("is-on", !entries[0].isIntersecting && entries[0].boundingClientRect.top < 0);
  }).observe(btn);
  bar.querySelector("[data-buy-bar-add]").addEventListener("click", function () { btn.click(); });
})();

// Before / after sliders
document.querySelectorAll("[data-compare]").forEach(function (el) {
  var input = el.querySelector("input");
  if (!input) return;
  var set = function () { el.style.setProperty("--pos", input.value + "%"); };
  input.addEventListener("input", set); set();
});
