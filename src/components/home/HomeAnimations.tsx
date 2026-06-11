"use client";

import { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/* Per-section accent colors for the scroll colour bar */
const CHAPTER_COLORS: Record<string, string> = {
  hero:     "#0F172A",
  trending: "#F59E0B",
  football: "#16A34A",
  tech:     "#2563EB",
  heritage: "#D97706",
  newsletter: "#0F172A",
  lifestyle: "#EC4899",
  travel:   "#0891B2",
  editors:  "#0F172A",
};

export default function HomeAnimations() {
  useEffect(() => {
    /* ── Colour progress bar ── */
    const bar = document.createElement("div");
    bar.id   = "scroll-chapter-bar";
    bar.style.cssText = `
      position:fixed; top:0; left:0; right:0; height:3px;
      background:#F59E0B; z-index:9999; pointer-events:none;
      transform-origin:left; transform:scaleX(0);
      transition:background 0.6s ease;
    `;
    document.body.appendChild(bar);

    /* Scroll progress (scaleX 0→1) */
    ScrollTrigger.create({
      start: 0,
      end: "max",
      onUpdate: (self) => {
        bar.style.transform = `scaleX(${self.progress})`;
      },
    });

    /* Chapter colour swaps */
    const chapters = document.querySelectorAll<HTMLElement>("[data-chapter]");
    chapters.forEach((el) => {
      const key = el.getAttribute("data-chapter") ?? "hero";
      ScrollTrigger.create({
        trigger: el,
        start: "top center",
        end: "bottom center",
        onEnter:     () => { bar.style.background = CHAPTER_COLORS[key] ?? "#F59E0B"; },
        onEnterBack: () => { bar.style.background = CHAPTER_COLORS[key] ?? "#F59E0B"; },
      });
    });

    /* ── Section reveal animations ── */
    const reveals = document.querySelectorAll<HTMLElement>("[data-reveal]");
    reveals.forEach((section) => {
      const cards = section.querySelectorAll<HTMLElement>("[data-reveal-card]");

      if (cards.length > 0) {
        gsap.fromTo(
          cards,
          { y: 48, opacity: 0, scale: 0.96 },
          {
            y: 0, opacity: 1, scale: 1,
            duration: 0.75,
            ease: "power3.out",
            stagger: 0.12,
            scrollTrigger: {
              trigger: section,
              start: "top 82%",
              toggleActions: "play none none none",
            },
          }
        );
      }

      const heading = section.querySelector<HTMLElement>("[data-reveal-heading]");
      if (heading) {
        gsap.fromTo(
          heading,
          { y: 30, opacity: 0 },
          {
            y: 0, opacity: 1,
            duration: 0.65,
            ease: "power2.out",
            scrollTrigger: {
              trigger: section,
              start: "top 85%",
              toggleActions: "play none none none",
            },
          }
        );
      }

      /* Fallback: animate the whole section */
      if (cards.length === 0 && !heading) {
        gsap.fromTo(
          section,
          { y: 40, opacity: 0 },
          {
            y: 0, opacity: 1,
            duration: 0.8,
            ease: "power3.out",
            scrollTrigger: {
              trigger: section,
              start: "top 82%",
              toggleActions: "play none none none",
            },
          }
        );
      }
    });

    /* ── Hero cinematic entrance ── */
    const heroContent = document.querySelector<HTMLElement>("[data-hero-content]");
    if (heroContent) {
      const els = heroContent.querySelectorAll<HTMLElement>("a, h1, p, div.meta");
      gsap.fromTo(
        els.length > 0 ? els : [heroContent],
        { y: 35, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.1, ease: "power3.out", stagger: 0.15, delay: 0.2 }
      );
    }

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
      bar.remove();
    };
  }, []);

  return null;
}
