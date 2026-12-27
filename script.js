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
  var finePointer = window.matchMedia && window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  var root = document.documentElement;
  var header = document.getElementById("site-header");
  var progressBar = document.querySelector(".progress");
  var navLinks = document.querySelectorAll(".nav-desktop a");
  var sectionIds = ["guide", "packs", "etapes", "faq", "rdv"];
  var parallaxEls = document.querySelectorAll("[data-parallax]");
  var activeCurrency = "xof";

  // Helper: copy text with fallback
  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text);
    }
    return new Promise(function (resolve, reject) {
      try {
        var ta = document.createElement("textarea");
        ta.value = text;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.focus();
        ta.select();
        var ok = document.execCommand("copy");
        document.body.removeChild(ta);
        ok ? resolve() : reject(new Error("copy failed"));
      } catch (e) {
        reject(e);
      }
    });
  }

  // Mobile menu toggle (transform-origin: top right)
  var toggle = document.querySelector(".menu-toggle");
  var mobileMenu = document.getElementById("mobile-menu");
  if (toggle && mobileMenu && header) {
    function closeMenu() {
      header.classList.remove("menu-open");
      toggle.setAttribute("aria-expanded", "false");
      mobileMenu.setAttribute("aria-hidden", "true");
    }
    toggle.addEventListener("click", function (e) {
      e.stopPropagation();
      var open = header.classList.toggle("menu-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      mobileMenu.setAttribute("aria-hidden", open ? "false" : "true");
    });
    var mobileLinks = mobileMenu.querySelectorAll("a");
    for (var m = 0; m < mobileLinks.length; m++) {
      mobileLinks[m].addEventListener("click", closeMenu);
    }
    document.addEventListener("click", function (e) {
      if (header.classList.contains("menu-open") && !header.contains(e.target)) {
        closeMenu();
      }
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") { closeMenu(); }
    });
    window.addEventListener("resize", function () {
      if (window.innerWidth > 820) { closeMenu(); }
    });
  }

  // 6. SKELETON — remove shimmer when images load
  var loadingFrames = document.querySelectorAll(".is-loading");
  for (var lf = 0; lf < loadingFrames.length; lf++) {
    (function (frame) {
      var img = frame.querySelector("img");
      if (!img) { frame.classList.remove("is-loading"); return; }
      function done() { frame.classList.remove("is-loading"); }
      if (img.complete && img.naturalWidth > 0) {
        done();
      } else {
        img.addEventListener("load", done, { once: true });
        img.addEventListener("error", done, { once: true });
      }
    })(loadingFrames[lf]);
  }

  // 1. LIQUID HEART — favorites with liquid fill & spark burst
  var favKey = "lumena_favs";
  var favs = {};
  try {
    favs = JSON.parse(localStorage.getItem(favKey) || "{}") || {};
  } catch (e) {
    favs = {};
  }
  var heartBtns = document.querySelectorAll(".liquid-heart[data-fav]");
  for (var h = 0; h < heartBtns.length; h++) {
    (function (btn) {
      var id = btn.getAttribute("data-fav");
      if (favs[id]) {
        btn.classList.add("is-liked");
        btn.setAttribute("aria-pressed", "true");
      }
      btn.addEventListener("click", function () {
        var liked = btn.classList.toggle("is-liked");
        btn.setAttribute("aria-pressed", liked ? "true" : "false");
        favs[id] = liked;
        try { localStorage.setItem(favKey, JSON.stringify(favs)); } catch (e) {}
        if (liked && !reduce) {
          btn.classList.remove("is-burst");
          void btn.offsetWidth;
          btn.classList.add("is-burst");
          setTimeout(function () { btn.classList.remove("is-burst"); }, 600);
          if (navigator.vibrate) { try { navigator.vibrate(12); } catch (e) {} }
        }
      });
    })(heartBtns[h]);
  }

  // 5. ORIGIN MENU POPOVER (transform-origin: top right)
  var originWraps = document.querySelectorAll(".origin-menu-wrap");
  for (var ow = 0; ow < originWraps.length; ow++) {
    (function (wrap) {
      var btn = wrap.querySelector(".origin-menu-btn");
      var menu = wrap.querySelector(".origin-menu");
      if (!btn || !menu) { return; }
      function setOpen(state) {
        wrap.classList.toggle("is-open", state);
        btn.setAttribute("aria-expanded", state ? "true" : "false");
        menu.setAttribute("aria-hidden", state ? "false" : "true");
      }
      btn.addEventListener("click", function (e) {
        e.stopPropagation();
        setOpen(!wrap.classList.contains("is-open"));
      });
      document.addEventListener("click", function (e) {
        if (!wrap.contains(e.target)) { setOpen(false); }
      });
      document.addEventListener("keydown", function (e) {
        if (e.key === "Escape") { setOpen(false); }
      });
      var copyItems = menu.querySelectorAll("[data-copy-text]");
      for (var ci = 0; ci < copyItems.length; ci++) {
        (function (item) {
          var span = item.querySelector("span");
          var origLabel = span ? span.textContent : "";
          item.addEventListener("click", function () {
            var val = item.getAttribute("data-copy-text");
            var doneLabel = item.getAttribute("data-copy-label") || "Copié !";
            copyText(val).then(function () {
              item.classList.add("is-copied");
              if (span) { span.textContent = doneLabel; }
              setTimeout(function () {
                item.classList.remove("is-copied");
                if (span) { span.textContent = origLabel; }
                setOpen(false);
              }, 1100);
            }).catch(function () {});
          });
        })(copyItems[ci]);
      }
    })(originWraps[ow]);
  }

  // 2. SQUASH & STRETCH TOGGLE helper
  function triggerSquash(input) {
    var label = input.closest(".squash-toggle");
    if (!label || reduce) { return; }
    label.classList.remove("is-squashing");
    void label.offsetWidth;
    label.classList.add("is-squashing");
    setTimeout(function () { label.classList.remove("is-squashing"); }, 450);
  }

  var toggleDetails = document.getElementById("toggle-details");
  var pricingGrid = document.getElementById("pricing-grid");
  if (toggleDetails && pricingGrid) {
    toggleDetails.addEventListener("change", function () {
      triggerSquash(toggleDetails);
      pricingGrid.classList.toggle("is-compact", !toggleDetails.checked);
    });
  }

  var toggleFaqAll = document.getElementById("toggle-faq-all");
  var faqList = document.getElementById("faq-list");
  if (toggleFaqAll && faqList) {
    toggleFaqAll.addEventListener("change", function () {
      triggerSquash(toggleFaqAll);
      var items = faqList.querySelectorAll("details:not(.is-hidden)");
      for (var fi = 0; fi < items.length; fi++) {
        items[fi].open = toggleFaqAll.checked;
      }
    });
  }

  // 3. SEGMENTED CONTROL (currency switcher + 6. Skeleton shimmer transition)
  var segmented = document.querySelector(".segmented");
  if (segmented) {
    var segThumb = segmented.querySelector(".seg-thumb");
    var segBtns = segmented.querySelectorAll(".seg-btn");
    var currencyBlocks = document.querySelectorAll("[data-currency-block]");
    var switchTimer = null;

    function moveThumb(activeBtn) {
      if (!segThumb || !activeBtn) { return; }
      segThumb.style.width = activeBtn.offsetWidth + "px";
      segThumb.style.transform = "translateX(" + (activeBtn.offsetLeft - 4) + "px)";
    }

    function applyCurrency(code) {
      activeCurrency = code;
      var heroPrice = document.querySelector("[data-hero-price]");
      if (heroPrice) {
        var hp = heroPrice.getAttribute("data-hero-" + code);
        if (hp) { heroPrice.textContent = hp; }
      }
      for (var cb = 0; cb < currencyBlocks.length; cb++) {
        var block = currencyBlocks[cb];
        var priceEl = block.querySelector(".price");
        var eurEl = block.querySelector(".eur");
        if (priceEl) {
          var num = priceEl.getAttribute("data-price-" + code);
          var unit = priceEl.getAttribute("data-unit-" + code);
          if (num && unit) {
            priceEl.setAttribute("data-counted", "1");
            priceEl.innerHTML = num + " <small>" + unit + "</small>";
          }
        }
        if (eurEl) {
          var sub = eurEl.getAttribute("data-sub-" + code);
          if (sub) { eurEl.textContent = sub; }
        }
      }
    }

    for (var sb = 0; sb < segBtns.length; sb++) {
      (function (btn) {
        btn.addEventListener("click", function () {
          var code = btn.getAttribute("data-currency");
          if (!code || code === activeCurrency) { return; }
          for (var x = 0; x < segBtns.length; x++) {
            var isThis = segBtns[x] === btn;
            segBtns[x].classList.toggle("is-active", isThis);
            segBtns[x].setAttribute("aria-checked", isThis ? "true" : "false");
          }
          moveThumb(btn);
          clearTimeout(switchTimer);
          if (reduce) {
            applyCurrency(code);
          } else {
            for (var c = 0; c < currencyBlocks.length; c++) {
              currencyBlocks[c].classList.add("is-skeleton");
            }
            switchTimer = setTimeout(function () {
              applyCurrency(code);
              for (var d = 0; d < currencyBlocks.length; d++) {
                currencyBlocks[d].classList.remove("is-skeleton");
              }
            }, 220);
          }
        });
      })(segBtns[sb]);
    }

    var initActive = segmented.querySelector(".seg-btn.is-active");
    moveThumb(initActive);
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(function () {
        moveThumb(segmented.querySelector(".seg-btn.is-active"));
      });
    }
    window.addEventListener("resize", function () {
      moveThumb(segmented.querySelector(".seg-btn.is-active"));
    });
  }

  // 4. EXPANDING SEARCH BAR (FAQ filter)
  var searchWrap = document.getElementById("faq-search-wrap");
  var searchTrigger = document.getElementById("faq-search-trigger");
  var searchInput = document.getElementById("faq-search-input");
  var searchClear = document.getElementById("faq-search-clear");
  var faqEmpty = document.getElementById("faq-empty");
  if (searchWrap && searchTrigger && searchInput && searchClear && faqList) {
    var faqItems = faqList.querySelectorAll("details");

    function norm(str) {
      return (str || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    }

    function filterFaq(query) {
      var q = norm(query.trim());
      var shown = 0;
      for (var i = 0; i < faqItems.length; i++) {
        var text = norm(faqItems[i].textContent);
        var match = !q || text.indexOf(q) !== -1;
        faqItems[i].classList.toggle("is-hidden", !match);
        if (match) {
          shown++;
          if (q) { faqItems[i].open = true; }
        }
      }
      if (faqEmpty) { faqEmpty.hidden = shown > 0; }
    }

    function openSearch() {
      searchWrap.classList.add("is-open");
      searchTrigger.setAttribute("aria-expanded", "true");
      searchClear.hidden = false;
      setTimeout(function () { searchInput.focus(); }, 60);
    }

    function closeSearch() {
      searchInput.value = "";
      filterFaq("");
      searchWrap.classList.remove("is-open");
      searchTrigger.setAttribute("aria-expanded", "false");
      searchClear.hidden = true;
    }

    searchTrigger.addEventListener("click", function () {
      if (!searchWrap.classList.contains("is-open")) {
        openSearch();
      } else {
        searchInput.focus();
      }
    });
    searchClear.addEventListener("click", closeSearch);
    searchInput.addEventListener("input", function () {
      filterFaq(searchInput.value);
    });
    searchInput.addEventListener("keydown", function (e) {
      if (e.key === "Escape") { closeSearch(); searchTrigger.focus(); }
    });
  }

  // 7. MORPHING BUTTON (Copy email)
  var copyMailBtn = document.getElementById("copy-mail-btn");
  if (copyMailBtn) {
    var morphBusy = false;
    copyMailBtn.addEventListener("click", function () {
      if (morphBusy) { return; }
      morphBusy = true;
      var email = copyMailBtn.getAttribute("data-copy") || MAIL;
      copyMailBtn.classList.add("is-busy");
      copyText(email).catch(function () {}).then(function () {
        setTimeout(function () {
          copyMailBtn.classList.remove("is-busy");
          copyMailBtn.classList.add("is-done");
          if (navigator.vibrate) { try { navigator.vibrate(14); } catch (e) {} }
          setTimeout(function () {
            copyMailBtn.classList.remove("is-done");
            morphBusy = false;
          }, 2200);
        }, reduce ? 0 : 280);
      });
    });
  }

  // 8. HOLD TO CONFIRM (WhatsApp express booking)
  var holdBtn = document.getElementById("hold-wa-btn");
  if (holdBtn) {
    var holdLabel = holdBtn.querySelector(".hold-label");
    var origHoldLabel = holdLabel ? holdLabel.textContent : "";
    var holdDuration = reduce ? 200 : 900;
    var holdRaf = null;
    var holdStart = 0;
    var holdActive = false;
    var holdConfirmed = false;

    function resetHold() {
      holdActive = false;
      if (holdRaf) { cancelAnimationFrame(holdRaf); holdRaf = null; }
      holdBtn.classList.remove("is-holding");
      holdBtn.style.setProperty("--hold-progress", "0");
    }

    function finishHold() {
      holdActive = false;
      holdConfirmed = true;
      holdBtn.classList.remove("is-holding");
      holdBtn.classList.add("is-confirmed");
      holdBtn.style.setProperty("--hold-progress", "1");
      if (holdLabel) { holdLabel.textContent = "Ouverture de WhatsApp…"; }
      if (navigator.vibrate) { try { navigator.vibrate([16, 40, 20]); } catch (e) {} }
      var url = holdBtn.getAttribute("data-url");
      if (url) {
        var win = window.open(url, "_blank", "noopener");
        if (!win) { window.location.href = url; }
      }
      setTimeout(function () {
        holdConfirmed = false;
        holdBtn.classList.remove("is-confirmed");
        holdBtn.style.setProperty("--hold-progress", "0");
        if (holdLabel) { holdLabel.textContent = origHoldLabel; }
      }, 2100);
    }

    function tickHold(now) {
      if (!holdActive) { return; }
      var p = Math.min(1, (now - holdStart) / holdDuration);
      holdBtn.style.setProperty("--hold-progress", p.toFixed(4));
      if (p >= 1) {
        finishHold();
      } else {
        holdRaf = requestAnimationFrame(tickHold);
      }
    }

    function startHold(e) {
      if (holdConfirmed || holdActive) { return; }
      if (e.type === "pointerdown" && e.button !== 0) { return; }
      holdActive = true;
      holdStart = performance.now();
      holdBtn.classList.add("is-holding");
      holdRaf = requestAnimationFrame(tickHold);
    }

    holdBtn.addEventListener("pointerdown", startHold);
    holdBtn.addEventListener("pointerup", function () { if (!holdConfirmed) { resetHold(); } });
    holdBtn.addEventListener("pointerleave", function () { if (!holdConfirmed) { resetHold(); } });
    holdBtn.addEventListener("pointercancel", function () { if (!holdConfirmed) { resetHold(); } });
    holdBtn.addEventListener("keydown", function (e) {
      if ((e.key === " " || e.key === "Enter") && !e.repeat) {
        e.preventDefault();
        startHold(e);
      }
    });
    holdBtn.addEventListener("keyup", function (e) {
      if ((e.key === " " || e.key === "Enter") && !holdConfirmed) {
        resetHold();
      }
    });
  }

  // 9. MAGNETIC BUTTONS (fine pointer only)
  if (!reduce && finePointer) {
    var magBtns = document.querySelectorAll(".btn, .btn-nav");
    for (var mb = 0; mb < magBtns.length; mb++) {
      (function (btn) {
        btn.classList.add("is-magnetic");
        btn.addEventListener("pointermove", function (e) {
          var rect = btn.getBoundingClientRect();
          var dx = (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
          var dy = (e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
          btn.classList.add("is-pulling");
          btn.style.setProperty("--mx", (dx * 6).toFixed(1) + "px");
          btn.style.setProperty("--my", (dy * 5).toFixed(1) + "px");
        });
        btn.addEventListener("pointerleave", function () {
          btn.classList.remove("is-pulling");
          btn.style.setProperty("--mx", "0px");
          btn.style.setProperty("--my", "0px");
        });
      })(magBtns[mb]);
    }
  }

  // 10. VELOCITY TILT (pointer velocity + subtle 3D glare on cards)
  if (!reduce && finePointer) {
    var tiltCards = document.querySelectorAll(".guide-showcase, .pack-card, .bento-card, .contact-card");
    for (var tc = 0; tc < tiltCards.length; tc++) {
      (function (card) {
        var lastX = 0, lastY = 0, lastT = 0;
        card.addEventListener("pointerenter", function (e) {
          if (card.classList.contains("reveal") || card.querySelector(".origin-menu-wrap.is-open")) { return; }
          card.classList.add("tilt-card", "is-tilting");
          lastX = e.clientX;
          lastY = e.clientY;
          lastT = performance.now();
        });
        card.addEventListener("pointermove", function (e) {
          if (card.classList.contains("reveal") || card.querySelector(".origin-menu-wrap.is-open")) {
            card.classList.remove("is-tilting");
            card.style.setProperty("--rx", "0deg");
            card.style.setProperty("--ry", "0deg");
            return;
          }
          var rect = card.getBoundingClientRect();
          var px = (e.clientX - rect.left) / rect.width;
          var py = (e.clientY - rect.top) / rect.height;
          var now = performance.now();
          var dt = Math.max(12, now - lastT);
          var vx = (e.clientX - lastX) / dt;
          var vy = (e.clientY - lastY) / dt;
          lastX = e.clientX;
          lastY = e.clientY;
          lastT = now;

          var baseRy = (px - 0.5) * 6.5;
          var baseRx = (0.5 - py) * 6.5;
          var velBoostY = Math.max(-3.5, Math.min(3.5, vx * 2.2));
          var velBoostX = Math.max(-3.5, Math.min(3.5, -vy * 2.2));

          card.classList.add("tilt-card", "is-tilting");
          card.style.setProperty("--rx", (baseRx + velBoostX).toFixed(2) + "deg");
          card.style.setProperty("--ry", (baseRy + velBoostY).toFixed(2) + "deg");
          card.style.setProperty("--gx", (px * 100).toFixed(1) + "%");
          card.style.setProperty("--gy", (py * 100).toFixed(1) + "%");
        });
        card.addEventListener("pointerleave", function () {
          card.classList.remove("is-tilting");
          card.style.setProperty("--rx", "0deg");
          card.style.setProperty("--ry", "0deg");
        });
      })(tiltCards[tc]);
    }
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
      node.nodeValue = String(Math.round(target * eased)).replace(/\B(?=(\d{3})+(?!\d))/g, " ") + " ";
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
