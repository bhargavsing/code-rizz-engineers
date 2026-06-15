import { useEffect, useMemo, useState } from 'react';
import { fetchActivityHeatmap } from '../services/activityService';

const DAY_MS = 24 * 60 * 60 * 1000;
const dateKey = (date) => date.toISOString().slice(0, 10);

const getIntensity = (count) => {
  if (count === 0) return 0;
  if (count <= 2) return 1;
  if (count <= 5) return 2;
  if (count <= 9) return 3;
  return 4;
};

function ActivityHeatmap({ isDark }) {
  const [activity, setActivity] = useState([]);
  const [summary, setSummary] = useState({ totalSubmissions: 0, totalActiveDays: 0, maxStreak: 0 });
  const [error, setError] = useState('');
  const [hovered, setHovered] = useState(null);

  useEffect(() => {
    fetchActivityHeatmap()
      .then((data) => {
        setActivity(data.activity);
        setSummary(data.summary);
      })
      .catch((requestError) => setError(requestError.message));
  }, []);

  const { weeks, monthLabels } = useMemo(() => {
    if (!activity.length) return { weeks: [], monthLabels: [] };
    const counts = new Map(activity.map((item) => [item.date, item.activityCount]));
    const first = new Date(`${activity[0].date}T00:00:00.000Z`);
    first.setUTCDate(first.getUTCDate() - first.getUTCDay());
    const last = new Date(`${activity.at(-1).date}T00:00:00.000Z`);
    last.setUTCDate(last.getUTCDate() + (6 - last.getUTCDay()));

    const days = [];
    for (let cursor = new Date(first); cursor <= last; cursor = new Date(cursor.getTime() + DAY_MS)) {
      const key = dateKey(cursor);
      days.push({ date: key, activityCount: counts.get(key) || 0, inRange: counts.has(key) });
    }

    const grouped = Array.from({ length: Math.ceil(days.length / 7) }, (_, index) => days.slice(index * 7, index * 7 + 7));
    const labels = grouped.map((week, index) => {
      const firstDay = new Date(`${week[0].date}T00:00:00.000Z`);
      const previous = index ? new Date(`${grouped[index - 1][0].date}T00:00:00.000Z`) : null;
      return {
        label: !previous || firstDay.getUTCMonth() !== previous.getUTCMonth()
          ? firstDay.toLocaleString('en', { month: 'short', timeZone: 'UTC' })
          : '',
        index,
      };
    });

    return { weeks: grouped, monthLabels: labels };
  }, [activity]);

  const colors = isDark
    ? ['rgba(255,255,255,.06)', '#064e3b', '#047857', '#10b981', '#6ee7b7']
    : ['#f1f5f9', '#bbf7d0', '#4ade80', '#16a34a', '#166534'];

  return (
    <section className="dashboard-card mt-6 rounded-[28px] border p-5 sm:p-7">
      <div className={`flex flex-col gap-5 border-b pb-5 sm:flex-row sm:items-center sm:justify-between ${isDark ? 'border-white/[0.06]' : 'border-slate-200'}`}>
        <p className="text-base font-semibold">
          <strong className="text-xl font-black">{summary.totalSubmissions}</strong>{' '}
          submissions in the past one year
        </p>
        <div className="flex divide-x text-sm" style={{ borderColor: 'var(--dashboard-border)' }}>
          <div className="pr-5">
            <p className="dashboard-muted text-xs">Total active days</p>
            <p className="mt-1 font-black">{summary.totalActiveDays}</p>
          </div>
          <div className="pl-5">
            <p className="dashboard-muted text-xs">Max streak</p>
            <p className="mt-1 font-black">{summary.maxStreak}</p>
          </div>
        </div>
      </div>

      {error ? (
        <p className="dashboard-muted mt-6 text-sm">{error}</p>
      ) : (
        <div className="mt-6 overflow-x-auto pb-2">
          <div className="relative min-w-[760px]">
            <div className="flex gap-2">
              <div className="grid w-6 grid-rows-7 gap-1 text-[9px]">
                {['', 'Mon', '', 'Wed', '', 'Fri', ''].map((label, index) => <span key={`${label}-${index}`} className="dashboard-muted">{label}</span>)}
              </div>
              <div className="grid flex-1 gap-1" style={{ gridTemplateColumns: `repeat(${weeks.length || 53}, minmax(0, 1fr))` }}>
                {weeks.map((week, weekIndex) => (
                  <div key={weekIndex} className="grid grid-rows-7 gap-1">
                    {week.map((day) => (
                      <button
                        key={day.date}
                        type="button"
                        aria-label={`${day.activityCount} activities on ${day.date}`}
                        onMouseEnter={(event) => setHovered({ ...day, x: event.clientX, y: event.clientY })}
                        onMouseLeave={() => setHovered(null)}
                        className="aspect-square min-h-[10px] rounded-[3px] outline-none ring-emerald-400 focus:ring-2"
                        style={{ backgroundColor: day.inRange ? colors[getIntensity(day.activityCount)] : 'transparent' }}
                      />
                    ))}
                  </div>
                ))}
              </div>
            </div>
            <div className="ml-8 mt-2 grid gap-1" style={{ gridTemplateColumns: `repeat(${weeks.length || 53}, minmax(0, 1fr))` }}>
              {monthLabels.map(({ label, index }) => <span key={`${label}-${index}`} className="dashboard-muted text-[9px]">{label}</span>)}
            </div>
            {hovered && (
              <div className="pointer-events-none fixed z-50 -translate-x-1/2 -translate-y-full rounded-md bg-slate-950 px-2.5 py-1.5 text-[10px] text-white shadow-xl"
                style={{ left: hovered.x, top: hovered.y - 8 }}>
                {hovered.activityCount} submissions on {hovered.date}
              </div>
            )}
          </div>
        </div>
      )}

      <div className="dashboard-muted mt-3 flex items-center justify-end gap-1 text-[10px]">
        Less {colors.map((color) => <span key={color} className="h-3 w-3 rounded-[3px]" style={{ backgroundColor: color }} />)} More
      </div>
    </section>
  );
}

export default ActivityHeatmap;
