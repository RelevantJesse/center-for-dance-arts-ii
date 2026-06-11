// Gallery: renders elegant SVG placeholder artwork until studio
// photography is added. Swap each entry's `art` for an <img> when
// real photos are available.
(function () {
  var pieces = [
    { caption: "First position, first light", a: "#e9d3ca", b: "#f3e7e0", line: "#9c6b58" },
    { caption: "Grand jeté rehearsal", a: "#ddc4b6", b: "#f0e2db", line: "#b08d57" },
    { caption: "Pointe class, studio two", a: "#e4cdc3", b: "#faf6f1", line: "#9c6b58" },
    { caption: "Spring recital, act one", a: "#d8bfae", b: "#efdfd6", line: "#8a5a48" },
    { caption: "At the barre", a: "#ecd9d1", b: "#f8efe9", line: "#b08d57" },
    { caption: "Contemporary ensemble", a: "#d4b9ab", b: "#ecdcd2", line: "#9c6b58" },
    { caption: "The Nutcracker, snow scene", a: "#e7d6cd", b: "#f6ece5", line: "#8a5a48" },
    { caption: "Adagio in afternoon light", a: "#e0c8bb", b: "#f2e4dc", line: "#b08d57" },
    { caption: "Curtain call", a: "#d9c0b2", b: "#eedfd6", line: "#9c6b58" }
  ];

  function art(piece, index) {
    var id = "g" + index;
    var cx = 150 + (index % 3) * 25;
    var cy = 150 + (index % 4) * 18;
    return (
      '<svg viewBox="0 0 300 400" preserveAspectRatio="xMidYMid slice" role="img" aria-label="' + piece.caption + '">' +
      '<defs><linearGradient id="' + id + '" x1="0" y1="0" x2="1" y2="1">' +
      '<stop offset="0%" stop-color="' + piece.b + '"/>' +
      '<stop offset="100%" stop-color="' + piece.a + '"/>' +
      "</linearGradient></defs>" +
      '<rect width="300" height="400" fill="url(#' + id + ')"/>' +
      '<circle cx="' + cx + '" cy="' + cy + '" r="85" fill="none" stroke="' + piece.line + '" stroke-width="1" opacity="0.55"/>' +
      '<circle cx="' + cx + '" cy="' + cy + '" r="105" fill="none" stroke="' + piece.line + '" stroke-width="0.5" opacity="0.3"/>' +
      '<path d="M40 ' + (320 - (index % 3) * 20) + " Q150 " + (220 + (index % 4) * 10) + " 260 " + (330 - (index % 2) * 30) + '" fill="none" stroke="' + piece.line + '" stroke-width="1.2" opacity="0.45"/>' +
      '<path d="M60 360 Q150 280 240 365" fill="none" stroke="' + piece.line + '" stroke-width="0.8" opacity="0.25"/>' +
      "</svg>"
    );
  }

  var grid = document.getElementById("galleryGrid");
  var lightbox = document.getElementById("lightbox");
  var lightboxContent = document.getElementById("lightboxContent");
  var lightboxClose = document.getElementById("lightboxClose");
  if (!grid) return;

  pieces.forEach(function (piece, i) {
    var item = document.createElement("figure");
    item.className = "gallery-item";
    item.innerHTML = art(piece, i) + '<figcaption class="gallery-caption">' + piece.caption + "</figcaption>";
    item.addEventListener("click", function () {
      lightboxContent.innerHTML =
        art(piece, "lb" + i) + '<p class="lightbox-caption">' + piece.caption + "</p>";
      lightbox.classList.add("open");
    });
    grid.appendChild(item);
  });

  function close() { lightbox.classList.remove("open"); }
  lightboxClose.addEventListener("click", close);
  lightbox.addEventListener("click", function (e) { if (e.target === lightbox) close(); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") close(); });
})();
