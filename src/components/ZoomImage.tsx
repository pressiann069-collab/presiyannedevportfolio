import { useEffect, useState } from "react";

/** Image that opens full size in a lightbox on click (Esc or click to close). */
export function ZoomImage({
  src,
  alt,
  className,
  zoomLabel = "Open full size",
}: {
  src: string;
  alt: string;
  className?: string | undefined;
  zoomLabel?: string;
}) {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);
  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label={`${zoomLabel}: ${alt}`}
        className="group relative block w-full cursor-zoom-in focus-visible:outline-2 focus-visible:outline-primary"
      >
        <img src={src} alt={alt} loading="lazy" className={className} />
        <span className="pointer-events-none absolute right-3 bottom-3 rounded-md bg-background/80 px-2 py-1 font-mono text-[11px] text-foreground opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
          ⤢
        </span>
      </button>
      {open ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={alt}
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-[100] flex cursor-zoom-out items-center justify-center bg-black/90 p-4 sm:p-10"
        >
          <img
            src={src}
            alt={alt}
            className="max-h-full max-w-full rounded-lg object-contain shadow-2xl"
          />
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close"
            className="absolute top-4 right-4 rounded-full border border-border bg-surface px-3 py-1.5 text-sm text-foreground"
          >
            ✕
          </button>
        </div>
      ) : null}
    </>
  );
}
