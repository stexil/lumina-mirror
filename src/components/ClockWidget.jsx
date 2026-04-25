import { useEffect, useMemo, useState } from 'react';

function getNow() {
  return new Date();
}

export default function ClockWidget({ compact = false }) {
  const [now, setNow] = useState(getNow);

  useEffect(() => {
    const timer = window.setInterval(() => setNow(getNow()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  const time = useMemo(
    () =>
      new Intl.DateTimeFormat('en', {
        hour: 'numeric',
        minute: '2-digit',
      }).format(now),
    [now],
  );

  const date = useMemo(
    () =>
      new Intl.DateTimeFormat('en', {
        weekday: 'long',
        month: 'long',
        day: 'numeric',
      }).format(now),
    [now],
  );

  return (
    <section className={compact ? 'text-left' : 'text-center'}>
      <p className="mb-3 font-mono text-xs uppercase tracking-[0.32em] text-mirror-accent/80">
        Lumina
      </p>
      <h1
        className={[
          'font-display font-medium leading-none text-white drop-shadow-[0_0_30px_rgba(255,255,255,0.16)]',
          compact ? 'text-[clamp(5.5rem,12vw,10rem)]' : 'text-[clamp(7rem,19vw,18rem)]',
        ].join(' ')}
      >
        {time}
      </h1>
      <p className="mt-5 text-[clamp(1.15rem,2vw,2rem)] font-light text-mirror-soft/82">
        {date}
      </p>
    </section>
  );
}
