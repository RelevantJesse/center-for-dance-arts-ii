// Schedule page: renders the weekly class list grouped by day,
// with style filter chips.
(function () {
  var filtersEl = document.getElementById("scheduleFilters");
  var listEl = document.getElementById("scheduleList");
  if (!filtersEl || !listEl) return;

  var styles = ["All"].concat(
    CDA_CLASSES.map(function (c) { return c.style; })
      .filter(function (s, i, arr) { return arr.indexOf(s) === i; })
  );
  var activeStyle = "All";

  function renderFilters() {
    filtersEl.innerHTML = "";
    styles.forEach(function (style) {
      var chip = document.createElement("button");
      chip.className = "chip" + (style === activeStyle ? " active" : "");
      chip.textContent = style;
      chip.addEventListener("click", function () {
        activeStyle = style;
        renderFilters();
        renderList();
      });
      filtersEl.appendChild(chip);
    });
  }

  function renderList() {
    listEl.innerHTML = "";
    CDA_DAY_ORDER.forEach(function (day) {
      var classes = CDA_CLASSES.filter(function (c) {
        return c.day === day && (activeStyle === "All" || c.style === activeStyle);
      });
      if (!classes.length) return;

      var block = document.createElement("div");
      block.className = "day-block";
      var heading = document.createElement("h3");
      heading.textContent = day;
      block.appendChild(heading);

      classes.forEach(function (c) {
        var row = document.createElement("div");
        row.className = "class-row";
        row.innerHTML =
          '<span class="time">' + c.time + "</span>" +
          '<span class="name">' + c.name + " &middot; " + c.duration + "</span>" +
          '<span class="teacher">' + c.teacher + "</span>" +
          '<span class="ages">' + c.ages + "</span>";
        block.appendChild(row);
      });

      listEl.appendChild(block);
    });

    if (!listEl.children.length) {
      listEl.innerHTML = '<p class="center muted">No classes match this filter.</p>';
    }
  }

  renderFilters();
  renderList();
})();
