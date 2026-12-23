import { useState } from 'react';
import Download from './Download.jsx';

function Swatch({ c }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(c.hex);
      setCopied(true);
      setTimeout(() => setCopied(false), 1400);
    } catch {
      /* clipboard blocked: the value is still visible */
    }
  };
  return (
    <div className="swatch">
      <button className="swatch__chip" style={{ background: c.hex }} onClick={copy} aria-label={`Copy ${c.name} ${c.hex}`}>
        <span>{copied ? 'Copied' : 'Copy'}</span>
      </button>
      <div className="swatch__meta">
        <strong>{c.name}</strong>
        <code>{c.hex}</code>
        <span className="muted small">RGB {c.rgb}</span>
        <span className="muted small">CMYK {c.cmyk}</span>
        <span className="small">{c.use}</span>
      </div>
    </div>
  );
}

export default function BrandKit({ client }) {
  const { brand } = client;
  return (
    <section id="brand" className="section section--tinted">
      <div className="wrap">
        <div className="section__head section__head--row">
          <div>
            {brand.eyebrow && <p className="eyebrow">{brand.eyebrow}</p>}
            <h2>{brand.heading}</h2>
            {brand.intro && <p className="muted">{brand.intro}</p>}
          </div>
          {brand.pack && (
            <Download href={brand.pack.file} primary>
              Download everything ({brand.pack.count}, {brand.pack.size})
            </Download>
          )}
        </div>

        <div className="logos">
          {brand.logos.map((l) => (
            <article key={l.name} className="logo-card">
              <div className={`logo-card__stage logo-card__stage--${l.bg}`}>
                <img src={l.svg} alt={`${client.name} ${l.name} logo`} />
              </div>
              <div className="logo-card__foot">
                <div>
                  <h3>{l.name}</h3>
                  {l.use && <p className="muted small">{l.use}</p>}
                </div>
                {l.save ? (
                  <Download href={l.save.file}>{l.save.label}</Download>
                ) : (
                  <div className="logo-card__dl">
                    <a href={l.png} download>PNG</a>
                    <a href={l.svg} download>SVG</a>
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>

        {brand.colours && (
          <>
            <h3 className="subhead">Colours</h3>
            <div className="swatches">
              {brand.colours.map((c) => (
                <Swatch key={c.hex} c={c} />
              ))}
            </div>
          </>
        )}

        {brand.fonts && (
          <>
            <h3 className="subhead">Fonts</h3>
            <div className="fonts">
              {brand.fonts.map((f) => (
                <article key={f.name} className="font-card">
                  <p className="font-card__sample" style={{ fontFamily: f.family, fontWeight: f.weight }}>
                    Aa Bb 123
                  </p>
                  <div className="font-card__meta">
                    <div>
                      <h4>{f.name}</h4>
                      <p className="muted small">{f.role} · {f.weights}</p>
                    </div>
                    <a className="link" href={f.href} target="_blank" rel="noreferrer">Get font</a>
                  </div>
                </article>
              ))}
            </div>
          </>
        )}

        {brand.profile && (
          <>
            <h3 className="subhead">Profile pictures</h3>
            <p className="muted">For Instagram, WhatsApp Business, Facebook and TikTok.</p>
            <div className="profiles">
              {brand.profile.map((p) => (
                <a key={p.name} className="profile" href={p.file} download>
                  <img src={p.file} alt={`${p.name} profile picture`} />
                  <span>{p.name}</span>
                </a>
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  );
}
