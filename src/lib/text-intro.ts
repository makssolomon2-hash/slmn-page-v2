import gsap from "gsap";
import { SplitText } from "gsap/SplitText";

export function createTextIntro(
  root: HTMLElement,
  title: HTMLElement,
  desktop: boolean,
  trigger?: HTMLElement,
) {
  const label = title.getAttribute("aria-label");
  const split = new SplitText(title, { type: "chars", aria: "auto" });
  if (label) title.setAttribute("aria-label", label);

  const intro = gsap.timeline({
    defaults: { ease: "power3.out" },
    ...(trigger && {
      scrollTrigger: { trigger, start: "top 90%", once: true },
    }),
  });

  intro
    .from(root.querySelectorAll("[data-intro-kicker]"), {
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
        ...(desktop ? { filter: "blur(8px)" } : {}),
        duration: 0.82,
        stagger: 0.018,
        ease: "power4.out",
      },
      "-=0.22",
    )
    .from(
      root.querySelectorAll("[data-intro-copy]"),
      { autoAlpha: 0, y: 14, duration: 0.6 },
      "-=0.3",
    )
    .from(
      root.querySelectorAll("[data-intro-action]"),
      { autoAlpha: 0, y: 10, duration: 0.5 },
      "-=0.22",
    );

  return () => {
    intro.scrollTrigger?.kill();
    intro.kill();
    split.revert();
  };
}
