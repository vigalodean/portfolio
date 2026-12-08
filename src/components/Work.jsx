import './Work.css';
import useReveal from '../hooks/useReveal.js';
import { PROJECTS } from '../data/projects.jsx';

// project card on a pastel mat; cards rise in one after another as they scroll into view
function WorkCard({ project: p, index }) {
  const [ref, shown] = useReveal();
  return (
    <a ref={ref} className={shown ? 'card in' : 'card'} href={`#${p.id}`} style={{ '--mat': p.mat, '--d': `${(index % 3) * 0.1}s` }}>
      <div className="mat"><img src={p.img} alt={`${p.name} screen`} loading="lazy" /></div>
      <div className="t"><b>{p.name}</b><span className="cap mute">{p.year}</span></div>
      <p>{p.one}</p>
    </a>
  );
}

export default function Work() {
  return (
    <section className="sec" id="work"><div className="w">
      <div className="head"><h2 className="poster">Selected work</h2><svg className="arrow" viewBox="0 0 80 80" aria-hidden="true"><path d="M40 4v70M10 44l30 30 30-30" /></svg></div>
      <div className="cards" id="cards">
        {PROJECTS.map((p, i) => <WorkCard key={p.id} project={p} index={i} />)}
      </div>
    </div></section>
  );
}
