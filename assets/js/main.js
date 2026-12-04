/* Copyright (c) 2026 Nkosinathi Sibanda and Tinotenda Sibanda. All rights reserved. Proprietary — not open source. See LICENSE. */
(() => {
  const header = document.querySelector(".site-header");
  const toggle = document.querySelector(".nav-toggle");
  const links = document.querySelector(".nav-links");
  const cookieBar = document.querySelector(".cookie-bar");
  const cookieAccept = document.querySelector("[data-cookie-accept]");

  if (document.querySelector(".hero-cinematic")) {
    document.body.classList.add("has-cinematic-hero");
  }

  const onScroll = () => {
    if (!header) return;
    header.classList.toggle("scrolled", window.scrollY > 8);
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  if (toggle && links) {
    toggle.addEventListener("click", () => {
      const open = links.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
      document.body.style.overflow = open ? "hidden" : "";
    });

    links.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => {
        links.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
        document.body.style.overflow = "";
      });
    });
  }

  // Active nav
  const path = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav-links a[data-nav]").forEach((a) => {
    if (a.getAttribute("href") === path || (path === "" && a.getAttribute("href") === "index.html")) {
      a.classList.add("active");
    }
  });

  // Reveal on scroll
  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && reveals.length) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("visible"));
  }

  // Cookie bar
  if (cookieBar && cookieAccept) {
    try {
      if (!localStorage.getItem("nombe_cookie_ok")) {
        cookieBar.classList.add("show");
      }
    } catch (_) {
      cookieBar.classList.add("show");
    }
    cookieAccept.addEventListener("click", () => {
      try {
        localStorage.setItem("nombe_cookie_ok", "1");
      } catch (_) {}
      cookieBar.classList.remove("show");
    });
  }

  // Insights filters
  const filterBtns = document.querySelectorAll("[data-filter]");
  const articles = document.querySelectorAll("[data-category]");
  if (filterBtns.length && articles.length) {
    filterBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        filterBtns.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        const filter = btn.getAttribute("data-filter");
        articles.forEach((card) => {
          const cat = card.getAttribute("data-category");
          const show = filter === "all" || cat === filter;
          card.style.display = show ? "" : "none";
        });
      });
    });
  }

  // SME choice cards
  document.querySelectorAll("[data-choice]").forEach((card) => {
    card.addEventListener("click", () => {
      document.querySelectorAll("[data-choice]").forEach((c) => c.classList.remove("active"));
      card.classList.add("active");
      const target = document.querySelector("[data-choice-result]");
      if (target) {
        target.textContent = card.getAttribute("data-result") || "";
        target.classList.add("show");
      }
    });
  });

  // Contact form
  const form = document.querySelector("[data-contact-form]");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const success = document.querySelector("[data-form-success]");
      if (success) success.classList.add("show");
      form.reset();
      success?.scrollIntoView({ behavior: "smooth", block: "center" });
    });
  }

  // Health check lead capture
  const healthForm = document.querySelector("[data-health-form]");
  if (healthForm) {
    healthForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const success = document.querySelector("[data-health-success]");
      if (success) success.classList.add("show");
      healthForm.reset();
    });
  }

  // Current year
  document.querySelectorAll("[data-year]").forEach((el) => {
    el.textContent = String(new Date().getFullYear());
  });
})();
