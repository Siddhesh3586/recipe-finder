/* GSAP Enhance — Masala Dabba Kitchen (Recipe Finder, Uniqueness Batch 8).
   Personalised animation personality: tin lids pulled up out of the dabba
   box (rise + alternating slight tilt, back.out settle) and spice dots
   popping in one by one. Distinct from other sites' slide/fade/stamp.
   Safe by design:
   - No GSAP (CDN fail / offline)  -> does nothing, site works as before.
   - prefers-reduced-motion        -> does nothing.
   - Never hides content via CSS; initial states are set by GSAP only.
   - Transform/opacity only. No scroll-jacking, no pinning, no blur/filter.
   - Never animates inputs, dialogs/sheets, or the site's .reveal system.
   - Idempotent: a second run is a no-op. */
(function () {
  "use strict";
  if (typeof window === "undefined") return;
  if (window.__gsapEnhanceDone) return;
  window.__gsapEnhanceDone = true;

  var gsap = window.gsap;
  if (!gsap) return; // CDN failed: leave the page exactly as it was.
  if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  var hasST = typeof window.ScrollTrigger !== "undefined";
  if (hasST) gsap.registerPlugin(window.ScrollTrigger);

  function visible(el) {
    var r = el.getBoundingClientRect();
    return r.width > 0 && r.height > 0;
  }

  /* Tin-lid pull-up: cards rise out of the box, alternating tilt,
     settling with a soft back.out overshoot. */
  function pullUp(cards, stagger) {
    if (!cards.length) return;
    gsap.fromTo(cards,
      {
        y: 46,
        autoAlpha: 0,
        rotation: function (i) { return i % 2 ? 1.6 : -1.6; },
        transformOrigin: "50% 100%"
      },
      {
        y: 0,
        autoAlpha: 1,
        rotation: 0,
        duration: 0.62,
        stagger: stagger || 0.06,
        ease: "back.out(1.7)",
        overwrite: "auto",
        clearProps: "transform,opacity,visibility"
      });
  }

  function run() {
    /* 1. Spice dots pop in across the open dabba lid. */
    var dots = Array.prototype.slice.call(
      document.querySelectorAll(".spice-row i")).filter(visible);
    if (dots.length) {
      gsap.from(dots, {
        scale: 0,
        autoAlpha: 0,
        duration: 0.5,
        stagger: 0.07,
        ease: "back.out(2.4)",
        delay: 0.1,
        clearProps: "transform,opacity,visibility"
      });
    }

    /* 2. Hero copy settles like a lid placed down (short drop, back.out).
       The hero itself is .reveal (site system) — only its inner bits move. */
    var hero = document.querySelector(".hero");
    if (hero) {
      var bits = [hero.querySelector(".eyebrow"), hero.querySelector("h1"),
                  hero.querySelector(".hero-sub"), hero.querySelector(".search-row")]
        .filter(function (el) { return el && visible(el); });
      if (bits.length) {
        gsap.from(bits, {
          y: 22, autoAlpha: 0, duration: 0.6, stagger: 0.09,
          ease: "back.out(1.5)", delay: 0.18,
          clearProps: "transform,opacity,visibility"
        });
      }
      var stats = Array.prototype.slice.call(
        hero.querySelectorAll(".stats > div")).filter(visible);
      if (stats.length) {
        gsap.from(stats, {
          y: 26, autoAlpha: 0, rotation: function (i) { return i % 2 ? 1.2 : -1.2; },
          duration: 0.55, stagger: 0.07, ease: "back.out(1.8)", delay: 0.42,
          clearProps: "transform,opacity,visibility"
        });
      }
    }

    /* 3. Recipe tin-lids pull up as they enter the viewport (once). */
    var grid = document.getElementById("recipeGrid");
    var cards = grid ? Array.prototype.slice.call(
      grid.querySelectorAll(".recipe")).filter(visible) : [];
    if (cards.length && hasST) {
      gsap.set(cards, { y: 46, autoAlpha: 0 });
      window.ScrollTrigger.batch(cards, {
        start: "top 94%",
        once: true,
        onEnter: function (batch) { pullUp(batch, 0.06); }
      });
      /* Safety net: never leave a card hidden (layout shift etc.). */
      setTimeout(function () {
        cards.forEach(function (el) {
          if (el.isConnected && gsap.getProperty(el, "opacity") === 0) {
            gsap.set(el, { clearProps: "transform,opacity,visibility" });
          }
        });
      }, 4000);
    } else if (cards.length) {
      pullUp(cards.slice(0, 8), 0.06);
    }

    /* 4. Re-renders (search / filter / fridge tap) pull the fresh lids up.
       The initial render happens before this script runs, so every
       observed mutation is a user-driven re-render. */
    if (grid && typeof MutationObserver !== "undefined") {
      var pending = null;
      var observer = new MutationObserver(function () {
        if (pending) return;
        pending = setTimeout(function () {
          pending = null;
          var fresh = Array.prototype.slice.call(
            grid.querySelectorAll(".recipe")).filter(visible);
          /* Only animate what is near the viewport; the rest stays put. */
          fresh = fresh.filter(function (el) {
            return el.getBoundingClientRect().top < window.innerHeight * 1.15;
          }).slice(0, 12);
          pullUp(fresh, 0.045);
        }, 30);
      });
      observer.observe(grid, { childList: true });
    }

    /* 5. Spice-jar chips pop when they scroll into view (fridge + cuisine). */
    if (hasST) {
      var jars = Array.prototype.slice.call(
        document.querySelectorAll("#fridgeChips .chip, #cuisineChips .chip"))
        .filter(visible);
      if (jars.length) {
        gsap.set(jars, { scale: 0.7, autoAlpha: 0 });
        window.ScrollTrigger.batch(jars, {
          start: "top 96%",
          once: true,
          onEnter: function (batch) {
            gsap.to(batch, {
              scale: 1, autoAlpha: 1, duration: 0.42, stagger: 0.03,
              ease: "back.out(2.2)", overwrite: true,
              clearProps: "transform,opacity,visibility"
            });
          }
        });
        setTimeout(function () {
          jars.forEach(function (el) {
            if (gsap.getProperty(el, "opacity") === 0) {
              gsap.set(el, { clearProps: "transform,opacity,visibility" });
            }
          });
        }, 4000);
      }
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", run);
  } else {
    run();
  }
})();
