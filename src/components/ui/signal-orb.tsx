// The record is decorative. Its grooves and tick marks are static geometry, so
// the browser only needs to rotate one layer instead of drawing a WebGL scene.
const ticks = Array.from({ length: 72 }, (_, step) => {
  const angle = (step * Math.PI * 2) / 72;
  const length = 3 + ((step * 13) % 7) * 1.2;
  const point = (r: number) =>
    `${(Math.cos(angle) * r).toFixed(2)} ${(Math.sin(angle) * r).toFixed(2)}`;
  return `M${point(134)}L${point(134 + length)}`;
}).join("");

export default function SignalOrb() {
  return (
    <div
      aria-hidden="true"
      className="relative aspect-square w-full max-w-[280px] justify-self-center [content-visibility:auto]"
    >
      <div className="size-full [transform:perspective(440px)_rotateX(-17deg)_rotateY(-26deg)_rotateZ(9deg)]">
        <div className="absolute inset-[11%] rounded-full bg-[radial-gradient(ellipse_at_24%_18%,#194350,#111d23_44%,#06090c_85%)] shadow-[inset_0_1px_1px_#5b929c,0_4px_0_#071012,0_12px_30px_#0009]" />
        <svg
          className="relative size-full motion-safe:animate-spin motion-safe:[animation-direction:reverse] motion-safe:[animation-duration:17.95s]"
          fill="none"
          viewBox="-164 -164 328 328"
        >
          <g stroke="#73c7d4" strokeOpacity="0.42">
            {Array.from({ length: 16 }, (_, i) => <circle key={i} r={49 + i * 4.5} />)}
            <path d={ticks} />
          </g>
          <circle r="37" fill="#00aec7" />
          <circle r="3.5" fill="#071115" />
          <path d="M13.5 -10h13" stroke="#d9fbff" strokeWidth="2.5" />
        </svg>
      </div>
    </div>
  );
}
