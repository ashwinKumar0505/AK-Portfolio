interface TechTagProps {
  label: string;
  subtle?: boolean;
}

export function TechTag({ label, subtle = false }: TechTagProps) {
  return (
    <span
      className={`inline-flex items-center rounded-md border px-2.5 py-1 text-xs font-medium tracking-normal ${
        subtle
          ? "border-line bg-transparent text-ink-muted"
          : "border-line bg-surface-subtle text-ink-secondary"
      }`}
    >
      {label}
    </span>
  );
}
