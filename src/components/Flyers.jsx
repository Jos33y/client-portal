import Download from './Download.jsx';

// Optional section. It shows only when client.json has "flyers".
export default function Flyers({ client }) {
  const { flyers } = client;
  if (!flyers) return null;
  const { questions } = flyers;
  return (
    <section id="flyers" className="section section--tinted">
      <div className="wrap">
        <div className="section__head">
          {flyers.eyebrow && <p className="eyebrow">{flyers.eyebrow}</p>}
          <h2>{flyers.heading}</h2>
          {flyers.intro && <p className="muted">{flyers.intro}</p>}
        </div>

        {questions?.items?.length > 0 && (
          <div className="asks">
            <h3>{questions.heading}</h3>
            {questions.intro && <p>{questions.intro}</p>}
            <ol>
              {questions.items.map((q) => (
                <li key={q.ask}>
                  <strong>{q.ask}</strong>
                  {q.about && <span>{q.about}</span>}
                </li>
              ))}
            </ol>
          </div>
        )}

        <div className={flyers.items.every((f) => f.versions.length === 1) ? 'flyers flyers--single' : 'flyers'}>
          {flyers.items.map((f) => (
            <article key={f.title} className="flyer">
              <div className="flyer__top">
                <h3>{f.title}</h3>
                {f.waiting && <span className="flyer__tag flyer__tag--wait">Waiting for your answer</span>}
              </div>
              {f.note && <p>{f.note}</p>}
              <div className="flyer__versions">
                {f.versions.map((v) => (
                  <div key={v.file}>
                    <a href={v.file} target="_blank" rel="noreferrer">
                      <img src={v.preview} alt={f.versions.length > 1 ? `${f.alt}. ${v.label}` : f.alt} width={f.width} height={f.height} loading="lazy" />
                    </a>
                    <Download href={v.file}>{v.label}</Download>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
