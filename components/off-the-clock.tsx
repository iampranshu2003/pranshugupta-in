const columns = [
  {
    index: "01",
    title: "Off the clock",
    body: "Daily gym & lifting (the real reason I'm building Protein Tracker), quick table tennis matches, and hiking in the mountains whenever I escape Delhi.",
  },
  {
    index: "02",
    title: "Highlights",
    body: "1st Place at IEEE Hackathon Jaipur (2023, 1,000+ participants) for a real-time CV road-safety app. Vice President of Technocrats Club, KIET (250+ members).",
  },
  {
    index: "03",
    title: "How I build",
    body: "Kotlin-first, offline-first, and picky about UI feel — whether it's an Android 16 system service at Primebook or a tiny weekend app on my own phone.",
  },
];

export function OffTheClock() {
  return (
    <section aria-labelledby="beyond-code">
      <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <h2
          id="beyond-code"
          className="font-display text-[clamp(2.4rem,5.2vw,4.5rem)] font-semibold leading-[0.92] tracking-[-0.05em] text-ink"
        >
          Beyond code<span className="text-ink-soft">.</span>
        </h2>
        <p className="font-mono text-xs text-ink-muted">
          Notes outside the IDE
        </p>
      </div>

      <div className="grid grid-cols-1 divide-y divide-outline border-y border-outline md:grid-cols-3 md:divide-x md:divide-y-0">
        {columns.map((col) => (
          <div
            key={col.index}
            className="py-6 md:px-7 md:py-8 md:first:pl-0 md:last:pr-0"
          >
            <span className="font-mono text-xs text-brand">{col.index}</span>
            <h3 className="mt-3 font-display text-xl font-semibold tracking-[-0.02em] text-ink">
              {col.title}
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
              {col.body}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
