import './CaseStudies.css';
import { PROJECTS } from '../data/projects.jsx';

const PHONES = [['mp-home', 'home'], ['mp-checkin', 'check-in'], ['mp-breathe', 'breathing'], ['mp-journal', 'journal']];

function CaseVisual({ project: p }) {
  const mat = { '--mat': p.mat };
  if (p.visual === 'cover') {
    return (
      <>
        <figure className="shot" style={mat}><img src={p.img} alt="Monopause cover: wordmark, pause symbol and hand-drawn illustrations" /></figure>
        <div className="phones" style={{ ...mat, marginTop: 14 }}>
          {PHONES.map(([n, label]) => <img key={n} src={`img/${n}.webp`} alt={`Monopause ${label} screen`} loading="lazy" />)}
        </div>
        <p className="cap mute caption">Home, check-in and breathing screens in light mode; the journal in dark mode. The journal’s Done button waits for the timer.</p>
      </>
    );
  }
  return (
    <>
      <figure className="shot" style={mat}><img src={p.img} alt={`${p.name} main screen`} loading="lazy" /></figure>
      {p.shots.length > 0 && (
        <div className="two">
          {p.shots.map(s => <figure key={s} className="shot" style={mat}><img src={s} alt={`${p.name} screen`} loading="lazy" /></figure>)}
          {p.shots.length === 1 && <div className="shot" style={mat} aria-hidden="true"></div>}
        </div>
      )}
    </>
  );
}

function CaseStudy({ project: p }) {
  return (
    <section className="case" id={p.id}><div className="w">
      <span className="tag cap">{p.kind} · {p.year}</span>
      <h3 className="poster">{p.name}</h3><p className="lede">{p.lede}</p>
      {p.links.length > 0 && (
        <div className="links">
          {p.links.map(([label, url, cls]) => <a key={url} href={url} className={cls} target="_blank" rel="noopener">{label} ↗</a>)}
        </div>
      )}
      <dl className="meta cap">{p.meta.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
      <CaseVisual project={p} />
      <div className="story"><p className="cap mute" style={{ margin: 0 }}>Process</p><div className="body">
        {p.story.map(([h, body]) => <div key={h}><h4>{h}</h4>{body}</div>)}
      </div></div>
    </div></section>
  );
}

export default function CaseStudies() {
  return <div id="cases">{PROJECTS.map(p => <CaseStudy key={p.id} project={p} />)}</div>;
}
