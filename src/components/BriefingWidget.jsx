export default function BriefingWidget({ briefing }) {
  return (
    <section className="mirror-panel rounded-2xl p-6">
      <p className="font-mono text-xs uppercase tracking-[0.22em] text-mirror-muted">Daily Briefing</p>
      <ul className="mt-5 space-y-4">
        {briefing.map((item) => (
          <li key={item} className="flex gap-3 text-lg font-light leading-relaxed text-white/86">
            <span className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-mirror-accent shadow-glow" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
