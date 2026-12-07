import { useState } from "react";
import { ZoomImage } from "@/components/ZoomImage";

type Img = { src: string; alt: string; label: string };

/** Drag-to-compare before/after slider (both images must share the same aspect ratio),
 *  with the two full-size images below it that open in the lightbox. */
export function BeforeAfter({
  before,
  after,
  caption,
  hint,
}: {
  before: Img;
  after: Img;
  caption?: string | undefined;
  hint: string;
}) {
  const [pos, setPos] = useState(50);
  return (
    <figure>
      <div className="relative overflow-hidden rounded-lg border border-border bg-surface select-none">
        <img src={after.src} alt={after.alt} loading="lazy" className="block h-auto w-full" />
        <img
          src={before.src}
          alt={before.alt}
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover"
          style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
        />
        <div
          className="pointer-events-none absolute inset-y-0 w-0.5 bg-white shadow-[0_0_8px_rgba(0,0,0,.6)]"
          style={{ left: `${pos}%` }}
        >
          <span className="absolute top-1/2 left-1/2 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-sm font-semibold text-black shadow">
            ⇆
          </span>
        </div>
        <span className="label-mono absolute top-3 left-3 rounded bg-background/80 px-2 py-1 text-foreground">
          {before.label}
        </span>
        <span className="label-mono absolute top-3 right-3 rounded bg-primary px-2 py-1 text-primary-foreground">
          {after.label}
        </span>
        <input
          type="range"
          min={0}
          max={100}
          value={pos}
          onChange={(e) => setPos(Number(e.target.value))}
          aria-label={hint}
          className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
        />
      </div>
      <figcaption className="mt-2 text-xs text-muted-foreground">
        {hint}
        {caption ? ` · ${caption}` : ""}
      </figcaption>
      <div className="mt-4 grid grid-cols-2 gap-3">
        {[before, after].map((m) => (
          <div key={m.src}>
            <ZoomImage
              src={m.src}
              alt={m.alt}
              className="aspect-[3/2] w-full rounded-lg border border-border object-cover"
            />
            <p className="label-mono mt-1.5">{m.label}</p>
          </div>
        ))}
      </div>
    </figure>
  );
}
