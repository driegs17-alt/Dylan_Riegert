// Controls for the live FAÇADES street on /work/facades/.
// facades-street.js (p5.js) draws into #street-sketch and fires "street:drawn".
(function () {
  "use strict";
  var host = document.getElementById("street-sketch");
  if (!host) return;
  var readout = document.querySelector("[data-street-readout]");
  var buttons = document.querySelectorAll(".city-switch [data-city]");

  function update(e) {
    host.classList.remove("is-loading");
    if (readout) readout.textContent = e.detail.name + " · seed " + e.detail.seed;
    buttons.forEach(function (b) { b.setAttribute("aria-pressed", String(b.dataset.city === e.detail.city)); });
  }
  host.addEventListener("street:start", update);
  host.addEventListener("street:drawn", update);
  buttons.forEach(function (b) {
    b.addEventListener("click", function () { if (window.Facades) window.Facades.city(b.dataset.city, 2400); });
  });
  var again = document.querySelector("[data-street-new]");
  if (again) again.addEventListener("click", function () { if (window.Facades) window.Facades.shuffle(2200); });
  host.addEventListener("click", function () { if (window.Facades) window.Facades.shuffle(2200); });
})();
