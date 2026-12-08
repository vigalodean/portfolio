import './SideWork.css';
import { SIDE_WORK } from '../data/projects.jsx';

export default function SideWork() {
  return (
    <section className="sec" id="more"><div className="w">
      <div className="head"><h2 className="poster">Side work</h2></div>
      <div className="faq">
        <p className="lead">Research, hackathons, coursework and an internship that shaped how I build. Open any line for the details.</p>
        <div id="morelist">
          {SIDE_WORK.map(([name, type, details]) => (
            <details key={name}><summary><span>{name}</span><span className="cap mute">{type}</span></summary><p>{details}</p></details>
          ))}
        </div>
      </div>
    </div></section>
  );
}
