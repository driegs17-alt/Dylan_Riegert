// Product pages: the street on the poster builds itself on load (same seed as the print,
// so the last frame matches it exactly). The replay button runs it again.
(function () {
  "use strict";
  var btn = document.querySelector("[data-replay]");
  var field = document.getElementById("street-sketch");
  if (!btn || !field) return;
  field.addEventListener("street:drawn", function () { field.classList.add("is-ready"); });
  field.addEventListener("street:start", function () { field.classList.add("is-ready"); });
  btn.addEventListener("click", function () { if (window.Facades) window.Facades.build(2800); });
})();

// Loupe: on a mouse or trackpad, hovering the poster shows the print up close,
// from a 2000 px copy that only loads the first time.
(function () {
  "use strict";
  var stage = document.querySelector("[data-loupe]");
  if (!stage || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
  var src = stage.getAttribute("data-loupe"), lens = null, ready = false;
  function make() {
    lens = document.createElement("div");
    lens.className = "loupe";
    lens.setAttribute("aria-hidden", "true");
    stage.appendChild(lens);
    var img = new Image();
    img.onload = function () { ready = true; lens.style.backgroundImage = "url(" + src + ")"; };
    img.src = src;
  }
  stage.addEventListener("pointerenter", function () { if (!lens) make(); stage.classList.add("is-looking"); });
  stage.addEventListener("pointerleave", function () { stage.classList.remove("is-looking"); });
  stage.addEventListener("pointermove", function (e) {
    if (!lens) return;
    var r = stage.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top, z = 2.8;
    lens.style.transform = "translate(" + (x - 110) + "px," + (y - 110) + "px)";
    lens.style.backgroundSize = r.width * z + "px " + r.height * z + "px";
    lens.style.backgroundPosition = (110 - x * z) + "px " + (110 - y * z) + "px";
    lens.classList.toggle("is-loading", !ready);
  });
})();
