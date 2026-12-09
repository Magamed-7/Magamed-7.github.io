(function () {
  "use strict";

  var lb = document.createElement("div");
  lb.className = "lightbox";
  lb.id = "lightbox";
  lb.innerHTML =
    '<button class="lightbox-close" aria-label="Закрыть"><i class="ph ph-x"></i></button>' +
    '<button class="lightbox-nav lightbox-prev" aria-label="Предыдущее"><i class="ph ph-caret-left"></i></button>' +
    '<img alt="">' +
    '<button class="lightbox-nav lightbox-next" aria-label="Следующее"><i class="ph ph-caret-right"></i></button>' +
    '<div class="lightbox-count"></div>';
  document.body.appendChild(lb);

  var imgEl = lb.querySelector("img");
  var countEl = lb.querySelector(".lightbox-count");
  var closeBtn = lb.querySelector(".lightbox-close");
  var prevBtn = lb.querySelector(".lightbox-prev");
  var nextBtn = lb.querySelector(".lightbox-next");

  var groups = {};
  document.querySelectorAll("[data-lightbox]").forEach(function (el) {
    var g = el.getAttribute("data-lightbox");
    if (!groups[g]) groups[g] = [];
    groups[g].push(el);
  });

  var activeGroup = null;
  var activeIndex = 0;

  function openAt(group, index) {
    var items = groups[group];
    if (!items || !items.length) return;
    activeGroup = group;
    activeIndex = index;
    var el = items[index];
    imgEl.src = el.getAttribute("data-src") || el.getAttribute("src");
    imgEl.alt = el.getAttribute("alt") || "";
    var rotate = el.getAttribute("data-rotate");
    imgEl.classList.toggle("lightbox-rotated", !!rotate);
    imgEl.style.setProperty("--rotate-deg", rotate ? rotate + "deg" : "0deg");
    var multi = items.length > 1;
    prevBtn.style.display = multi ? "flex" : "none";
    nextBtn.style.display = multi ? "flex" : "none";
    countEl.style.display = multi ? "block" : "none";
    countEl.textContent = (index + 1) + " / " + items.length;
    lb.classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function close() {
    lb.classList.remove("open");
    document.body.style.overflow = "";
  }

  function step(delta) {
    if (!activeGroup) return;
    var items = groups[activeGroup];
    activeIndex = (activeIndex + delta + items.length) % items.length;
    openAt(activeGroup, activeIndex);
  }

  document.addEventListener("click", function (e) {
    var el = e.target.closest("[data-lightbox]");
    if (!el || el.closest(".stack-carousel")) return; // stack cards get custom click logic below
    var g = el.getAttribute("data-lightbox");
    var items = groups[g];
    if (!items) return;
    var i = items.indexOf(el);
    if (i === -1) return;
    e.preventDefault();
    openAt(g, i);
  });

  document.addEventListener("keydown", function (e) {
    if (e.key !== "Enter" && e.key !== " ") return;
    var el = e.target.closest('[data-lightbox][role="button"]');
    if (!el) return;
    e.preventDefault();
    var g = el.getAttribute("data-lightbox");
    var items = groups[g];
    if (!items) return;
    var i = items.indexOf(el);
    if (i !== -1) openAt(g, i);
  });

  closeBtn.addEventListener("click", close);
  lb.addEventListener("click", function (e) { if (e.target === lb) close(); });
  prevBtn.addEventListener("click", function () { step(-1); });
  nextBtn.addEventListener("click", function () { step(1); });
  document.addEventListener("keydown", function (e) {
    if (!lb.classList.contains("open")) return;
    if (e.key === "Escape") close();
    if (e.key === "ArrowLeft") step(-1);
    if (e.key === "ArrowRight") step(1);
  });

  window.openLightbox = openAt;

  document.querySelectorAll(".stack-wrap").forEach(function (wrap) {
    var stack = wrap.querySelector(".stack-carousel");
    if (!stack) return;
    var group = stack.getAttribute("data-gallery");
    var cards = Array.prototype.slice.call(stack.querySelectorAll(".stack-card"));
    var dotsWrap = wrap.querySelector(".stack-dots");
    var current = 0;

    function render() {
      cards.forEach(function (card, i) {
        var rel = (i - current + cards.length) % cards.length;
        card.style.zIndex = cards.length - rel;
        if (rel === 0) {
          card.style.transform = "translate(0,0) scale(1) rotate(0deg)";
          card.style.opacity = "1";
          card.style.filter = "none";
        } else if (rel === 1) {
          card.style.transform = "translate(16px,16px) scale(.94) rotate(3deg)";
          card.style.opacity = "1";
          card.style.filter = "brightness(.82)";
        } else if (rel === 2) {
          card.style.transform = "translate(28px,28px) scale(.88) rotate(6deg)";
          card.style.opacity = "1";
          card.style.filter = "brightness(.65)";
        } else {
          card.style.transform = "translate(32px,32px) scale(.82) rotate(8deg)";
          card.style.opacity = "0";
          card.style.filter = "brightness(.5)";
        }
      });
      if (dotsWrap) {
        Array.prototype.forEach.call(dotsWrap.children, function (dot, i) {
          dot.classList.toggle("active", i === current);
        });
      }
    }

    function next() { current = (current + 1) % cards.length; render(); }
    function prev() { current = (current - 1 + cards.length) % cards.length; render(); }

    var nextBtnEl = wrap.querySelector(".stack-next");
    var prevBtnEl = wrap.querySelector(".stack-prev");
    if (nextBtnEl) nextBtnEl.addEventListener("click", next);
    if (prevBtnEl) prevBtnEl.addEventListener("click", prev);
    if (dotsWrap) {
      Array.prototype.forEach.call(dotsWrap.children, function (dot, i) {
        dot.addEventListener("click", function () { current = i; render(); });
      });
    }

    cards.forEach(function (card, i) {
      card.addEventListener("click", function () {
        if (i === current) {
          var idx = groups[group] ? groups[group].indexOf(card) : -1;
          if (idx !== -1) openAt(group, idx);
        } else {
          current = i;
          render();
        }
      });
    });

    var startX = null;
    stack.addEventListener("pointerdown", function (e) { startX = e.clientX; });
    stack.addEventListener("pointerup", function (e) {
      if (startX === null) return;
      var dx = e.clientX - startX;
      if (Math.abs(dx) > 40) { dx < 0 ? next() : prev(); }
      startX = null;
    });

    render();
  });
})();
