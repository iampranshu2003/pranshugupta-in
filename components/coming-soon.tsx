export function ComingSoon({ children }: { children: React.ReactNode }) {
  return (
    <div className="shade mt-10 rounded-[28px] bg-panel p-8 shadow-[0_8px_30px_-12px_rgba(27,30,36,0.25)]">
      <p className="inline-flex items-center gap-2 rounded-full bg-tile px-3 py-1 text-xs font-medium">
        <span aria-hidden className="size-1.5 rounded-full bg-primary" />
        Coming soon
      </p>
      <div className="mt-4 max-w-prose text-ink-muted">{children}</div>
    </div>
  );
}
