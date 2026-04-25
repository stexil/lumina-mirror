export default function WeatherScreen({ weather }) {
  return (
    <section className="grid h-full place-items-center px-16 py-14">
      <div className="w-full max-w-3xl">
        <p className="font-mono text-xs uppercase tracking-[0.24em] text-mirror-muted">
          Weather · {weather.location}
        </p>
        <div className="mt-9 flex items-end gap-8">
          <h1 className="text-[clamp(8rem,18vw,16rem)] font-light leading-none text-white drop-shadow-[0_0_34px_rgba(255,255,255,0.14)]">
            {weather.temperature}°
          </h1>
          <div className="pb-8">
            <p className="text-4xl font-light text-white/90">{weather.condition}</p>
            <p className="mt-3 text-xl text-mirror-muted">Feels like {weather.feelsLike}°</p>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-4 gap-8 border-t border-white/10 pt-8">
          <Metric label="High" value={`${weather.high}°`} />
          <Metric label="Low" value={`${weather.low}°`} />
          <Metric label="Humidity" value={`${weather.humidity}%`} />
          <Metric label="Wind" value={weather.wind} />
        </div>

        <div className="mt-14 space-y-3">
          {weather.forecast.map((line) => (
            <p key={line} className="text-2xl font-light text-white/72">
              {line}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}

function Metric({ label, value }) {
  return (
    <div>
      <p className="font-mono text-xs uppercase tracking-[0.18em] text-white/30">{label}</p>
      <p className="mt-2 text-2xl font-light text-white/82">{value}</p>
    </div>
  );
}
