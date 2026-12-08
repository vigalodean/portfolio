import './Nav.css';
import ResumeLink from './ResumeLink.jsx';

export default function Nav() {
  return (
    <header className="nav cap">
      <a href="#top" className="brand">VIGNESH</a>
      <nav aria-label="Main"><a href="#work">Work</a><a href="#more" className="hide">Side work</a><a href="#about">About</a></nav>
      <ResumeLink className="cv-btn">Résumé</ResumeLink>
    </header>
  );
}
