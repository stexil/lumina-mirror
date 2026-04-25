export default function PresenceToggleDevTool({ presenceDetected, onToggle }) {
  return (
    <button
      type="button"
      onClick={onToggle}
      className="fixed bottom-5 right-5 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 font-mono text-xs uppercase tracking-[0.18em] text-white/60 backdrop-blur-md transition hover:border-mirror-accent/40 hover:text-mirror-accent"
      aria-pressed={presenceDetected}
    >
      P: {presenceDetected ? 'active' : 'idle'}
    </button>
  );
}
