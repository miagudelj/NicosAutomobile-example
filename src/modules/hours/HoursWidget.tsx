export interface HoursConfig {
  title?: string;
  regular: Array<{ days: string; time: string }>;
  closedLabel?: string;
  note?: string;
}

const defaults: HoursConfig = {
  title: 'Öffnungszeiten',
  regular: [
    { days: 'Montag – Donnerstag', time: '07:30 – 12:00 / 13:00 – 17:15' },
    { days: 'Freitag', time: '07:30 – 12:00 / 13:00 – 16:30' },
  ],
  closedLabel: 'Samstag & Sonntag: Geschlossen',
};

export default function HoursWidget({ config }: { config: HoursConfig }) {
  const c = { ...defaults, ...config };

  return (
    <div className="na-hours">
      {c.title && <h3 className="na-hours__title">{c.title}</h3>}
      <ul className="na-hours__list">
        {c.regular.map((entry, i) => (
          <li key={i} className="na-hours__item">
            <span className="na-hours__days">{entry.days}</span>
            <span className="na-hours__time">{entry.time}</span>
          </li>
        ))}
        {c.closedLabel && (
          <li className="na-hours__item na-hours__item--closed">
            <span className="na-hours__days">{c.closedLabel}</span>
          </li>
        )}
      </ul>
      {c.note && <p className="na-hours__note">{c.note}</p>}
    </div>
  );
}
