import {
  CartesianGrid,
  Line,
  LineChart,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'

export function WeatherAnalyticsDashboard({ forecast, loading, error }) {
  return (
    <section className="glass-card glass-card-hover p-4 sm:p-5">
      <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-base font-semibold text-slate-900 transition-colors dark:text-white">
            7-Day Forecast Analytics
          </h2>
          <p className="text-sm text-slate-600 transition-colors dark:text-slate-400">
            Temperature trend graph for the selected location.
          </p>
        </div>
        <span className="self-start rounded-full border border-slate-300/60 bg-white/70 px-2 py-1 text-xs text-slate-600 dark:border-white/10 dark:bg-white/5 dark:text-slate-300">
          {loading ? 'Loading' : error ? 'Error' : forecast.length ? 'Live' : 'Idle'}
        </span>
      </div>

      {error ? (
        <div className="mt-4 rounded-xl border border-rose-500/40 bg-rose-500/10 p-3 text-xs text-rose-200">
          {error}
        </div>
      ) : loading ? (
        <div className="mt-4 h-72 w-full animate-pulse rounded-xl border border-slate-300/60 bg-white/60 dark:border-white/10 dark:bg-slate-950/30" />
      ) : (
        <div className="mt-4 h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={forecast}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
              <XAxis dataKey="dayLabel" stroke="#94a3b8" tickLine={false} axisLine={false} />
              <YAxis
                stroke="#94a3b8"
                tickLine={false}
                axisLine={false}
                unit="°C"
                domain={['dataMin - 2', 'dataMax + 2']}
              />
              <Tooltip
                cursor={{ stroke: '#38bdf8', strokeWidth: 1 }}
                contentStyle={{
                  borderRadius: '0.75rem',
                  border: '1px solid rgba(255,255,255,0.1)',
                  backgroundColor: 'rgba(15,23,42,0.95)',
                  color: '#f8fafc',
                }}
              />
              <Line
                type="monotone"
                dataKey="avgTemp"
                name="Avg Temp"
                stroke="#38bdf8"
                strokeWidth={3}
                dot={{ r: 4, fill: '#38bdf8' }}
                activeDot={{ r: 6 }}
              />
              <Line
                type="monotone"
                dataKey="maxTemp"
                name="Max Temp"
                stroke="#f97316"
                strokeWidth={2}
                dot={false}
              />
              <Line
                type="monotone"
                dataKey="minTemp"
                name="Min Temp"
                stroke="#22c55e"
                strokeWidth={2}
                dot={false}
              />
              <Legend />
            </LineChart>
          </ResponsiveContainer>
        </div>
      )}

      {!loading && !error && forecast.length === 0 ? (
        <div className="mt-4 rounded-xl border border-slate-300/60 bg-white/60 p-3 text-sm text-slate-600 dark:border-white/10 dark:bg-slate-950/30 dark:text-slate-400">
          Click the map or search for a place to load 7-day forecast analytics.
        </div>
      ) : null}
    </section>
  )
}

