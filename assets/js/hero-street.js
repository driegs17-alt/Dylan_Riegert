// Home page hero: the live FAÇADES street as a small poster.
// Cycles through the six cities until the visitor clicks, then hands over control.
(function () {
  "use strict";
  var card = document.querySelector("[data-hero-card]");
  var host = document.getElementById("street-sketch");
  if (!card || !host) return;

  var ORDER = ["charleston", "amsterdam", "lisbon", "paris", "havana", "jaipur"];
  var q = function (sel) { return card.querySelector(sel); };
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var timer = null, i = 0;

  function update(e) {
    var d = e.detail;
    var fallback = q(".hero-card-fallback");
    if (fallback) fallback.remove();
    card.style.setProperty("--sky", d.sky);
    q("[data-hc-city]").textContent = d.name;
    q("[data-hc-no]").textContent = "No. " + d.no + " / 06";
    q("[data-hc-coords]").textContent = d.coords;
    q("[data-hc-swatches]").innerHTML = d.palette.map(function (c) { return '<li style="--c:' + c[1] + '"></li>'; }).join("");
    card.classList.remove("is-swapping"); void card.offsetWidth; card.classList.add("is-swapping");
  }
  host.addEventListener("street:start", update);
  host.addEventListener("street:drawn", function (e) { if (q("[data-hc-city]").textContent !== e.detail.name) update(e); });

  function next() {
    if (!window.Facades) return;
    i = (i + 1) % ORDER.length;
    window.Facades.city(ORDER[i], 2400);
  }
  function stopAuto() { if (timer) { clearInterval(timer); timer = null; } }
  function startAuto() { if (!reduced && !timer) timer = setInterval(next, 5600); }

  // Click the street or the button: new street in the current city, and stop cycling.
  function shuffle() { stopAuto(); if (window.Facades) window.Facades.shuffle(2200); }
  host.addEventListener("click", shuffle);
  var btn = q("[data-hc-new]");
  if (btn) btn.addEventListener("click", shuffle);

  // Only cycle while the hero is on screen.
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { en.isIntersecting ? startAuto() : stopAuto(); });
    }).observe(card);
  } else { startAuto(); }
  card.addEventListener("mouseenter", stopAuto, { once: true });
})();
