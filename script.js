var LINKS = {
  p72: "https://mwddeqcm.mychariow.shop/prd_mr8k81zz?draft=true",
  pm: "https://mwddeqcm.mychariow.shop/prd_jtk0dhif?draft=true",
  pc: "https://mwddeqcm.mychariow.shop/prd_t2kl9229?draft=true"
};
var MAIL = "contact.lumenaep@gmail.com";
var SUBJECT = { p72: "Pack 72 h", pm: "Pack Mensuel", pc: "Pack Complet" };

// Hydrate pack payment links (preserved verbatim)
var buttons = document.querySelectorAll("[data-pack]");
for (var i = 0; i < buttons.length; i++) {
  var key = buttons[i].getAttribute("data-pack");
  if (LINKS[key]) {
    buttons[i].href = LINKS[key];
    buttons[i].target = "_blank";
    buttons[i].rel = "noopener";
  } else {
    buttons[i].href = "mailto:" + MAIL + "?subject=" + encodeURIComponent("LUMENA — " + SUBJECT[key]);
  }
}

(function () {
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var root = document.documentElement;
  var header = document.getElementById("site-header");
  var progressBar = document.querySelector(".progress");
  var navLinks = document.querySelectorAll(".nav-desktop a");
  var sectionIds = ["guide", "packs", "etapes", "faq", "rdv", "contact"];
  var parallaxEls = document.querySelectorAll("[data-parallax]");

  // Mobile menu toggle
  var toggle = document.querySelector(".menu-toggle");
  var mobileMenu = document.getElementById("mobile-menu");
  if (toggle && mobileMenu && header) {
    function closeMenu() {
      header.classList.remove("menu-open");
      toggle.setAttribute("aria-expanded", "false");
      mobileMenu.setAttribute("aria-hidden", "true");
    }
    toggle.addEventListener("click", function () {
      var open = header.classList.toggle("menu-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      mobileMenu.setAttribute("aria-hidden", open ? "false" : "true");
    });
    var mobileLinks = mobileMenu.querySelectorAll("a");
    for (var m = 0; m < mobileLinks.length; m++) {
      mobileLinks[m].addEventListener("click", closeMenu);
    }
    window.addEventListener("resize", function () {
      if (window.innerWidth > 820) { closeMenu(); }
    });
  }

  // Smooth scroll progress + active nav + subtle Apple-style parallax
  var ticking = false;
  function updateScroll() {
    var y = window.pageYOffset || root.scrollTop;
    var max = root.scrollHeight - window.innerHeight;
    if (progressBar) {
      progressBar.style.transform = "scaleX(" + (max > 0 ? Math.min(1, y / max) : 0) + ")";
    }
    if (header) {
      header.classList.toggle("scrolled", y > 24);
    }

    var current = "";
    for (var s = 0; s < sectionIds.length; s++) {
      var sec = document.getElementById(sectionIds[s]);
      if (sec && sec.getBoundingClientRect().top <= 160) {
        current = sectionIds[s];
      }
    }
    for (var j = 0; j < navLinks.length; j++) {
      navLinks[j].classList.toggle("active", navLinks[j].getAttribute("href") === "#" + current);
    }

    if (!reduce && parallaxEls.length) {
      var vh = window.innerHeight;
      for (var p = 0; p < parallaxEls.length; p++) {
        var el = parallaxEls[p];
        var speed = parseFloat(el.getAttribute("data-parallax")) || 0.08;
        if (el.classList.contains("hero-img")) {
          if (y > 2) {
            el.style.transform = "scale(1.03) translate3d(0, " + (y * speed).toFixed(1) + "px, 0)";
          } else {
            el.style.transform = "";
          }
          continue;
        }
        var rect = el.parentElement.getBoundingClientRect();
        if (rect.bottom > -100 && rect.top < vh + 100) {
          var offset = (rect.top - vh * 0.25) * -speed;
          el.style.transform = "scale(1.08) translate3d(0, " + offset.toFixed(1) + "px, 0)";
        }
      }
    }

    ticking = false;
  }

  window.addEventListener("scroll", function () {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(updateScroll);
    }
  }, { passive: true });
  updateScroll();

  // Animated price count-up
  function countUp(el) {
    if (!el || el.getAttribute("data-counted")) { return; }
    var target = parseInt(el.getAttribute("data-count"), 10);
    var node = el.firstChild;
    if (!target || !node || node.nodeType !== 3) { return; }
    el.setAttribute("data-counted", "1");
    var original = node.nodeValue;
    var start = null;
    function step(t) {
      if (start === null) { start = t; }
      var k = Math.min(1, (t - start) / 950);
      var eased = 1 - Math.pow(1 - k, 3);
      node.nodeValue = Math.round(target * eased).toLocaleString("fr-FR") + " ";
      if (k < 1) {
        window.requestAnimationFrame(step);
      } else {
        node.nodeValue = original;
      }
    }
    window.requestAnimationFrame(step);
  }

  // Smooth staggered scroll reveals
  if (!reduce && "IntersectionObserver" in window) {
    var reveals = document.querySelectorAll(".reveal");
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) { return; }
        var el = entry.target;
        el.classList.add("in");
        io.unobserve(el);

        var prices = el.querySelectorAll(".price[data-count]");
        for (var k = 0; k < prices.length; k++) {
          countUp(prices[k]);
        }

        setTimeout(function () {
          el.classList.remove("reveal", "in");
          el.style.transitionDelay = "";
        }, 1200);
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -5% 0px" });

    for (var n = 0; n < reveals.length; n++) {
      var item = reveals[n];
      var siblings = item.parentNode ? item.parentNode.querySelectorAll(":scope > .reveal") : [];
      var idx = Array.prototype.indexOf.call(siblings, item);
      if (idx > 0) {
        item.style.transitionDelay = (Math.min(idx, 5) * 85) + "ms";
      }
      io.observe(item);
    }
  } else {
    var allReveals = document.querySelectorAll(".reveal");
    for (var r = 0; r < allReveals.length; r++) {
      allReveals[r].classList.add("in");
    }
  }
})();
