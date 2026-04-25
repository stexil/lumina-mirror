export default function BriefingScreen({ briefing }) {
  return (
    <section className="mx-auto flex h-full w-full max-w-4xl flex-col justify-center px-16 py-14">
      <p className="font-mono text-xs uppercase tracking-[0.24em] text-mirror-muted">Briefing / AI</p>
      <h1 className="mt-4 text-5xl font-light text-white">Daily signal</h1>

      <div className="mt-14 space-y-8">
        {briefing.map((item) => (
          <article key={item} className="flex gap-5">
            <span className="mt-3 h-2 w-2 shrink-0 rounded-full bg-mirror-accent shadow-glow" />
            <p className="text-3xl font-light leading-snug text-white/78">{item}</p>
          </article>
        ))}
      </div>

      <p className="mt-14 font-mono text-xs uppercase tracking-[0.26em] text-white/30">
        Say 'Mirror' for more context
      </p>
    </section>
  );
}
