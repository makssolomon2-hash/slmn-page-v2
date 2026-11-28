import gsap from "gsap";
import { SplitText } from "gsap/SplitText";

export function createTextIntro(
  root: HTMLElement,
  title: HTMLElement,
  desktop: boolean,
  trigger?: HTMLElement,
) {
  const label = title.getAttribute("aria-label");
  const split = new SplitText(title, { type: desktop ? "chars" : "words", aria: "auto" });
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
      filter: "blur(4px)",
      duration: 0.55,
      stagger: 0.1,
    })
    .from(
      title,
      {
        filter: desktop ? "blur(8px)" : "blur(4px)",
        textShadow: "0 0 18px rgba(0, 200, 232, 0.55)",
        duration: 0.82,
      },
      "-=0.22",
    )
    .from(
      desktop ? split.chars : split.words,
      {
        autoAlpha: 0,
        yPercent: 105,
        rotateX: -38,
        duration: 0.82,
        stagger: desktop ? 0.018 : 0.06,
        ease: "power4.out",
      },
      "<",
    )
    .from(
      root.querySelectorAll("[data-intro-copy]"),
      { autoAlpha: 0, y: 14, filter: "blur(5px)", duration: 0.7, stagger: 0.1 },
      "-=0.3",
    )
    .from(
      root.querySelectorAll("[data-intro-action]"),
      { autoAlpha: 0, y: 10, filter: "blur(4px)", duration: 0.55 },
      "-=0.22",
    );

  return () => {
    intro.scrollTrigger?.kill();
    intro.kill();
    split.revert();
  };
}
