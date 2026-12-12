/* Casa Catinca: the Owner's script. Small page effects the Owner asked for live here, not in lang.js.
   Free to change without IT people, but it never reaches outside the site: the guard rejects
   network calls, outside addresses, code built from text and redirects (work loop MG16–MG19). */
(function () {
  // The header gets smaller once the page is scrolled down, full size again at the top (task #138).
  function shrinkHeader() {
    var top = document.querySelector(".top");
    if (top) top.classList.toggle("shrunk", window.scrollY > 40);
  }
  window.addEventListener("scroll", shrinkHeader, { passive: true });
  document.addEventListener("DOMContentLoaded", shrinkHeader);
})();
