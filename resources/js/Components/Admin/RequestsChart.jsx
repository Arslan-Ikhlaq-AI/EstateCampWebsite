import { plural } from '@/lib/admin';
import { cn } from '@/lib/utils';
import { useId, useState } from 'react';

/**
 * The top of the value axis: a round number at or above the busiest day,
 * even, so the middle gridline is a whole number too.
 */
function axisTop(max) {
    if (max <= 2) {
        return 2;
    }

    const magnitude = 10 ** Math.floor(Math.log10(max));
    const top = [1, 2, 4, 5, 10].map((step) => step * magnitude).find((value) => value >= max);

    return top % 2 === 0 ? top : top * 2;
}

/** "Mon 8 Dec" → "8 Dec", for the labels along the bottom. */
function shortDate(label) {
    return label.split(' ').slice(1).join(' ');
}

/**
 * Demo requests per day as columns, one series in the brand's blue.
 * Pointing at a day, or moving along with the arrow keys, shows its count;
 * a table carries every value for screen readers.
 */
export default function RequestsChart({ data }) {
    const id = useId();
    const [active, setActive] = useState(null);
    const max = Math.max(0, ...data.map((day) => day.count));
    const top = axisTop(max);
    const ticks = [0, top / 2, top];
    const labelled = new Set([0, 7, 14, 21, data.length - 1]);
    const activeDay = active === null ? null : data[active];

    const move = (event) => {
        const step = { ArrowLeft: -1, ArrowRight: 1, Home: -Infinity, End: Infinity }[event.key];

        if (step === undefined) {
            return;
        }

        event.preventDefault();
        setActive((current) => Math.min(data.length - 1, Math.max(0, (current ?? data.length) + step)));
    };

    return (
        <figure className="px-5 pt-4 pb-5 sm:px-6">
            <div className="relative h-52 ps-8 sm:h-60">
                {ticks.map((tick) => (
                    <div key={tick} aria-hidden="true" className="absolute inset-x-0 ms-8 border-t border-slate-100" style={{ bottom: `${(tick / top) * 100}%` }}>
                        <span className="absolute -start-8 w-6 -translate-y-1/2 text-end text-[0.6875rem] text-slate-400 tabular-nums">{tick}</span>
                    </div>
                ))}

                <div
                    tabIndex={0}
                    role="group"
                    aria-label="Requests per day. Use the arrow keys to read each day."
                    aria-describedby={`${id}-readout`}
                    onKeyDown={move}
                    onFocus={() => setActive((current) => current ?? data.length - 1)}
                    onBlur={() => setActive(null)}
                    onMouseLeave={() => setActive(null)}
                    className="absolute inset-0 start-8 flex items-end gap-0.5 rounded-md outline-none focus-visible:ring-3 focus-visible:ring-ring/40"
                >
                    {data.map((day, index) => {
                        const isActive = index === active;

                        return (
                            <div key={day.date} onMouseEnter={() => setActive(index)} className={cn('relative flex h-full flex-1 items-end justify-center rounded-t-md transition-colors', isActive && 'bg-slate-100/70')}>
                                {day.count > 0 && (
                                    <span
                                        aria-hidden="true"
                                        className={cn('w-[70%] max-w-6 rounded-t-[4px] transition-colors', isActive ? 'bg-brand-royal' : 'bg-brand-blue')}
                                        style={{ height: `${(day.count / top) * 100}%` }}
                                    />
                                )}
                                {isActive && (
                                    <span
                                        aria-hidden="true"
                                        className={cn(
                                            'pointer-events-none absolute z-10 flex flex-col rounded-lg bg-white px-3 py-2 whitespace-nowrap shadow-lg ring-1 shadow-brand-navy/10 ring-slate-200',
                                            index < 4 ? 'start-0' : index > data.length - 5 ? 'end-0' : 'left-1/2 -translate-x-1/2',
                                        )}
                                        style={{ bottom: `calc(${(day.count / top) * 100}% + 0.5rem)` }}
                                    >
                                        <span className="text-sm font-semibold text-slate-900 tabular-nums">{plural(day.count, 'request')}</span>
                                        <span className="text-xs text-slate-500">{day.label}</span>
                                    </span>
                                )}
                            </div>
                        );
                    })}
                </div>

                {max === 0 && <p className="absolute inset-0 start-8 grid place-items-center text-sm text-slate-400">No demo requests in this period yet.</p>}
            </div>

            <div aria-hidden="true" className="relative ms-8 mt-2 h-4">
                {data.map(
                    (day, index) =>
                        labelled.has(index) && (
                            <span
                                key={day.date}
                                className={cn('absolute text-[0.6875rem] whitespace-nowrap text-slate-400', index === 0 ? 'start-0' : index === data.length - 1 ? 'end-0' : '-translate-x-1/2')}
                                style={index === 0 || index === data.length - 1 ? undefined : { left: `${((index + 0.5) / data.length) * 100}%` }}
                            >
                                {shortDate(day.label)}
                            </span>
                        ),
                )}
            </div>

            <p id={`${id}-readout`} aria-live="polite" className="sr-only">
                {activeDay ? `${activeDay.label}: ${plural(activeDay.count, 'request')}` : ''}
            </p>

            {/* A table ignores the 1px box sr-only gives it, so a div hides it instead. */}
            <div className="sr-only">
                <table>
                    <caption>Demo requests per day</caption>
                    <thead>
                        <tr>
                            <th scope="col">Day</th>
                            <th scope="col">Requests</th>
                        </tr>
                    </thead>
                    <tbody>
                        {data.map((day) => (
                            <tr key={day.date}>
                                <td>{day.label}</td>
                                <td>{day.count}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </figure>
    );
}
