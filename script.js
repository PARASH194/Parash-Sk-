"use strict";

    // Footer year
    document.getElementById("year").textContent = new Date().getFullYear();

    // Accessible mobile navigation
    const menuBtn = document.getElementById("menuBtn");
    const navLinks = document.getElementById("navLinks");
    menuBtn.setAttribute("aria-expanded", "false");
    menuBtn.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", String(isOpen));
      menuBtn.textContent = isOpen ? "×" : "☰";
    });
    navLinks.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuBtn.setAttribute("aria-expanded", "false");
      menuBtn.textContent = "☰";
    }));

    // Reveal content as it enters the viewport
    const revealTargets = document.querySelectorAll(
      "section .section-head, section .card, .skill, .project, .service, .contact"
    );
    revealTargets.forEach((element, index) => {
      element.classList.add("reveal");
      element.style.transitionDelay = `${(index % 4) * 65}ms`;
    });
    if ("IntersectionObserver" in window) {
      const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12 });
      revealTargets.forEach(element => revealObserver.observe(element));
    } else {
      revealTargets.forEach(element => element.classList.add("is-visible"));
    }

    // Project category filtering
    const filterButtons = document.querySelectorAll(".filter-btn");
    const projectCards = document.querySelectorAll(".project[data-category]");
    filterButtons.forEach(button => {
      button.addEventListener("click", () => {
        const filter = button.dataset.filter;
        filterButtons.forEach(item => {
          const selected = item === button;
          item.classList.toggle("active", selected);
          item.setAttribute("aria-pressed", String(selected));
        });
        projectCards.forEach(card => {
          card.hidden = filter !== "all" && card.dataset.category !== filter;
        });
      });
    });

    // Highlight the navigation item for the current section
    const navItems = [...navLinks.querySelectorAll('a[href^="#"]')];
    const sections = navItems
      .map(link => document.querySelector(link.getAttribute("href")))
      .filter(Boolean);
    if ("IntersectionObserver" in window) {
      const sectionObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            navItems.forEach(link => {
              const active = link.getAttribute("href") === `#${entry.target.id}`;
              link.style.fontWeight = active ? "800" : "500";
              link.setAttribute("aria-current", active ? "location" : "false");
            });
          }
        });
      }, { rootMargin: "-35% 0px -55% 0px" });
      sections.forEach(section => sectionObserver.observe(section));
    }

    // Back-to-top button
    const backToTop = document.getElementById("backToTop");
    const updateBackToTop = () => backToTop.classList.toggle("visible", window.scrollY > 500);
    window.addEventListener("scroll", updateBackToTop, { passive: true });
    updateBackToTop();
    backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

    // Keyboard shortcut: press "/" to jump to the contact section (unless typing)
    document.addEventListener("keydown", event => {
      const target = event.target;
      const isTyping = target && (
        target.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName)
      );
      if (event.key === "/" && !isTyping) {
        event.preventDefault();
        document.querySelector("#contact").scrollIntoView({ behavior: "smooth" });
      }
      if (event.key === "Escape") {
        navLinks.classList.remove("open");
        menuBtn.setAttribute("aria-expanded", "false");
        menuBtn.textContent = "☰";
      }
    });
