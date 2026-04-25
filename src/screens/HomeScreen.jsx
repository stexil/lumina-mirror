import ClockWidget from '../components/ClockWidget.jsx';
import ConnectionWidget from '../components/ConnectionWidget.jsx';

export default function HomeScreen({ weather, tasks, connection, onNavigate }) {
  const nextTasks = tasks.filter((task) => !task.completed).slice(0, 2);

  return (
    <section className="grid h-full grid-cols-[1fr_0.72fr] items-center gap-16 px-16 py-14 portrait:grid-cols-1 portrait:gap-10">
      <div>
        <ClockWidget compact />
        <p className="mt-10 max-w-xl font-mono text-xs uppercase tracking-[0.28em] text-white/32">
          Say 'Mirror' to ask something
        </p>
      </div>

      <div className="ml-auto w-full max-w-md space-y-12">
        <section>
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-mirror-muted">Weather</p>
          <div className="mt-4 flex items-end gap-5">
            <span className="text-7xl font-light leading-none text-white">{weather.temperature}°</span>
            <div className="pb-2">
              <p className="text-2xl font-light text-white/88">{weather.condition}</p>
              <p className="mt-1 text-sm text-mirror-muted">
                {weather.high}° / {weather.low}° · {weather.wind}
              </p>
            </div>
          </div>
        </section>

        <section>
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-mirror-muted">Next</p>
          <div className="mt-5 space-y-5">
            {nextTasks.map((task) => (
              <article key={task.id} className="grid grid-cols-[4.5rem_1fr] gap-4">
                <time className="font-mono text-sm text-mirror-accent/80">{task.due}</time>
                <div>
                  <h2 className="text-xl font-light leading-snug text-white/88">{task.title}</h2>
                  <p className="mt-1 font-mono text-[0.68rem] uppercase tracking-[0.16em] text-white/28">
                    {task.priority}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {connection && (
          <section>
            <ConnectionWidget connection={connection} onNavigate={onNavigate} />
          </section>
        )}
      </div>
    </section>
  );
}
