import './Intro.css';
import ResumeLink from './ResumeLink.jsx';
import { EMAIL, LINKEDIN } from '../data/projects.jsx';

export default function Intro() {
  return (
    <section className="w"><div className="intro">
      <h2 className="poster">Starting<br />with why</h2>
      <div>
        <p>It started with a question I kept asking: why was this designed this way? I wanted to know not only what a product looks like, but also who it is for, which problem it is really solving and what it chose to leave out.</p>
        <p>So I learned to work across the whole arc. I study Information Systems at Singapore Management University, majoring in Business Analytics and Product Development, and I'm a Product Intern (UI/UX) at VolNexus. I've owned a backlog as a Product Owner, written design systems, and shipped frontends myself.</p>
        <p>I design for the people products tend to overlook, and I try to leave every team sharper than I found it. That means more questions at the start. It is also why the work holds up.</p>
        <p className="cap sig mute"><a href={`mailto:${EMAIL}`}>{EMAIL}</a> · <a href={LINKEDIN}>LinkedIn</a> · <ResumeLink>Résumé</ResumeLink></p>
      </div>
    </div></section>
  );
}
