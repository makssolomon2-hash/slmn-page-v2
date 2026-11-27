"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import Lenis from "lenis";
import { createTextIntro } from "@/lib/text-intro";

export default function MotionEnhancer() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger, SplitText);

    const context = gsap.context(() => {
      const motion = gsap.matchMedia();
      const header = document.querySelector<HTMLElement>("[data-site-header]");
      const staticContent = "[data-reveal], [data-footer-main]";

      motion.add(
        {
          motion: "(prefers-reduced-motion: no-preference)",
          desktop: "(min-width: 1200px) and (hover: hover) and (pointer: fine)",
        },
        (mediaContext) => {
          if (!mediaContext.conditions?.motion) return;

          const desktop = mediaContext.conditions.desktop;
          const heroIntro = document.querySelector<HTMLElement>("[data-hero-intro]");
          const heroTitle = heroIntro?.querySelector<HTMLElement>("#hero-title");
          const revertHeroIntro = heroIntro && heroTitle
            ? createTextIntro(heroIntro, heroTitle, !!desktop, heroIntro)
            : undefined;
          const splits = gsap.utils.toArray<HTMLElement>("[data-split-reveal]").map((element) => {
            const style = element.dataset.splitReveal;
            const chars = style === "chars" && desktop;
            const words = style === "words" || (style === "chars" && !desktop);

            return SplitText.create(element, {
              type: chars ? "lines,words,chars" : words ? "lines,words" : "lines",
              mask: "lines",
              aria: "auto",
              autoSplit: true,
              onSplit: (split) => {
                const targets = chars ? split.chars : words ? split.words : split.lines;

                return gsap.from(targets, {
                  ...(chars
                    ? { yPercent: 90, rotateX: -35, opacity: 0 }
                    : words
                      ? { x: -16, yPercent: 20, opacity: 0 }
                      : { yPercent: 100, opacity: 0.2 }),
                  duration: chars ? 0.8 : words ? 0.65 : 0.85,
                  stagger: chars ? 0.014 : words ? 0.055 : 0.12,
                  ease: chars ? "power4.out" : words ? "power2.out" : "power3.out",
                  immediateRender: false,
                  scrollTrigger: {
                    trigger: element,
                    start: "top 90%",
                    once: true,
                  },
                });
              },
            });
          });

          gsap.utils.toArray<HTMLElement>("[data-motion-reveal]").forEach((element) => {
            const label = element.dataset.motionReveal === "label";
            gsap.from(element, {
              x: label ? -12 : 0,
              y: label ? 0 : 14,
              opacity: 0,
              duration: 0.65,
              ease: "power2.out",
              immediateRender: false,
              scrollTrigger: { trigger: element, start: "top 92%", once: true },
            });
          });

          gsap.utils.toArray<HTMLElement>("[data-motion-group]").forEach((group) => {
            const items = group.querySelectorAll<HTMLElement>(":scope > [data-motion-item]");
            if (!items.length) return;

            gsap.from(items, {
              y: 14,
              opacity: 0,
              duration: 0.55,
              stagger: 0.055,
              ease: "power2.out",
              immediateRender: false,
              scrollTrigger: { trigger: group, start: "top 88%", once: true },
            });
          });

          return () => {
            revertHeroIntro?.();
            splits.forEach((split) => split.revert());
          };
        },
      );

      motion.add("(prefers-reduced-motion: reduce)", () => {
        if (header) gsap.set(header, { autoAlpha: 1, yPercent: 0 });
        gsap.set(staticContent, { autoAlpha: 1, x: 0, y: 0, filter: "none" });
      });

      motion.add(
        "(max-width: 1199px), (hover: none), (pointer: coarse)",
        () => {
          if (header) {
            gsap.set(header, { autoAlpha: 1, yPercent: 0 });
            delete header.dataset.scrollHidden;
          }
          gsap.set(staticContent, {
            autoAlpha: 1,
            x: 0,
            y: 0,
            filter: "none",
          });

          if (!header) return;

          let previousScrollY = Math.max(window.scrollY, 0);
          const handleScroll = () => {
            const currentScrollY = Math.max(window.scrollY, 0);
            const scrollDelta = currentScrollY - previousScrollY;
            previousScrollY = currentScrollY;

            if (
              header.dataset.menuOpen === "true" ||
              header.querySelector(":focus-visible")
            ) {
              header.dataset.scrollHidden = "false";
              return;
            }

            if (currentScrollY < 80 || scrollDelta < -6) {
              header.dataset.scrollHidden = "false";
            } else if (scrollDelta > 6) {
              header.dataset.scrollHidden = "true";
            }
          };

          window.addEventListener("scroll", handleScroll, { passive: true });
          return () => {
            window.removeEventListener("scroll", handleScroll);
            delete header.dataset.scrollHidden;
          };
        },
      );

      motion.add(
        "(prefers-reduced-motion: no-preference) and (min-width: 1200px) and (hover: hover) and (pointer: fine)",
        () => {
        const cleanups: (() => void)[] = [];
        const lenis = new Lenis({ anchors: true, lerp: 0.1 });
        let headerHidden = window.scrollY >= 80;

        if (header) {
          gsap.set(header, {
            autoAlpha: headerHidden ? 0 : 1,
            yPercent: headerHidden ? -140 : 0,
          });
        }

        const setHeaderVisible = (visible: boolean) => {
          if (!header || header.dataset.menuOpen === "true" || (!visible && header.matches(":focus-within"))) {
            return;
          }

          const shouldHide = !visible;
          if (shouldHide === headerHidden) return;
          headerHidden = shouldHide;
          gsap.to(header, {
            autoAlpha: visible ? 1 : 0,
            yPercent: visible ? 0 : -140,
            duration: visible ? 0.35 : 0.3,
            ease: visible ? "power3.out" : "power2.in",
            overwrite: "auto",
          });
        };

        const updateScroll = (instance: Lenis) => {
          ScrollTrigger.update();
          if (instance.scroll < 80 || instance.direction === -1) {
            setHeaderVisible(true);
          } else if (instance.direction === 1) {
            setHeaderVisible(false);
          }
        };
        const raf = (time: number) => lenis.raf(time * 1000);
        lenis.on("scroll", updateScroll);
        gsap.ticker.add(raf);
        cleanups.push(() => {
          gsap.ticker.remove(raf);
          lenis.off("scroll", updateScroll);
          lenis.destroy();
        });

        gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((element) => {
          gsap.fromTo(
            element,
            { y: 24, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.72,
              ease: "power2.out",
              immediateRender: false,
              scrollTrigger: { trigger: element, start: "top 88%", once: true },
            },
          );
        });

        gsap.from("[data-footer-main]", {
          y: 28,
          opacity: 0,
          duration: 0.8,
          ease: "power2.out",
          scrollTrigger: {
            trigger: "[data-site-footer]",
            start: "top 90%",
            once: true,
          },
        });

        const magneticLinks = gsap.utils.toArray<HTMLElement>("[data-magnetic-link]");
        magneticLinks.forEach((link) => {
          const xTo = gsap.quickTo(link, "x", { duration: 0.55, ease: "power2.out" });
          const yTo = gsap.quickTo(link, "y", { duration: 0.55, ease: "power2.out" });
          const move = (event: PointerEvent) => {
            const bounds = link.getBoundingClientRect();
            xTo((event.clientX - bounds.left - bounds.width / 2) * 0.04);
            yTo((event.clientY - bounds.top - bounds.height / 2) * 0.06);
          };
          const reset = () => {
            xTo(0);
            yTo(0);
          };
          link.addEventListener("pointermove", move);
          link.addEventListener("pointerleave", reset);
          cleanups.push(() => {
            link.removeEventListener("pointermove", move);
            link.removeEventListener("pointerleave", reset);
            gsap.killTweensOf(link);
          });
        });

        return () => cleanups.forEach((cleanup) => cleanup());
        },
      );

      return () => motion.revert();
    });

    return () => context.revert();
  }, []);

  return null;
}