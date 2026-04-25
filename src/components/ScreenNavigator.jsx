export default function ScreenNavigator({ screens, activeScreenId }) {
  return (
    <nav className="fixed bottom-9 left-1/2 z-20 flex -translate-x-1/2 items-center gap-3">
      {screens.map((screen, index) => {
        const isActive = screen.id === activeScreenId;

        return (
          <div key={screen.id} className="flex items-center gap-2">
            <span
              className={[
                'h-1.5 rounded-full transition-all duration-300',
                isActive ? 'w-7 bg-mirror-accent shadow-glow' : 'w-1.5 bg-white/18',
              ].join(' ')}
            />
            <span
              className={[
                'font-mono text-[0.64rem] uppercase tracking-[0.2em] transition-colors duration-300',
                isActive ? 'text-white/58' : 'text-white/22',
              ].join(' ')}
            >
              {index + 1} {screen.label}
            </span>
          </div>
        );
      })}
    </nav>
  );
}
