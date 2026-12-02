/* EDIS — interaction layer */

document.addEventListener("DOMContentLoaded", () => {
  // Keep the year current without manually editing every page.
  document.querySelectorAll("[data-year]").forEach((node) => {
    node.textContent = new Date().getFullYear();
  });

  // Mobile navigation.
  const menuButton = document.querySelector(".menu-toggle");
  const mobileNav = document.querySelector(".mobile-nav");

  if (menuButton && mobileNav) {
    menuButton.addEventListener("click", () => {
      const isOpen = menuButton.getAttribute("aria-expanded") === "true";
      menuButton.setAttribute("aria-expanded", String(!isOpen));
      menuButton.setAttribute("aria-label", isOpen ? "Apri il menu" : "Chiudi il menu");
      mobileNav.hidden = isOpen;
      document.body.classList.toggle("menu-open", !isOpen);
    });

    mobileNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        menuButton.setAttribute("aria-expanded", "false");
        menuButton.setAttribute("aria-label", "Apri il menu");
        mobileNav.hidden = true;
        document.body.classList.remove("menu-open");
      });
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && !mobileNav.hidden) {
        menuButton.setAttribute("aria-expanded", "false");
        mobileNav.hidden = true;
        document.body.classList.remove("menu-open");
        menuButton.focus();
      }
    });
  }

  // Scroll reveal: IntersectionObserver with a graceful fallback.
  const revealItems = document.querySelectorAll(".reveal");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if ("IntersectionObserver" in window && !reducedMotion) {
    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          currentObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    revealItems.forEach((item) => observer.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add("is-visible"));
  }

  // Work filters on the works archive.
  const filterButtons = document.querySelectorAll("[data-filter]");
  const workEntries = document.querySelectorAll("[data-category]");

  if (filterButtons.length && workEntries.length) {
    filterButtons.forEach((button) => {
      button.addEventListener("click", () => {
        const filter = button.dataset.filter;

        filterButtons.forEach((item) => {
          const active = item === button;
          item.classList.toggle("is-active", active);
          item.setAttribute("aria-pressed", String(active));
        });

        workEntries.forEach((entry) => {
          const shouldShow = filter === "all" || entry.dataset.category === filter;
          entry.hidden = !shouldShow;
        });
      });
    });

    filterButtons.forEach((button) => {
      button.setAttribute("aria-pressed", String(button.classList.contains("is-active")));
    });
  }


});
