"use client";

import { Fragment, type CSSProperties } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import SiteHeader from "@/components/layout/site-header";
import { ArrowIcon } from "@/components/ui/icons";
import HeroWorld from "@/components/ui/hero-world";
import "./coming-soon-page.css";

type ComingSoonSection = "development" | "music" | "studio" | "learn" | "video";

const sections: Record<ComingSoonSection, { number: string; label: string; title: string }> = {
  development: { number: "01", label: "DEVELOPMENT", title: "development" },
  music: { number: "02", label: "MUSIC", title: "music" },
  studio: { number: "03", label: "STUDIO", title: "studio" },
  learn: { number: "04", label: "LEARN", title: "learning" },
  video: { number: "05", label: "VIDEO", title: "video" },
};

const headline = ["Oh, this content", "is not here yet."];
const words = (line: string) => line.split(" ");
const letters = (line: string) => line.replaceAll(" ", "");

// Give the browser both breakpoints' stagger indices without measuring the DOM.
// The cyan line continues the first line's sequence.
function titleLine(line: string, previous = "") {
  const wordOffset = previous ? words(previous).length : 0;
  let letterIndex = letters(previous).length;

  return words(line).map((word, index) => {
    const start = letterIndex;
    letterIndex += word.length;
    return (
      <Fragment key={index}>
        {index > 0 && " "}
        <span data-word="" style={{ "--word": wordOffset + index } as CSSProperties}>
          {Array.from(word, (letter, i) => (
            <span key={i} data-letter="" style={{ "--letter": start + i } as CSSProperties}>
              {letter}
            </span>
          ))}
        </span>
      </Fragment>
    );
  });
}

const firstLine = titleLine(headline[0]);
const secondLine = titleLine(headline[1], headline[0]);
const title = headline.join(" ");
const stagger = {
  "--word-tail": `${(words(title).length - 1) * 60}ms`,
  "--letter-tail": `${(letters(title).length - 1) * 18}ms`,
} as CSSProperties;

export default function ComingSoonPage({ section }: { section: ComingSoonSection }) {
  const details = sections[section];
  const titleId = `${section}-coming-soon-title`;
  const isInactive = usePathname() !== `/${section}`;

  return (
    <div
      aria-hidden={isInactive}
      className="site-shell min-h-svh coming-soon-page"
      inert={isInactive}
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
        <section aria-labelledby={titleId} className="mx-auto w-full max-w-[920px]" style={stagger}>
          <div
            className="mb-8 inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/[0.035] px-4 py-2 text-[9px] font-semibold tracking-[0.16em] text-slate-400 backdrop-blur-xl"
            data-intro-kicker
          >
            <span className="size-1.5 rounded-full bg-cyan-300 shadow-[0_0_12px_rgba(0,200,232,0.65)]" />
            {details.number} / {details.label}
          </div>

          <p className="mb-5 text-[9px] font-semibold tracking-[0.28em] text-cyan-200/80" data-intro-kicker>
            COMING SOON
          </p>

          <h1
            aria-label={title}
            className="mx-auto max-w-[850px] text-balance text-[clamp(2.65rem,8vw,6.6rem)] font-semibold leading-[0.98] tracking-[-0.065em] text-white [perspective:900px]"
            id={titleId}
          >
            <span aria-hidden="true">{firstLine}</span>{" "}
            <span aria-hidden="true" className="block text-cyan-200/90">{secondLine}</span>
          </h1>

          <p
            className="mx-auto mt-7 max-w-[440px] text-sm leading-7 text-slate-400 sm:mt-8 sm:text-base"
            data-intro-copy
          >
            I&apos;m still shaping the {details.title} space. Check back soon.
          </p>

          <Link
            className="group mt-8 inline-flex min-h-11 items-center gap-3 rounded-full border border-white/10 bg-white/[0.035] px-5 text-xs font-medium text-slate-200 transition-colors hover:border-cyan-100/25 hover:bg-cyan-100/[0.06] hover:text-white focus-visible:outline"
            data-intro-action
            href="/"
          >
            Back to home
            <ArrowIcon diagonal className="size-3.5 text-cyan-200 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>

          <div className="mx-auto mt-12 flex max-w-[250px] items-center gap-3 text-[8px] tracking-[0.2em] text-slate-400 sm:mt-16" data-intro-copy>
            <svg aria-hidden="true" className="h-5 flex-1 overflow-visible" viewBox="0 0 100 20">
              <path
                d="M1 10h22l6-6 10 12 8-8 7 3h45"
                data-coming-soon-trace
                fill="none"
                pathLength="1"
                stroke="rgba(88, 212, 235, .55)"
                strokeDasharray="1"
                strokeDashoffset="0"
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
