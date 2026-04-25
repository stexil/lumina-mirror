export default function CalendarWidget({ events }) {
  return (
    <section className="mirror-panel rounded-2xl p-6">
      <div className="mb-5 flex items-center justify-between">
        <p className="font-mono text-xs uppercase tracking-[0.22em] text-mirror-muted">Today</p>
        <span className="h-px w-20 opacity-70 hairline" />
      </div>
      <div className="space-y-5">
        {events.map((event) => (
          <article key={`${event.time}-${event.title}`} className="grid grid-cols-[4.5rem_1fr] gap-4">
            <time className="font-mono text-sm text-mirror-accent/85">{event.time}</time>
            <div>
              <h3 className="text-lg font-light leading-snug text-white">{event.title}</h3>
              <p className="mt-1 text-sm text-mirror-muted">{event.meta}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
