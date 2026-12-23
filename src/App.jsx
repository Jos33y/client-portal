import { useEffect, useState } from 'react';
import { loadClient } from './loadClient.js';
import portal from './portal.config.js';
import Status from './components/Status.jsx';
import Flyers from './components/Flyers.jsx';
import BrandKit from './components/BrandKit.jsx';
import Mockups from './components/Mockups.jsx';
import Website from './components/Website.jsx';

function useClientTheme(client) {
  useEffect(() => {
    if (!client) return;
    const t = client.theme;
    const root = document.documentElement.style;
    root.setProperty('--primary', t.primary);
    root.setProperty('--accent', t.accent);
    root.setProperty('--accent-text', t.accentText);
    root.setProperty('--tint', t.tint);
    root.setProperty('--paper', t.paper);
    root.setProperty('--ink', t.ink);
    root.setProperty('--font-heading', t.headingFont);
    root.setProperty('--font-body', t.bodyFont);
    if (t.topbarLogoHeight) root.setProperty('--topbar-logo', t.topbarLogoHeight);
    document.title = `${client.name} · ${client.project}`;

    if (t.fontFaces?.length && !document.getElementById('client-fonts')) {
      const style = document.createElement('style');
      style.id = 'client-fonts';
      style.textContent = t.fontFaces
        .map((f) => `@font-face{font-family:'${f.family}';font-weight:${f.weight};font-style:normal;font-display:swap;src:url('${f.src}') format('woff2')}`)
        .join('\n');
      document.head.appendChild(style);
    }
    if (client.favicon) {
      let icon = document.querySelector('link[rel="icon"]');
      if (!icon) {
        icon = document.createElement('link');
        icon.rel = 'icon';
        document.head.appendChild(icon);
      }
      icon.href = client.favicon;
    }
  }, [client]);
}

const NAV = [
  { id: 'status', label: 'Progress' },
  { id: 'brand', label: 'Brand kit' },
  { id: 'mockups', label: 'Mockups' },
  { id: 'flyers', label: 'Flyers', optional: true },
  { id: 'website', label: 'Website', optional: true },
];

export default function App() {
  const [state, setState] = useState({ loading: true });
  const client = state.client ?? null;
  useEffect(() => {
    loadClient(window.location.pathname)
      .then((c) => setState({ client: c }))
      .catch(() => setState({ failed: true }));
  }, []);
  useClientTheme(client);

  if (state.loading) return <main className="empty" aria-busy="true"><p className="muted">Loading</p></main>;

  if (state.failed) {
    return (
      <main className="empty">
        <h1>This page did not load</h1>
        <p>Please check your internet connection and try again.</p>
        <button className="btn" onClick={() => window.location.reload()}>Try again</button>
      </main>
    );
  }

  if (!client) {
    return (
      <main className="empty">
        <p className="eyebrow">{portal.studioName}</p>
        <h1>Client portal</h1>
        <p>Use the link we sent you to open your project.</p>
      </main>
    );
  }

  const studio = client.studio ?? { name: portal.studioName, url: portal.studioUrl };

  return (
    <>
      <header className="topbar">
        <div className="wrap topbar__inner">
          <img className="topbar__logo" src={client.brand.marks.horizontal} alt={client.name} />
          <nav className="topbar__nav" aria-label="Sections">
            {(client.website?.first ? [NAV[0], NAV[4], ...NAV.slice(1, 4)] : NAV).filter((n) => !n.optional || client[n.id]).map((n) => (
              <a key={n.id} href={`#${n.id}`}>{client[n.id]?.nav ?? n.label}</a>
            ))}
          </nav>
        </div>
      </header>

      <main>
        <section className="hero">
          <div className="wrap">
            <p className="eyebrow">{client.project}</p>
            {client.contactPerson ? <h1>Welcome, {client.contactPerson}.</h1> : <h1>Welcome</h1>}
            <p className="lead">{client.lead ?? 'This page shows where your project is, and everything we deliver along the way. Bookmark it and check back any time.'}</p>
          </div>
        </section>
        <Status client={client} />
        {client.website?.first && <Website client={client} />}
        <BrandKit client={client} />
        <Mockups client={client} />
        <Flyers client={client} />
        {client.website && !client.website.first && <Website client={client} />}
      </main>

      <footer className="footer">
        <div className="wrap footer__inner">
          <span>Prepared for {client.legalName}</span>
          <span>
            By {studio.url ? <a href={studio.url}>{studio.name}</a> : studio.name}
          </span>
        </div>
      </footer>
    </>
  );
}
