/* Sleek — small enhancements for adnenabdessaied.github.io
   - measures the nav and writes --nav-h on <html>
   - drives a top progress bar from window scroll
   - drives a hero parallax via --hero-progress on .hero
   - reveals sections as they enter the viewport (progressive enhancement)
   No dependencies. */
(function () {
  "use strict";

  var root = document.documentElement;

  // Opt into the hidden-until-visible behaviour as early as possible.
  // If JS never runs, none of this is applied and content stays visible.
  try { root.classList.add("js-reveal"); } catch (e) { /* ignore */ }

  function revealAll() {
    var nodes = document.querySelectorAll(".reveal");
    for (var i = 0; i < nodes.length; i++) nodes[i].classList.add("is-visible");
  }

  // Safety net: if the observer never fires, force-reveal everything after a delay.
  var safetyTimer = setTimeout(revealAll, 2500);

  /* ── Nav height ──────────────────────────────────────────────────────
     The hero needs to fit in viewport_height − nav_height so the scroll
     hint never falls below the fold. */
  function syncNavHeight() {
    var nav = document.querySelector(".nav");
    if (!nav) return;
    root.style.setProperty("--nav-h", nav.offsetHeight + "px");
  }

  /* ── Progress bar + hero parallax ────────────────────────────────────
     One scroll handler updates both. Throttled with requestAnimationFrame. */
  function setupScroll() {
    var bar = document.getElementById("progress");
    if (!bar) {
      bar = document.createElement("div");
      bar.className = "progress-bar";
      document.body.appendChild(bar);
    }

    var hero = document.querySelector(".hero");
    var ticking = false;

    function update() {
      var doc = document.documentElement;
      var scrollTop = window.scrollY || doc.scrollTop || 0;
      var docHeight = doc.scrollHeight - doc.clientHeight;

      // Top bar progress (0 → 100%)
      var pageProgress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      bar.style.width = pageProgress + "%";

      // Hero parallax progress (0 at top → 1 by one viewport scrolled).
      // We write directly to the inline style; CSS uses calc(var(--hero-progress) * …)
      if (hero) {
        var vh = window.innerHeight || doc.clientHeight || 1;
        var hp = scrollTop / vh;
        if (hp < 0) hp = 0;
        if (hp > 1) hp = 1;
        hero.style.setProperty("--hero-progress", hp.toFixed(4));
      }

      ticking = false;
    }

    function onScroll() {
      if (!ticking) {
        window.requestAnimationFrame(update);
        ticking = true;
      }
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", function () { syncNavHeight(); onScroll(); });
    update();
  }

  /* ── Reveal observer ────────────────────────────────────────────────── */
  function setupReveal() {
    var nodes = document.querySelectorAll(".reveal");
    if (!nodes.length) return;

    if (!("IntersectionObserver" in window)) {
      revealAll();
      return;
    }

    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0, rootMargin: "0px 0px -12% 0px" });

    nodes.forEach(function (n) { io.observe(n); });

    // Anything already in view at load should reveal immediately.
    requestAnimationFrame(function () {
      nodes.forEach(function (n) {
        var r = n.getBoundingClientRect();
        if (r.top < window.innerHeight && r.bottom > 0) {
          n.classList.add("is-visible");
        }
      });
    });
  }

  function init() {
    try {
      syncNavHeight();
      setupScroll();
      setupReveal();
      clearTimeout(safetyTimer);

      // Watchdog: if anything above the fold stays hidden 1s after init,
      // force-show it. (Off-screen items continue to animate on scroll.)
      setTimeout(function () {
        var hidden = document.querySelectorAll(".reveal:not(.is-visible)");
        for (var i = 0; i < hidden.length; i++) {
          var r = hidden[i].getBoundingClientRect();
          if (r.top < window.innerHeight) hidden[i].classList.add("is-visible");
        }
      }, 1000);
    } catch (err) {
      revealAll();
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }

  // Make sure nav height stays correct after late layout shifts (font swap, etc.)
  window.addEventListener("load", syncNavHeight);
})();
