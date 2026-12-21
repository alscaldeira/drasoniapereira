(function () {
  "use strict";

  // Ano no rodapé
  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });

  // Menu mobile
  var toggle = document.querySelector(".menu-toggle");
  var mobileNav = document.getElementById("nav-mobile");
  if (toggle && mobileNav) {
    var setMenu = function (open) {
      toggle.setAttribute("aria-expanded", String(open));
      mobileNav.hidden = !open;
    };
    toggle.addEventListener("click", function () {
      setMenu(toggle.getAttribute("aria-expanded") !== "true");
    });
    mobileNav.addEventListener("click", function (e) {
      if (e.target.closest("a")) setMenu(false);
    });
  }

  // Animação de entrada ao rolar
  var reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -80px 0px" }
    );
    reveals.forEach(function (el) {
      var delay = el.getAttribute("data-delay");
      if (delay) el.style.setProperty("--delay", delay + "s");
      observer.observe(el);
    });
  } else {
    reveals.forEach(function (el) { el.classList.add("visible"); });
  }

  // Carrosséis (hero e depoimentos)
  document.querySelectorAll("[data-carousel]").forEach(function (root) {
    var slides = root.querySelectorAll(".slide");
    var dots = root.querySelectorAll(".dot");
    var interval = parseInt(root.getAttribute("data-carousel"), 10) || 6000;
    var index = 0;
    var timer;

    function show(i) {
      index = i;
      slides.forEach(function (s, n) {
        s.classList.toggle("active", n === i);
        s.setAttribute("aria-hidden", String(n !== i));
      });
      dots.forEach(function (d, n) { d.classList.toggle("active", n === i); });
    }
    function start() {
      clearInterval(timer);
      timer = setInterval(function () { show((index + 1) % slides.length); }, interval);
    }

    dots.forEach(function (d, n) {
      d.addEventListener("click", function () { show(n); start(); });
    });
    show(0);
    start();
  });

  // Página de serviços: filtro por categoria e acordeão
  var services = document.querySelector("[data-services]");
  if (services) {
    var tabs = services.querySelectorAll(".tab");
    var items = services.querySelectorAll(".service");
    var desc = services.querySelector(".cat-desc");
    var valid = Array.prototype.map.call(tabs, function (t) { return t.dataset.category; });

    var select = function (cat) {
      tabs.forEach(function (t) { t.classList.toggle("active", t.dataset.category === cat); });
      items.forEach(function (item) {
        item.hidden = item.dataset.category !== cat;
        item.classList.remove("open");
        item.querySelector(".service-toggle").setAttribute("aria-expanded", "false");
      });
      var active = services.querySelector(".tab.active");
      if (desc && active) desc.textContent = active.dataset.description;
    };

    tabs.forEach(function (t) {
      t.addEventListener("click", function () { select(t.dataset.category); });
    });

    items.forEach(function (item) {
      var btn = item.querySelector(".service-toggle");
      btn.addEventListener("click", function () {
        var open = !item.classList.contains("open");
        items.forEach(function (other) {
          other.classList.remove("open");
          other.querySelector(".service-toggle").setAttribute("aria-expanded", "false");
        });
        item.classList.toggle("open", open);
        btn.setAttribute("aria-expanded", String(open));
      });
    });

    var param = new URLSearchParams(window.location.search).get("categoria");
    select(valid.indexOf(param) !== -1 ? param : "facial");
  }
})();
