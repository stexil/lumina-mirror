export default function WeatherWidget({ weather }) {
  return (
    <section className="mirror-panel rounded-2xl p-6">
      <div className="flex items-start justify-between gap-5">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-mirror-muted">Weather</p>
          <h2 className="mt-3 text-5xl font-light text-white">{weather.temperature}°</h2>
          <p className="mt-2 text-lg text-mirror-soft">{weather.condition}</p>
        </div>
        <div className="rounded-full border border-mirror-accent/30 px-3 py-1 font-mono text-xs uppercase tracking-[0.18em] text-mirror-accent">
          {weather.location}
        </div>
      </div>
      <div className="mt-7 grid grid-cols-2 gap-4 text-sm text-mirror-muted">
        <Metric label="Feels" value={`${weather.feelsLike}°`} />
        <Metric label="High / Low" value={`${weather.high}° / ${weather.low}°`} />
        <Metric label="Humidity" value={`${weather.humidity}%`} />
        <Metric label="Wind" value={weather.wind} />
      </div>
    </section>
  );
}

function Metric({ label, value }) {
  return (
    <div>
      <p className="font-mono text-[0.68rem] uppercase tracking-[0.18em] text-mirror-muted/75">{label}</p>
      <p className="mt-1 text-base text-white/88">{value}</p>
    </div>
  );
}
