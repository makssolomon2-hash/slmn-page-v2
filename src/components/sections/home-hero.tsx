import ActionLink from "@/components/ui/action-link";

export default function HomeHero() {
  return (
    <section
      aria-labelledby="hero-title"
      className="relative grid min-h-[min(830px,calc(100svh-74px))] place-items-center overflow-hidden px-5 py-24 text-center"
      id="main-hero"
    >
      <div className="absolute inset-0 bg-[var(--ambient-veil)]" />
      <div className="relative z-[1] mx-auto w-full max-w-[900px]" data-hero-intro>
        <p
          className="mx-auto mb-7 inline-flex w-fit items-center gap-2.5 whitespace-nowrap rounded-full border border-cyan-100/20 bg-black/55 px-4 py-2 text-[8px] font-semibold tracking-[0.13em] text-cyan-50/80 shadow-[0_0_24px_rgba(0,200,232,0.09),inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-md sm:text-[10px]"
          data-intro-kicker
        >
          <span aria-hidden="true" className="size-[7px] rounded-full bg-cyan-300 shadow-[0_0_13px_rgba(0,200,232,0.5)]" />
          FRONTEND DEVELOPER
        </p>
        <h1 aria-label="Building across code and sound." className="text-[clamp(2.8rem,9vw,4.4rem)] font-extrabold leading-[0.99] tracking-[-0.045em] text-slate-50 [perspective:900px] sm:text-[64px] lg:text-[82px] xl:text-[94px]" id="hero-title">
          Building across code{" "}
          <br />
          <span className="text-cyan-300">and sound.</span>
        </h1>
        <p className="mx-auto mt-7 max-w-[520px] text-sm leading-7 text-slate-300 sm:text-base" data-intro-copy>
          I&apos;m Maks, a creative developer working across web development and sound.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3" data-intro-action>
          <ActionLink href="#development">Explore my work</ActionLink>
          <ActionLink diagonal href="#about" variant="secondary">Get in touch</ActionLink>
        </div>
      </div>
      <span aria-hidden="true" className="absolute bottom-8 right-6 flex items-center gap-2 text-[9px] tracking-[0.12em] text-slate-400 sm:right-12">
        01 <span className="h-px w-[34px] bg-cyan-300" /> 06
      </span>
    </section>
  );
}