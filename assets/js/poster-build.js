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
