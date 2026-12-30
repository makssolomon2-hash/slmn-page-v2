"use client";

import { useEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import Lenis from "lenis";
import { createTextIntro } from "@/lib/text-intro";

function observeHeadings(root: HTMLElement) {
  if (!("IntersectionObserver" in window)) return;

  // Start just before the viewport edge. Never hide text while waiting for JS,
  // on restored scroll positions or after a jump straight to a section.
  let initial = true;
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      if (!initial && entry.boundingClientRect.top > window.innerHeight * 0.65) {
        entry.target.setAttribute("data-heading", "enter");
      }
      observer.unobserve(entry.target);
    }
    initial = false;
  }, { rootMargin: "0px 0px 24px" });

  const headings = root.querySelectorAll('[data-heading="scroll"]');
  headings.forEach((heading) => observer.observe(heading));
  return () => {
    observer.disconnect();
    headings.forEach((heading) => heading.setAttribute("data-heading", "scroll"));
  };
}

function smoothScroll(header: HTMLElement | null) {
  // The SLMN dissolve and shade follow this exact scroll interpolation.
  const lenis = new Lenis({ anchors: true, lerp: 0.1 });
  const raf = (time: number) => lenis.raf(time * 1000);
  const updateScroll = (instance: Lenis) => {
    ScrollTrigger.update();
    if (!header || header.dataset.menuOpen === "true") return;
    if (instance.scroll >= 80 && instance.direction === 0) return;
    const hide = instance.scroll >= 80 && instance.direction === 1;
    if (hide && header.matches(":focus-within")) return;
    if (header.dataset.scrollHidden !== String(hide)) {
      header.dataset.scrollHidden = String(hide);
    }
  };

  if (header) header.dataset.scrollHidden = String(window.scrollY >= 80);
  lenis.on("scroll", updateScroll);
  gsap.ticker.add(raf);

  return () => {
    gsap.ticker.remove(raf);
    lenis.off("scroll", updateScroll);
    lenis.destroy();
    if (header) delete header.dataset.scrollHidden;
  };
}

export default function MotionShell({
  children,
  className = "site-shell",
}: {
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;

    gsap.registerPlugin(ScrollTrigger, SplitText);
    const media = gsap.matchMedia();
    const desktop = "(min-width: 1200px) and (hover: hover) and (pointer: fine)";
    const motion = "(prefers-reduced-motion: no-preference)";

    media.add(motion, () => observeHeadings(root));
    media.add({ motion, desktop }, ({ conditions }) => {
      if (!conditions?.motion) return;
      const intro = root.querySelector<HTMLElement>("[data-hero-intro]");
      const title = intro?.querySelector<HTMLElement>("#hero-title");
      if (intro && title) return createTextIntro(intro, title, !!conditions.desktop, intro);
    });
    media.add(`${motion} and ${desktop}`, () =>
      smoothScroll(root.querySelector("[data-site-header]")),
    );

    return () => media.revert();
  }, []);

  return <div className={className} id="top" ref={ref}>{children}</div>;
}
