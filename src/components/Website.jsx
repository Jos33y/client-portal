export default function Website({ client }) {
  const { website } = client;
  // website.liveUrl (optional): the site is public; link to it instead of a preview.
  if (website.liveUrl) {
    return (
      <section id="website" className="section">
        <div className="wrap">
          <div className="section__head">
            <p className="eyebrow">Website</p>
            <h2>Your website is live</h2>
            {website.note && <p className="muted">{website.note}</p>}
          </div>
          <a className="btn btn--primary" href={website.liveUrl} target="_blank" rel="noreferrer">Open the website</a>
        </div>
      </section>
    );
  }
  // website.picture (optional): what the site looks like, on a phone and on a computer. Tapping it opens the site.
  if (website.previewUrl && website.picture) {
    const p = website.picture;
    return (
      <section id="website" className="section">
        <div className="wrap">
          <div className="section__head">
            <h2>{website.heading ?? 'Your website'}</h2>
            {website.note && <p className="muted">{website.note}</p>}
          </div>
          <div className="site">
            <a className="site__pic" href={website.previewUrl} target="_blank" rel="noreferrer">
              <picture>
                <source media="(min-width: 641px)" srcSet={p.computer} width="1920" height="1200" />
                <img src={p.phone} width="720" height="1280" alt={p.alt} />
              </picture>
            </a>
            <a className="btn btn--primary" href={website.previewUrl} target="_blank" rel="noreferrer">Open the website</a>
          </div>
        </div>
      </section>
    );
  }
  return (
    <section id="website" className="section">
      <div className="wrap">
        <div className="section__head">
          <p className="eyebrow">Website</p>
          <h2>{website.previewUrl ? 'Your website preview' : 'Website preview'}</h2>
        </div>
        {website.previewUrl ? (
          <a className="btn btn--primary" href={website.previewUrl} target="_blank" rel="noreferrer">Open the preview</a>
        ) : (
          <div className="placeholder">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <rect x="3" y="4" width="18" height="14" rx="2" />
              <path d="M3 8h18M8 21h8" />
            </svg>
            <p>{website.note}</p>
          </div>
        )}
      </div>
    </section>
  );
}
