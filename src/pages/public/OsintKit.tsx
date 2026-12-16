import { ArrowRight, CheckCircle2, HardDrive, KeyRound, WifiOff } from 'lucide-react';
import { Link } from 'react-router-dom';
import { CtaBand } from '../../components/blocks';
import { Reveal } from '../../components/Reveal';
import { bifl, kitCategories, osintKit, productBoard } from '../../data/osintKit';

const icons = { keys: KeyRound, storage: HardDrive, isolation: WifiOff } as const;

export function OsintKit() {
  return (
    <>
      <section className="section page-hero">
        <div className="container">
          <p className="eyebrow">{osintKit.title}</p>
          <h1>{osintKit.headline}</h1>
          <p className="lede">{osintKit.tagline}</p>
          {osintKit.intro.map((p) => <p key={p}>{p}</p>)}
          <div className="btn-row mt">
            <Link to="/book" className="btn btn-primary">Build my field kit <ArrowRight size={16} /></Link>
            <a href="#board" className="btn btn-ghost">See the gear board</a>
          </div>
        </div>
      </section>

      <section className="section soft">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">Three categories</p>
            <h2>Everything a mobile researcher needs</h2>
          </div>
          <div className="grid grid-3">
            {kitCategories.map((c, i) => {
              const Icon = icons[c.slug as keyof typeof icons];
              return (
                <Reveal key={c.slug} delay={i * 90}>
                  <div className="card" id={c.slug}>
                    <Icon size={28} aria-hidden="true" />
                    <h3>{c.title}</h3>
                    <p className="muted small"><strong>{c.blurb}</strong></p>
                    <p className="small">{c.detail}</p>
                    <ul className="check-grid">
                      {c.includes.map((x) => <li key={x}><CheckCircle2 size={16} /> {x}</li>)}
                    </ul>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">Our standard</p>
            <h2>{bifl.title}</h2>
            <p className="lede">{bifl.intro}</p>
          </div>
          <div className="grid grid-3">
            {bifl.points.map((p) => (
              <div key={p.title} className="card">
                <h3>{p.title}</h3>
                <p className="muted small">{p.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section soft" id="board">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">The gear board</p>
            <h2>14 pieces we trust on the move</h2>
            <p className="muted small">Street prices checked December 2026 and they move often. Ask us for a current quote.</p>
          </div>
          <div className="grid grid-2">
            {productBoard.map((b) => (
              <div key={b.n} className="card">
                <p className="eyebrow" style={{ marginBottom: '0.25rem' }}>{String(b.n).padStart(2, '0')} · {b.category}</p>
                <h3>{b.name}</h3>
                <div className="role">{b.maker} · {b.price}</div>
                <p className="muted small">{b.why}</p>
                <a href={b.url} target="_blank" rel="noopener" className="small">Details <ArrowRight size={14} /></a>
              </div>
            ))}
          </div>
          <p className="muted small mt">
            Government references:{' '}
            {osintKit.sources.map((s, i) => (
              <span key={s.url}>
                {i > 0 && ' · '}
                <a href={s.url} target="_blank" rel="noopener">{s.label}</a>
              </span>
            ))}
            . Product specifications are from each maker’s published documentation.
          </p>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
