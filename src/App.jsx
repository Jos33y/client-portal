import { useEffect } from 'react';
import { clientFromPath } from './clients/index.js';
import portal from './portal.config.js';
import Status from './components/Status.jsx';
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
  { id: 'website', label: 'Website' },
];

export default function App() {
  const client = clientFromPath(window.location.pathname);
  useClientTheme(client);

  if (!client) {
    return (
      <main className="empty">
        <p className="eyebrow">{portal.studioName}</p>
        <h1>Client portal</h1>
        <p>Use the link we sent you to open your project.</p>
      </main>
    );
  }

  return (
    <>
      <header className="topbar">
        <div className="wrap topbar__inner">
          <img className="topbar__logo" src={client.brand.marks.horizontal} alt={client.name} />
          <nav className="topbar__nav" aria-label="Sections">
            {NAV.map((n) => (
              <a key={n.id} href={`#${n.id}`}>{n.label}</a>
            ))}
          </nav>
        </div>
      </header>

      <main>
        <section className="hero">
          <div className="wrap">
            <p className="eyebrow">{client.project}</p>
            <h1>Welcome, {client.contactPerson}.</h1>
            <p className="lead">This page shows where your project is, and everything we deliver along the way. Bookmark it and check back any time.</p>
          </div>
        </section>
        <Status client={client} />
        <BrandKit client={client} />
        <Mockups client={client} />
        <Website client={client} />
      </main>

      <footer className="footer">
        <div className="wrap footer__inner">
          <span>Prepared for {client.legalName}</span>
          <span>
            By <a href={portal.studioUrl}>{portal.studioName}</a>
          </span>
        </div>
      </footer>
    </>
  );
}
