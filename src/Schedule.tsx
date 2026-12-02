'use client';

import { list, parseEventDate, text, type ScheduleItem } from './fields';
import { useNhungHy } from './context';
import Reveal from './Reveal';

function MonthCalendar({ date }: { date: Date }) {
  const { t, lang } = useNhungHy();
  const year = date.getFullYear();
  const month = date.getMonth();
  const first = new Date(year, month, 1);
  const startPad = (first.getDay() + 6) % 7;
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const eventDay = date.getDate();
  const dow = lang === 'en' ? ['M', 'T', 'W', 'T', 'F', 'S', 'S'] : ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'];
  const label =
    lang === 'en'
      ? date.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })
      : `Tháng ${month + 1} · ${year}`;

  const cells: Array<number | null> = [
    ...Array.from({ length: startPad }, () => null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];

  return (
    <div className="nh-cal" aria-label={t.calendar}>
      <p className="nh-cal__head">{label}</p>
      <div className="nh-cal__grid">
        {dow.map((d, i) => (
          <span className="nh-cal__dow" key={`${d}-${i}`}>
            {d}
          </span>
        ))}
        {cells.map((day, i) =>
          day == null ? (
            <span key={`e-${i}`} />
          ) : (
            <span key={day} className={`nh-cal__day${day === eventDay ? ' is-event' : ''}`}>
              {day}
            </span>
          ),
        )}
      </div>
    </div>
  );
}

export default function Schedule() {
  const { data, t } = useNhungHy();
  const items = list<ScheduleItem>(data.schedule).filter((s) => text(s.label));
  const eventDate = parseEventDate(data.eventDate);

  if (!items.length && !eventDate) return null;

  return (
    <section className="nh-section nh-velvet" id="nh-schedule">
      {items.length ? (
        <>
          <p className="nh-kicker">{t.schedule}</p>
          <h2 className="nh-title">{t.schedule}</h2>
          <p className="nh-lead">{t.scheduleLead}</p>
          <ul className="nh-schedule" data-slot="schedule">
            {items.map((item, i) => (
              <Reveal key={i} as="li" delay={i * 0.06} y={18}>
                <span className="nh-schedule__time">{text(item.time)}</span>
                <span className="nh-schedule__label">{text(item.label)}</span>
              </Reveal>
            ))}
          </ul>
        </>
      ) : null}
      {eventDate ? (
        <Reveal delay={0.12} y={20}>
          <MonthCalendar date={eventDate} />
        </Reveal>
      ) : null}
    </section>
  );
}
