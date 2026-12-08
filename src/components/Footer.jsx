import './Footer.css';
import ResumeLink from './ResumeLink.jsx';
import { PROJECTS, EMAIL, LINKEDIN } from '../data/projects.jsx';

export default function Footer() {
  return (
    <footer className="foot" id="contact"><div className="w">
      <div className="boxes">
        <div className="box"><h4 className="cap">Work</h4><ul id="sm-work">{PROJECTS.map(p => <li key={p.id}><a href={`#${p.id}`}>{p.name}</a></li>)}</ul></div>
        <div className="box"><h4 className="cap">Page</h4><ul><li><a href="#top">Home</a></li><li><a href="#work">Selected work</a></li><li><a href="#more">Side work</a></li><li><a href="#about">About</a></li></ul></div>
        <div className="box"><h4 className="cap">Currently</h4><ul><li>Product Intern (UI/UX), VolNexus</li><li>Open to 2027 internships</li><li className="mute">Product, UX, conversation design</li></ul></div>
        <div className="tiles">
          <a className="tile cap" href={LINKEDIN}><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="3" /><path d="M8 10v7M8 7v.01M12 17v-4a2 2 0 0 1 4 0v4M12 10v7" /></svg>LinkedIn</a>
          <ResumeLink className="tile cap"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3h8l4 4v14H6z" /><path d="M14 3v4h4M9 13l3 3 3-3M12 9v7" /></svg>Résumé</ResumeLink>
          <a className="tile wide" href={`mailto:${EMAIL}`}><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></svg><span style={{ fontSize: 14 }}>vignesh.s.2024@<wbr />computing.smu.edu.sg</span></a>
        </div>
      </div>
      <div className="fine cap"><span>© 2026 Vignesh Sundararaj</span><a href="#top" style={{ textDecoration: 'none' }}>Back to top ↑</a></div>
    </div></footer>
  );
}
