import { useState } from 'react';

function Frame({ title, caption, children, wide }) {
  return (
    <figure className={wide ? 'mock mock--wide' : 'mock'}>
      <div className="mock__stage">{children}</div>
      <figcaption>
        <strong>{title}</strong>
        <span className="muted small">{caption}</span>
      </figcaption>
    </figure>
  );
}

function BusinessCards({ c }) {
  const { contact, brand } = c;
  return (
    <div className="cards">
      <div className="bcard bcard--front">
        <img src={brand.marks.horizontalReversed} alt="" />
      </div>
      <div className="bcard bcard--back">
        <img className="bcard__mark" src={brand.marks.colour} alt="" />
        <div>
          <p className="bcard__name">{contact.person}</p>
          <p className="bcard__role">{contact.title}, {c.name}</p>
        </div>
        <ul className="bcard__list">
          <li>{contact.phone}</li>
          <li>{contact.email}</li>
          <li>{contact.web}</li>
        </ul>
        <span className="bcard__bar" />
      </div>
    </div>
  );
}

function Board({ c, label }) {
  return (
    <div className="board">
      <div className="board__sign">
        <div className="board__band">{label}</div>
        <div className="board__body">
          <img src={c.brand.marks.horizontal} alt="" />
          <p className="board__phone">{c.contact.phone}</p>
          <p className="board__web">{c.contact.web}</p>
        </div>
      </div>
      <div className="board__post" />
    </div>
  );
}

function Post({ c, p }) {
  return (
    <div className={`post post--${p.tone}`}>
      <img className="post__logo" src={p.tone === 'dark' ? c.brand.marks.horizontalReversed : c.brand.marks.horizontalWhite} alt="" />
      <div className="post__body">
        <p className="post__kicker">{p.kicker}</p>
        <p className="post__title">{p.title}</p>
        {p.lines.map((l) => (
          <p key={l} className="post__line">{l}</p>
        ))}
      </div>
      <div className="post__foot">
        <span>{p.cta}</span>
        <span>{c.contact.phone}</span>
      </div>
    </div>
  );
}

function signatureHtml(c) {
  const { contact, brand } = c;
  const logo = `${window.location.origin}${brand.marks.companyPng}`;
  return `<table cellpadding="0" cellspacing="0" style="font-family:Arial,Helvetica,sans-serif;color:#111814;font-size:13px;line-height:1.5"><tr><td style="padding-right:16px;border-right:3px solid ${c.theme.accent};vertical-align:middle"><img src="${logo}" width="170" alt="${c.legalName}" style="display:block"></td><td style="padding-left:16px;vertical-align:middle"><strong style="font-size:15px;color:${c.theme.primary}">${contact.person}</strong><br><span style="color:${c.theme.accentText}">${contact.title}, ${c.legalName}</span><br>M: <a href="${contact.phoneHref}" style="color:#111814;text-decoration:none">${contact.phone}</a><br><a href="mailto:${contact.email}" style="color:#111814;text-decoration:none">${contact.email}</a> · <a href="https://${contact.web}" style="color:${c.theme.accentText};text-decoration:none">${contact.web}</a></td></tr></table>`;
}

function Signature({ c }) {
  const [state, setState] = useState('');
  const html = signatureHtml(c);
  const copy = async () => {
    try {
      if (window.ClipboardItem) {
        await navigator.clipboard.write([
          new ClipboardItem({
            'text/html': new Blob([html], { type: 'text/html' }),
            'text/plain': new Blob([html], { type: 'text/plain' }),
          }),
        ]);
      } else {
        await navigator.clipboard.writeText(html);
      }
      setState('Copied. Paste it into your email signature settings.');
    } catch {
      setState('Copy was blocked. Select the signature above and copy it.');
    }
  };
  return (
    <div className="sig">
      <div className="sig__mail">
        <p className="muted small">Kind regards,</p>
        <div dangerouslySetInnerHTML={{ __html: html }} />
      </div>
      <button className="btn" onClick={copy}>Copy signature</button>
      {state && <p className="small" role="status">{state}</p>}
    </div>
  );
}

function Letterhead({ c }) {
  const { contact, brand } = c;
  return (
    <div className="letter">
      <div className="letter__head">
        <img src={brand.marks.company} alt="" />
        <div className="letter__contact">
          <span>{contact.phone}</span>
          <span>{contact.email}</span>
          <span>{contact.web}</span>
        </div>
      </div>
      <div className="letter__lines" aria-hidden="true">
        {Array.from({ length: 9 }).map((_, i) => (
          <span key={i} style={{ width: `${i === 0 ? 30 : i % 4 === 3 ? 62 : 100}%` }} />
        ))}
      </div>
      <div className="letter__foot">
        <span>{c.legalName}</span>
        <span>{contact.areas}</span>
      </div>
    </div>
  );
}

export default function Mockups({ client }) {
  const c = client;
  return (
    <section id="mockups" className="section">
      <div className="wrap">
        <div className="section__head">
          <p className="eyebrow">Delivered · Brand in use</p>
          <h2>How it comes together</h2>
          <p className="muted">Your new logo on the things you use every day. Send these to your printer or use them as templates.</p>
        </div>
        <div className="mocks">
          <Frame title="Business cards" caption="Front and back, 85 × 55 mm" wide>
            <BusinessCards c={c} />
          </Frame>
          <Frame title="To Let board" caption="Standard UK agent board">
            <Board c={c} label={c.mockups.board.headline} />
          </Frame>
          <Frame title="Let By board" caption="After a tenancy is agreed">
            <Board c={c} label={c.mockups.board.alt} />
          </Frame>
          {c.mockups.posts.map((p) => (
            <Frame key={p.title} title="Instagram post" caption={`${p.kicker} template`}>
              <Post c={c} p={p} />
            </Frame>
          ))}
          <Frame title="Letterhead and invoices" caption="A4">
            <Letterhead c={c} />
          </Frame>
          <Frame title="Email signature" caption="Works in Gmail, Outlook and Apple Mail" wide>
            <Signature c={c} />
          </Frame>
        </div>
      </div>
    </section>
  );
}
