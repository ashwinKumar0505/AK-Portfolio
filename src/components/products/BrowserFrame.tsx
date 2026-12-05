interface BrowserFrameProps {
  url: string;
  screenshot: string;
  alt: string;
  accentHex: string;
}

export function BrowserFrame({
  url,
  screenshot,
  alt,
  accentHex,
}: BrowserFrameProps) {
  return (
    <div
      className="overflow-hidden rounded-xl border border-line bg-canvas shadow-card"
      style={{ borderTopColor: accentHex }}
    >
      <div className="flex items-center justify-between border-b border-line bg-surface-elevated/80 px-3.5 py-2.5">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-slate-500/40" />
          <span className="h-2.5 w-2.5 rounded-full bg-slate-500/40" />
          <span className="h-2.5 w-2.5 rounded-full bg-slate-500/40" />
        </div>
        <div className="truncate rounded-md border border-line bg-canvas/80 px-3 py-0.5 text-xs text-ink-muted">
          {url}
        </div>
        <div className="w-8" aria-hidden="true" />
      </div>
      <div className="aspect-[16/10] w-full overflow-hidden bg-surface">
        <img
          src={screenshot}
          alt={alt}
          width={1280}
          height={800}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover object-top transition-transform duration-300 ease-out group-hover:scale-[1.015]"
        />
      </div>
    </div>
  );
}
