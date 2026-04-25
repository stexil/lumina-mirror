export default function CalendarScreen({ events }) {
  return (
    <section className="mx-auto flex h-full w-full max-w-4xl flex-col justify-center px-16 py-14">
      <p className="font-mono text-xs uppercase tracking-[0.24em] text-mirror-muted">Calendar</p>
      <h1 className="mt-4 text-5xl font-light text-white">Upcoming</h1>

      <div className="mt-14 space-y-9">
        {events.map((event) => (
          <article key={`${event.time}-${event.title}`} className="grid grid-cols-[6rem_1fr] gap-8">
            <time className="font-mono text-lg text-mirror-accent/80">{event.time}</time>
            <div>
              <h2 className="text-3xl font-light leading-tight text-white/88">{event.title}</h2>
              <p className="mt-2 text-lg text-mirror-muted">{event.meta}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
