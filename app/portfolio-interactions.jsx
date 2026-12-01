"use client";

import { useEffect } from "react";

export default function PortfolioInteractions() {
  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const menu = document.querySelector(".menu-button");
    const nav = document.querySelector(".mobile-nav");
    const toTop = document.querySelector(".to-top");
    const revealElements = document.querySelectorAll("[data-reveal]");
    const listeners = new AbortController();
    const { signal } = listeners;
    const scrollBehavior = () => (motion.matches ? "auto" : "smooth");

    function setMenu(open) {
      nav.classList.toggle("visible", open);
      menu.setAttribute("aria-expanded", String(open));
    }

    menu.addEventListener(
      "click",
      () => {
        setMenu(!nav.classList.contains("visible"));
      },
      { signal },
    );

    for (const link of document.querySelectorAll('a[href^="#"]')) {
      link.addEventListener(
        "click",
        (event) => {
          if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)
            return;

          const hash = link.getAttribute("href");
          const target = document.getElementById(hash.slice(1));
          if (!target) return;

          event.preventDefault();
          target.scrollIntoView({ behavior: scrollBehavior(), block: "start" });
          window.history.replaceState(null, "", hash);
          setMenu(false);
        },
        { signal },
      );
    }

    let observer;
    if ("IntersectionObserver" in window && !motion.matches) {
      observer = new IntersectionObserver(
        (entries) => {
          for (const { isIntersecting, target } of entries) {
            if (isIntersecting) {
              target.classList.add("revealed");
              observer.unobserve(target);
            }
          }
        },
        { threshold: 0.08 },
      );
      revealElements.forEach((element) => observer.observe(element));
    } else {
      revealElements.forEach((element) => element.classList.add("revealed"));
    }

    function updateBackToTop() {
      toTop.classList.toggle("show", window.scrollY > 1100);
    }

    updateBackToTop();
    window.addEventListener("scroll", updateBackToTop, {
      passive: true,
      signal,
    });
    toTop.addEventListener(
      "click",
      () => {
        window.scrollTo({ top: 0, behavior: scrollBehavior() });
      },
      { signal },
    );

    return () => {
      listeners.abort();
      observer?.disconnect();
    };
  }, []);

  return null;
}
