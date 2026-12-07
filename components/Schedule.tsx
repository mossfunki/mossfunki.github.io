import { experience } from '@/lib/data';

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

function monthIndex(label: string, origin: number): number {
  if (label === 'Present') {
    const now = new Date();
    return (now.getFullYear() - origin) * 12 + now.getMonth();
  }
  const [mon, year] = label.split(' ');
  return (Number(year) - origin) * 12 + MONTHS.indexOf(mon);
}

/**
 * Month-by-month bar chart of each role, like a production schedule.
 * It makes the concurrent contract roles readable at a glance.
 */
export default function Schedule() {
  const origin = Math.min(...experience.map((e) => Number(e.start.split(' ')[1])));
  const rows = experience.map((e) => ({
    key: `${e.short}-${e.start}`,
    label: e.short,
    current: e.end === 'Present',
    start: monthIndex(e.start, origin),
    end: monthIndex(e.end, origin),
  }));
  const span = Math.max(...rows.map((r) => r.end)) + 1;
  const years = Array.from({ length: Math.ceil(span / 12) }, (_, i) => origin + i);

  return (
    <figure className="mt-8" aria-hidden="true">
      <div className="grid grid-cols-[7.5rem_1fr] gap-x-4 text-sm sm:grid-cols-[9rem_1fr]">
        <div />
        <div className="relative h-6">
          {years.map((y, i) => (
            <span
              key={y}
              className="absolute top-0 tabular-nums text-slate"
              style={{ left: `${((i * 12) / span) * 100}%` }}
            >
              {y}
            </span>
          ))}
        </div>

        {rows.map((r) => (
          <div key={r.key} className="contents">
            <div className="truncate py-1.5 text-slate">{r.label}</div>
            <div className="relative flex items-center py-1.5">
              {years.slice(1).map((_, i) => (
                <span
                  key={i}
                  className="absolute inset-y-0 w-px bg-rule"
                  style={{ left: `${(((i + 1) * 12) / span) * 100}%` }}
                />
              ))}
              <span
                className={`relative block h-3 flex-none rounded-[2px] ${r.current ? 'bg-primer' : 'bg-bar'}`}
                style={{
                  marginLeft: `${(r.start / span) * 100}%`,
                  width: `${((r.end - r.start + 1) / span) * 100}%`,
                }}
              />
            </div>
          </div>
        ))}
      </div>
      <figcaption className="mt-3 text-sm text-slate">
        Roles by month. The overlapping bars are contract work done alongside other positions.
      </figcaption>
    </figure>
  );
}
