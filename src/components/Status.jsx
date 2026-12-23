const LABEL = { done: 'Ready', current: 'In progress', upcoming: 'Coming up' };

function fmt(iso) {
  return new Date(iso + 'T00:00:00').toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
}

function dayOf(start, launch) {
  const s = new Date(start + 'T00:00:00');
  const l = new Date(launch + 'T00:00:00');
  const total = Math.round((l - s) / 86400000);
  const today = Math.floor((Date.now() - s) / 86400000) + 1;
  return { day: Math.min(Math.max(today, 1), total), total };
}

export default function Status({ client }) {
  const { status } = client;
  // status.launch is optional. Until it is set, the page shows the start date and no day count.
  const counted = Boolean(status.launch);
  const { day, total } = counted ? dayOf(status.started, status.launch) : {};
  // status.launched (YYYY-MM-DD, optional): the project is finished; show the launch instead of the day count.
  const pct = status.launched ? 100 : Math.round((day / total) * 100);

  return (
    <section id="status" className="section">
      <div className="wrap">
        <div className="section__head">
          {!status.hideDates && <p className="eyebrow">Progress</p>}
          <h2>{status.heading ? status.heading : status.launched ? 'Launched' : counted ? `Day ${day} of ${total}` : 'Work has started'}</h2>
          {!status.hideDates && (
            <p className="muted">
              {status.launched
                ? `Started ${fmt(status.started)} · Launched ${fmt(status.launched)}`
                : counted
                  ? `Started ${fmt(status.started)} · Launch target ${fmt(status.launch)}`
                  : `Started ${fmt(status.started)}`}
            </p>
          )}
        </div>

        {(counted || status.launched) && <div className="progress" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100} aria-label="Project progress">
          <span style={{ width: `${pct}%` }} />
        </div>}

        {status.note && <p className="callout">{status.note}</p>}

        <ol className="stages">
          {status.stages.map((s) => (
            <li key={s.title} className={`stage stage--${s.status}`}>
              <span className="stage__dot" aria-hidden="true" />
              <div className="stage__body">
                <div className="stage__top">
                  <h3>{s.title}</h3>
                  <span className={`pill pill--${s.status}`}>{s.label ?? LABEL[s.status]}</span>
                </div>
                {s.days && <p className="stage__days">{s.days}</p>}
                {s.detail && <p>{s.detail}</p>}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
