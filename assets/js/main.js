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
