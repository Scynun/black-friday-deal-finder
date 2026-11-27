// Friday Ledger — the deal finder itself. No network calls: every deal comes
// from data.js, and every filter runs on the page. Routes are hash routes so
// the site works from plain static files:
//   #/            all deals
//   #/cat/<name>  one category
//   #/deal/<id>   one deal, with its evidence and sources

(function () {
  "use strict";

  var DEALS = window.DEALS || [];
  var META = window.META || {};
  var SIGNALS = {
    "new-low": "NEW LOW",
    real: "REAL DEAL",
    routine: "ROUTINE",
    trap: "TRAP"
  };

  function money(n) {
    return "$" + n.toLocaleString("en-US", {
      minimumFractionDigits: Number.isInteger(n) ? 0 : 2,
      maximumFractionDigits: 2
    });
  }

  function offPct(d) {
    return Math.round((1 - d.sale / d.was) * 100);
  }

  function save(d) {
    return d.was - d.sale;
  }

  function esc(s) {
    return String(s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function cardHtml(d) {
    var pct = offPct(d);
    return (
      '<article class="card">' +
      '<div class="row1"><h3><a href="#/deal/' + esc(d.id) + '">' + esc(d.name) + "</a></h3></div>" +
      '<p class="spec">' + esc(d.spec) + "</p>" +
      '<div><span class="store">' + esc(d.store) + "</span></div>" +
      '<p class="price-line"><span class="sale">' + money(d.sale) + '</span>' +
      '<span class="was">' + money(d.was) + '</span>' +
      '<span class="off">-' + pct + "%</span></p>" +
      '<span class="badge ' + esc(d.signal) + '">' + SIGNALS[d.signal] + "</span>" +
      '<p class="why">' + esc(d.evidence) + "</p>" +
      '<p class="src">Price checked ' + esc(META.checked) + " &middot; " + esc(d.source) + "</p>" +
      '<a class="store-link" href="' + esc(d.url) + '" target="_blank" rel="noopener">View at ' + esc(d.store) + " &rarr;</a>" +
      '<p class="checked">Verify the price at the store before you buy</p>' +
      "</article>"
    );
  }

  function detailHtml(d) {
    var pct = offPct(d);
    return (
      '<article class="detail">' +
      '<a class="back" href="#/">&larr; All deals</a>' +
      "<h2>" + esc(d.name) + "</h2>" +
      '<p class="spec">' + esc(d.spec) + " &middot; " + esc(d.category) + " &middot; " + esc(d.store) + "</p>" +
      '<p class="price-line"><span class="sale">' + money(d.sale) + '</span>' +
      '<span class="was">' + money(d.was) + '</span>' +
      '<span class="off">-' + pct + "% &middot; save " + money(save(d)) + "</span></p>" +
      '<div class="verdict-box"><span class="badge ' + esc(d.signal) + '">' + SIGNALS[d.signal] + "</span>" +
      "<p>" + esc(d.evidence) + "</p></div>" +
      '<table class="facts"><tbody>' +
      "<tr><th>Store</th><td>" + esc(d.store) + "</td></tr>" +
      "<tr><th>Sale price</th><td>" + money(d.sale) + "</td></tr>" +
      "<tr><th>Usual price</th><td>" + money(d.was) + "</td></tr>" +
      "<tr><th>Discount</th><td>" + pct + "% — you save " + money(save(d)) + "</td></tr>" +
      "<tr><th>Price checked</th><td>" + esc(META.checked) + "</td></tr>" +
      "<tr><th>Source</th><td>" + esc(d.source) + "</td></tr>" +
      "</tbody></table>" +
      '<a class="store-link" href="' + esc(d.url) + '" target="_blank" rel="noopener">View at ' + esc(d.store) + " &rarr;</a>" +
      '<p class="src" style="margin-top:10px">Prices move fast on Black Friday — check the price at the store before you buy.</p>' +
      "</article>"
    );
  }

  // ---- filters ----

  var qEl = document.getElementById("q");
  var catEl = document.getElementById("cat");
  var storeEl = document.getElementById("store");
  var minoffEl = document.getElementById("minoff");
  var sortEl = document.getElementById("sort");
  var newlowEl = document.getElementById("newlow");
  var clearEl = document.getElementById("clear");
  var appEl = document.getElementById("app");
  var countEl = document.getElementById("count");
  var statsEl = document.getElementById("stats");

  function fillSelect(el, values) {
    values.forEach(function (v) {
      var o = document.createElement("option");
      o.value = v;
      o.textContent = v;
      el.appendChild(o);
    });
  }

  fillSelect(catEl, META.categories || []);
  fillSelect(storeEl, META.stores || []);

  function currentRoute() {
    var h = window.location.hash || "#/";
    var parts = h.replace(/^#\/?/, "").split("/");
    if (parts[0] === "deal" && parts[1]) return { view: "deal", id: decodeURIComponent(parts[1]) };
    if (parts[0] === "cat" && parts[1]) return { view: "cat", cat: decodeURIComponent(parts[1]) };
    return { view: "all" };
  }

  function filteredDeals(route) {
    var q = qEl.value.trim().toLowerCase();
    var cat = route.view === "cat" ? route.cat : catEl.value;
    var store = storeEl.value;
    var min = parseInt(minoffEl.value, 10) || 0;
    var onlyNew = newlowEl.checked;
    var list = DEALS.filter(function (d) {
      if (cat && d.category !== cat) return false;
      if (store && d.store !== store) return false;
      if (offPct(d) < min) return false;
      if (onlyNew && d.signal !== "new-low") return false;
      if (q) {
        var hay = (d.name + " " + d.spec + " " + d.store + " " + d.category).toLowerCase();
        if (hay.indexOf(q) === -1) return false;
      }
      return true;
    });
    var sort = sortEl.value;
    list.sort(function (a, b) {
      if (sort === "price-asc") return a.sale - b.sale;
      if (sort === "price-desc") return b.sale - a.sale;
      if (sort === "save") return save(b) - save(a);
      return offPct(b) - offPct(a);
    });
    return list;
  }

  function render() {
    var route = currentRoute();
    // Keep the category select in step with a category route.
    if (route.view === "cat") catEl.value = route.cat;
    if (route.view === "deal") {
      var found = null;
      DEALS.forEach(function (d) {
        if (d.id === route.id) found = d;
      });
      if (found) {
        appEl.innerHTML = detailHtml(found);
        countEl.textContent = "";
        window.scrollTo(0, 0);
        return;
      }
    }
    var list = filteredDeals(route);
    var totalSave = 0;
    list.forEach(function (d) {
      totalSave += save(d);
    });
    countEl.innerHTML =
      "<strong>" + list.length + " of " + DEALS.length + " deals</strong>" +
      (list.length ? " &middot; up to " + money(totalSave) + " in total savings" : "");
    if (!list.length) {
      appEl.innerHTML =
        '<div class="empty"><b>No deals match those filters.</b><br>' +
        "Try a different search, a lower discount, or clear the filters.</div>";
      return;
    }
    appEl.innerHTML = '<div class="grid">' + list.map(cardHtml).join("") + "</div>";
  }

  function renderStats() {
    var lows = DEALS.filter(function (d) {
      return d.signal === "new-low";
    }).length;
    var biggest = 0;
    DEALS.forEach(function (d) {
      if (offPct(d) > biggest) biggest = offPct(d);
    });
    var stores = {};
    DEALS.forEach(function (d) {
      stores[d.store] = true;
    });
    statsEl.innerHTML =
      "<strong>" + DEALS.length + " deals</strong> checked " + esc(META.checked) +
      " across <strong>" + Object.keys(stores).length + " stores</strong>" +
      " &middot; <strong>" + lows + " new lows</strong>" +
      " &middot; up to <strong>" + biggest + "% off</strong>";
  }

  [qEl, catEl, storeEl, minoffEl, sortEl, newlowEl].forEach(function (el) {
    el.addEventListener("input", render);
    el.addEventListener("change", render);
  });
  clearEl.addEventListener("click", function () {
    qEl.value = "";
    catEl.value = "";
    storeEl.value = "";
    minoffEl.value = "0";
    sortEl.value = "off";
    newlowEl.checked = false;
    window.location.hash = "#/";
    render();
  });
  window.addEventListener("hashchange", render);

  renderStats();
  render();
})();
