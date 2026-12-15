// Handouts page (funde.md): a click on a picture opens it large in a dialog.
(function () {
  var d = document.getElementById("hf-gross");
  if (!d || !d.showModal) return;
  var img = d.querySelector("img");
  document.querySelectorAll(".hf-bild").forEach(function (a) {
    a.addEventListener("click", function (e) {
      e.preventDefault();
      img.src = a.getAttribute("href");
      img.alt = a.querySelector("img").alt;
      d.showModal();
    });
  });
  d.addEventListener("click", function () { d.close(); });
})();
