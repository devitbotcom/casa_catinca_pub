/* Casa Catinca: the first language comes from the browser (website-pages A23); the phone menu closes after a tap (A24).
   Gallery cards and the 'Cobani and around' frame switch photo on tap (gallery A1, A7).
   The only script on the site (content-localization A9c). Without it the Romanian page opens and the menu stays open. */
(function () {
  var KEY = "casa-catinca-lang";
  function chosen() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function choose(lang) { try { localStorage.setItem(KEY, lang); } catch (e) { /* private mode: nothing kept */ } }

  // A language picked with the switch is kept; after that the visitor is never redirected.
  document.addEventListener("click", function (event) {
    var link = event.target.closest && event.target.closest(".lang a[hreflang]");
    if (link) choose(link.getAttribute("hreflang"));
    var menu = event.target.closest && event.target.closest(".burger-menu a");
    if (menu) menu.closest("details").open = false;
  });

  // Gallery: a card with two photos becomes a button; tap, Enter or Space shows the other photo.
  document.addEventListener("DOMContentLoaded", function () {
    var label = document.getElementById("gallery-next");
    Array.prototype.forEach.call(document.querySelectorAll(".flip"), function (card) {
      var photos = card.querySelectorAll("img");
      if (photos.length < 2) return;
      var count = document.createElement("span"), shown = 0;
      count.className = "count"; count.setAttribute("aria-hidden", "true"); count.textContent = "1 / " + photos.length;
      card.appendChild(count);
      card.setAttribute("role", "button"); card.tabIndex = 0;
      if (label) card.setAttribute("aria-label", label.textContent + ": " + (card.querySelector("figcaption > span:not([hidden])") || card.querySelector("figcaption") || label).textContent);
      var captions = card.querySelectorAll("figcaption > span");
      if (captions.length !== photos.length) captions = [];
      function next() {
        photos[shown].hidden = true; if (captions.length) captions[shown].hidden = true;
        shown = (shown + 1) % photos.length;
        photos[shown].hidden = false; if (captions.length) captions[shown].hidden = false;
        count.textContent = (shown + 1) + " / " + photos.length;
      }
      card.addEventListener("click", next);
      card.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); next(); } });
    });
  });

  // First visit to the Romanian home page, no choice yet, browser not Romanian: open the English page.
  if (document.documentElement.lang !== "ro" || chosen()) return;
  if (!/\/(index\.html)?$/.test(location.pathname)) return;
  var langs = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || ""];
  var romanian = langs.some(function (l) { return /^(ro|mo)(-|$)/i.test(l); });
  if (!romanian) location.replace("en/" + location.hash);
})();
