export default function StatusBar({ statuses, presenceDetected }) {
  const displayStatuses = statuses.map((status) =>
    status.id === 'presence'
      ? {
          ...status,
          value: presenceDetected ? 'Detected' : 'Idle',
          healthy: presenceDetected,
        }
      : status,
  );

  return (
    <section className="flex flex-wrap items-center justify-end gap-3">
      {displayStatuses.map((status) => (
        <div
          key={status.id}
          className="flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.035] px-3 py-2 text-sm text-white/80 backdrop-blur-md"
        >
          <span
            className={[
              'h-2 w-2 rounded-full',
              status.healthy ? 'bg-mirror-accent shadow-[0_0_14px_rgba(125,216,210,0.7)]' : 'bg-white/25',
            ].join(' ')}
          />
          <span className="font-mono text-[0.68rem] uppercase tracking-[0.16em] text-mirror-muted">
            {status.label}
          </span>
          <span className="text-xs text-white/75">{status.value}</span>
        </div>
      ))}
    </section>
  );
}
