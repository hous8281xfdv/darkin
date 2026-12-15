(function () {
  "use strict";

  // Mobile nav toggle
  var burger = document.getElementById("burgerBtn");
  var nav = document.getElementById("mainNav");
  if (burger && nav) {
    burger.addEventListener("click", function () {
      nav.classList.toggle("open");
    });
    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        nav.classList.remove("open");
      });
    });
  }

  // Cart demo: counts items and shows a confirmation toast.
  // This is a front-end demo only — wire it to a real order flow
  // (CRM, messenger bot, or payment provider) before going live.
  var cartCount = 0;
  var cartCountEl = document.getElementById("cartCount");
  var toastEl = document.getElementById("toast");
  var toastTimer = null;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toastEl.classList.remove("show");
    }, 2200);
  }

  document.querySelectorAll(".add-to-cart").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var card = btn.closest(".card");
      var title = card ? card.querySelector("h3").textContent : "Букет";
      cartCount += 1;
      if (cartCountEl) cartCountEl.textContent = String(cartCount);
      showToast('"' + title + '" добавлен в корзину');
    });
  });

  var cartBtn = document.getElementById("cartBtn");
  if (cartBtn) {
    cartBtn.addEventListener("click", function () {
      if (cartCount === 0) {
        showToast("Корзина пуста");
      } else {
        showToast("Товаров в корзине: " + cartCount);
      }
    });
  }

  // Header shadow on scroll
  var header = document.getElementById("siteHeader");
  var lastScroll = 0;
  window.addEventListener("scroll", function () {
    var y = window.scrollY;
    if (header) {
      header.style.boxShadow = y > 8 ? "0 1px 0 rgba(0,0,0,0.04)" : "none";
    }
    lastScroll = y;
  });
})();
