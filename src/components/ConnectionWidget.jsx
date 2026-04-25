// Compact home-screen preview for the Connection screen.
// Click navigates to the full screen; keyboard shortcut is shown as a hint.
export default function ConnectionWidget({ connection, onNavigate }) {
  return (
    <button
      onClick={() => onNavigate?.('connection')}
      className="group flex items-center gap-4 text-left"
      aria-label="Open connection moment"
    >
      {/* Avatar with warm halo */}
      <div className="relative shrink-0">
        <div
          aria-hidden
          className="absolute inset-0 scale-125 rounded-full blur-md opacity-20 transition-opacity duration-500 group-hover:opacity-40"
          style={{ background: 'rgba(232, 180, 160, 1)' }}
        />
        <img
          src={connection.imageUrl}
          alt=""
          width={40}
          height={40}
          loading="lazy"
          decoding="async"
          className="relative h-10 w-10 rounded-full object-cover ring-1 ring-mirror-warm/25"
        />
      </div>

      {/* Text */}
      <div className="min-w-0">
        <p className="font-mono text-[0.62rem] uppercase tracking-[0.2em] text-mirror-warm/55">
          Moment
        </p>
        <p className="mt-0.5 text-sm font-light leading-snug text-white/48 transition-colors duration-300 group-hover:text-white/68">
          {connection.senderName}: has sent you a pulse! 
        </p>
      </div>
    </button>
  );
}
