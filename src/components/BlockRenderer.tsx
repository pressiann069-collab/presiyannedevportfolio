import { file } from "@/content/site";
import type { Block, MediaItem } from "@/content/types";
import { BeforeAfter } from "@/components/BeforeAfter";
import { ZoomImage } from "@/components/ZoomImage";

function Media({ item }: { item: MediaItem }) {
  if (item.kind === "image" && (item.zoom || item.logo)) {
    return (
      <figure className={item.wide ? "sm:col-span-2" : undefined}>
        {item.logo ? (
          <div className="rounded-xl border border-border bg-white p-4 sm:p-6">
            <ZoomImage
              src={file(item.src)}
              alt={item.alt}
              className="mx-auto w-full max-w-[360px]"
            />
          </div>
        ) : (
          <ZoomImage
            src={file(item.src)}
            alt={item.alt}
            className="w-full rounded-lg border border-border bg-surface"
          />
        )}
        {item.caption ? (
          <figcaption className="mt-2 text-xs text-muted-foreground">{item.caption}</figcaption>
        ) : null}
      </figure>
    );
  }
  if (item.kind === "image") {
    return (
      <figure
        className={
          item.wide ? "sm:col-span-2" : item.phone ? "mx-auto w-full max-w-[300px]" : undefined
        }
      >
        <img
          src={file(item.src)}
          alt={item.alt}
          loading="lazy"
          className={`w-full border border-border bg-surface ${item.phone ? "rounded-xl" : "rounded-lg"}`}
        />
        {item.caption ? (
          <figcaption className="mt-2 text-xs text-muted-foreground">{item.caption}</figcaption>
        ) : null}
      </figure>
    );
  }
  return (
    <figure>
      <div className="mx-auto aspect-[9/16] w-full max-w-[280px] overflow-hidden rounded-xl border border-border bg-black">
        <iframe
          src={`https://drive.google.com/file/d/${item.id}/preview`}
          title={item.title}
          allow="autoplay; fullscreen"
          loading="lazy"
          className="h-full w-full"
        />
      </div>
      <figcaption className="mx-auto mt-2 max-w-[280px] text-xs text-muted-foreground">
        {item.caption ?? item.title}{" "}
        <a
          href={`https://drive.google.com/file/d/${item.id}/view`}
          target="_blank"
          rel="noreferrer"
          className="underline-offset-4 hover:text-foreground hover:underline"
        >
          Drive ↗
        </a>
      </figcaption>
    </figure>
  );
}

function Callout({ label, text }: { label: string; text: string }) {
  return (
    <div className="rounded-lg border border-border bg-surface p-5 sm:p-6">
      <p className="label-mono text-primary-soft">{label}</p>
      <p className="mt-2 text-sm leading-relaxed text-foreground/90">{text}</p>
    </div>
  );
}

export function BlockRenderer({ blocks }: { blocks: Block[] }) {
  return (
    <div className="space-y-6">
      {blocks.map((b, i) => {
        switch (b.t) {
          case "p":
            return (
              <p key={i} className="text-base leading-relaxed text-muted-foreground">
                {b.text}
              </p>
            );
          case "lead":
            return (
              <p key={i} className="text-lg leading-relaxed text-foreground sm:text-xl">
                {b.text}
              </p>
            );
          case "quote":
            return (
              <blockquote
                key={i}
                className="border-l-2 border-primary pl-5 text-lg italic leading-relaxed text-foreground"
              >
                {b.text}
              </blockquote>
            );
          case "callout":
            return <Callout key={i} label={b.label} text={b.text} />;
          case "list":
            return (
              <ul key={i} className="space-y-2">
                {b.items.map((it, j) => (
                  <li key={j} className="flex gap-3 text-sm leading-relaxed text-muted-foreground">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-primary" />
                    {it}
                  </li>
                ))}
              </ul>
            );
          case "stats":
            return (
              <div
                key={i}
                className={`grid gap-4 ${
                  b.items.length === 4
                    ? "sm:grid-cols-2 lg:grid-cols-4"
                    : b.items.length === 3
                      ? "sm:grid-cols-3"
                      : "sm:grid-cols-2"
                }`}
              >
                {b.items.map((s, j) => (
                  <div key={j} className="rounded-lg border border-border bg-surface p-5">
                    <p className="font-display text-3xl font-semibold text-foreground">{s.value}</p>
                    <p className="mt-2 text-xs leading-relaxed text-muted-foreground">{s.label}</p>
                  </div>
                ))}
              </div>
            );
          case "table":
            return (
              <div key={i} className="overflow-x-auto rounded-lg border border-border">
                <table
                  className="w-full border-collapse text-left text-sm"
                  style={{ minWidth: Math.max(520, b.head.length * 170) }}
                >
                  <thead>
                    <tr className="bg-surface-2">
                      {b.head.map((h, j) => (
                        <th key={j} className="label-mono px-4 py-3 font-normal">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {b.rows.map((row, j) => (
                      <tr key={j} className="border-t border-border/70">
                        {row.map((cell, k) => (
                          <td
                            key={k}
                            className={
                              k === 0
                                ? "px-4 py-3 font-medium text-foreground"
                                : "px-4 py-3 text-muted-foreground"
                            }
                          >
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );
          case "cards":
            return (
              <div key={i} className="grid gap-4 sm:grid-cols-2">
                {b.items.map((c, j) => (
                  <div key={j} className="rounded-lg border border-border bg-surface p-5">
                    {c.meta ? <p className="label-mono text-primary-soft">{c.meta}</p> : null}
                    <h4 className="mt-2 text-base font-semibold text-foreground">{c.title}</h4>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{c.body}</p>
                  </div>
                ))}
              </div>
            );
          case "flow":
            return (
              <ol key={i} className="grid gap-3 sm:grid-cols-2">
                {b.items.map((f, j) => (
                  <li
                    key={j}
                    className="flex gap-3 rounded-lg border border-border bg-surface px-4 py-3"
                  >
                    <span className="label-mono pt-0.5 text-primary-soft">
                      {String(j + 1).padStart(2, "0")}
                    </span>
                    <span>
                      <span className="block text-sm font-medium text-foreground">{f.title}</span>
                      {f.body ? (
                        <span className="mt-1 block text-xs text-muted-foreground">{f.body}</span>
                      ) : null}
                    </span>
                  </li>
                ))}
              </ol>
            );
          case "twoCol":
            return (
              <div key={i} className="grid gap-4 sm:grid-cols-2">
                {b.cols.map((col, j) => (
                  <div key={j} className="rounded-lg border border-border bg-surface p-5">
                    <h4 className="text-sm font-semibold text-foreground">{col.title}</h4>
                    <ul className="mt-3 space-y-2">
                      {col.items.map((it, k) => (
                        <li
                          key={k}
                          className="flex gap-3 text-sm leading-relaxed text-muted-foreground"
                        >
                          <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-primary" />
                          {it}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            );
          case "keyValue":
            return (
              <div key={i} className="rounded-lg border border-border bg-surface p-5">
                {b.title ? (
                  <h4 className="text-sm font-semibold text-foreground">{b.title}</h4>
                ) : null}
                <dl className="mt-3 divide-y divide-border/70">
                  {b.rows.map((r, j) => (
                    <div
                      key={j}
                      className="grid gap-1 py-3 sm:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] sm:gap-6"
                    >
                      <dt className="text-sm font-medium text-foreground">{r.k}</dt>
                      <dd className="text-sm leading-relaxed text-muted-foreground">{r.v}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            );
          case "media":
            return (
              <div
                key={i}
                className={
                  b.items.every((m) => m.kind === "drive")
                    ? "grid gap-6 sm:grid-cols-3"
                    : "grid gap-6 sm:grid-cols-2"
                }
              >
                {b.items.map((m, j) => (
                  <Media key={j} item={m} />
                ))}
              </div>
            );
          case "compare":
            return (
              <BeforeAfter
                key={i}
                before={{ ...b.before, src: file(b.before.src) }}
                after={{ ...b.after, src: file(b.after.src) }}
                hint={b.hint}
                caption={b.caption}
              />
            );
          default:
            return null;
        }
      })}
    </div>
  );
}
