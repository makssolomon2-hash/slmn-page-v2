"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { SplitText } from "gsap/SplitText";
import SiteHeader from "@/components/layout/site-header";
import { ArrowIcon } from "@/components/ui/icons";
import HeroWorld from "@/components/ui/hero-world";

type ComingSoonSection = "development" | "music" | "studio" | "learn" | "video";

const sections: Record<ComingSoonSection, { number: string; label: string; title: string }> = {
  development: { number: "01", label: "DEVELOPMENT", title: "development" },
  music: { number: "02", label: "MUSIC", title: "music" },
  studio: { number: "03", label: "STUDIO", title: "studio" },
  learn: { number: "04", label: "LEARN", title: "learning" },
  video: { number: "05", label: "VIDEO", title: "video" },
};

export default function ComingSoonPage({ section }: { section: ComingSoonSection }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const details = sections[section];
  const titleId = `${section}-coming-soon-title`;
  const isInactive = usePathname() !== `/${section}`;

  useEffect(() => {
    if (isInactive) return;

    const root = rootRef.current;
    const title = titleRef.current;
    if (!root || !title) return;

    gsap.registerPlugin(SplitText);
    const media = gsap.matchMedia();

    media.add(
      "(prefers-reduced-motion: no-preference)",
      () => {
        const split = new SplitText(title, { type: "chars", aria: "auto" });
        title.setAttribute("aria-label", "Oh, this content is not here yet.");
        const intro = gsap.timeline({ defaults: { ease: "power3.out" } });

        intro
          .from("[data-coming-soon-kicker]", {
            autoAlpha: 0,
            y: 12,
            duration: 0.55,
          })
          .from(
            split.chars,
            {
              autoAlpha: 0,
              yPercent: 105,
              rotateX: -38,
              filter: "blur(8px)",
              duration: 0.82,
              stagger: 0.018,
              ease: "power4.out",
            },
            "-=0.22",
          )
          .from(
            "[data-coming-soon-copy]",
            { autoAlpha: 0, y: 14, duration: 0.6 },
            "-=0.3",
          )
          .from(
            "[data-coming-soon-action]",
            { autoAlpha: 0, y: 10, duration: 0.5 },
            "-=0.22",
          );

        const orbit = gsap.to("[data-coming-soon-orbit]", {
          rotation: 360,
          duration: 54,
          ease: "none",
          repeat: -1,
          transformOrigin: "50% 50%",
        });
        const trace = gsap.fromTo(
          "[data-coming-soon-trace]",
          { strokeDashoffset: 1 },
          { strokeDashoffset: 0, duration: 1.8, delay: 0.6, ease: "power2.out" },
        );

        return () => {
          intro.kill();
          orbit.kill();
          trace.kill();
          split.revert();
        };
      },
      root,
    );

    return () => media.revert();
  }, [isInactive, section]);

  return (
    <div
      aria-hidden={isInactive}
      className="site-shell min-h-svh"
      inert={isInactive}
      ref={rootRef}
    >
      <HeroWorld />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_42%,rgba(0,200,232,0.1),transparent_52%),radial-gradient(ellipse_at_15%_90%,rgba(25,68,88,0.16),transparent_45%)]" />
        <div
          className="absolute left-1/2 top-1/2 aspect-square w-[min(92vw,780px)] -translate-x-1/2 -translate-y-1/2 rounded-full border border-cyan-100/[0.055]"
          data-coming-soon-orbit
        >
          <span className="absolute left-[13%] top-[25%] size-1.5 rounded-full bg-cyan-200/75 shadow-[0_0_18px_rgba(0,200,232,0.8)]" />
        </div>
        <div className="absolute inset-x-0 top-1/2 h-px bg-gradient-to-r from-transparent via-cyan-100/[0.08] to-transparent" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.22),transparent_28%,transparent_72%,rgba(0,0,0,0.3))]" />
      </div>

      <SiteHeader />

      <main className="relative z-10 grid min-h-svh place-items-center px-5 pb-12 pt-28 text-center sm:px-8 sm:pt-24">
        <section aria-labelledby={titleId} className="mx-auto w-full max-w-[920px]">
          <div
            className="mb-8 inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/[0.035] px-4 py-2 text-[9px] font-semibold tracking-[0.16em] text-slate-400 backdrop-blur-xl"
            data-coming-soon-kicker
          >
            <span className="size-1.5 rounded-full bg-cyan-300 shadow-[0_0_12px_rgba(0,200,232,0.65)]" />
            {details.number} / {details.label}
          </div>

          <p className="mb-5 text-[9px] font-semibold tracking-[0.28em] text-cyan-200/70">
            COMING SOON
          </p>

          <h1
            aria-label="Oh, this content is not here yet."
            className="mx-auto max-w-[850px] text-balance text-[clamp(2.65rem,8vw,6.6rem)] font-semibold leading-[0.98] tracking-[-0.065em] text-white [perspective:900px]"
            id={titleId}
            ref={titleRef}
          >
            Oh, this content
            <span className="block text-cyan-100/80">is not here yet.</span>
          </h1>

          <p
            className="mx-auto mt-7 max-w-[440px] text-sm leading-7 text-slate-400 sm:mt-8 sm:text-base"
            data-coming-soon-copy
          >
            I&apos;m still shaping the {details.title} space. Check back soon.
          </p>

          <Link
            className="group mt-8 inline-flex min-h-11 items-center gap-3 rounded-full border border-white/10 bg-white/[0.035] px-5 text-xs font-medium text-slate-200 transition-colors hover:border-cyan-100/25 hover:bg-cyan-100/[0.06] hover:text-white focus-visible:outline"
            data-coming-soon-action
            href="/"
          >
            Back to home
            <ArrowIcon diagonal className="size-3.5 text-cyan-200 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>

          <div className="mx-auto mt-12 flex max-w-[250px] items-center gap-3 text-[8px] tracking-[0.2em] text-slate-600 sm:mt-16">
            <svg aria-hidden="true" className="h-5 flex-1 overflow-visible" viewBox="0 0 100 20">
              <path
                d="M1 10h22l6-6 10 12 8-8 7 3h45"
                data-coming-soon-trace
                fill="none"
                pathLength="1"
                stroke="rgba(88, 212, 235, .55)"
                strokeDasharray="1"
                strokeDashoffset="1"
                strokeWidth="0.7"
              />
            </svg>
            <span>SLMN / {details.label}</span>
          </div>
        </section>
      </main>
    </div>
  );
}
