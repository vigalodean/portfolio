import './About.css';

const NOW = ['Product Intern (UI/UX), VolNexus', 'Research Executive, SMU Blockchain', 'Marketing Director, SMU Athletics'];
const TOOLKIT = ['Figma, Mobbin, design systems', 'User research and usability testing', 'Scrum, Jira, user stories', 'Vue.js, React, Tailwind, shadcn/ui', 'Python, Java, LLM APIs'];
const HOW = [
  ['Start with why', 'I question the reasoning behind a design choice before building on it. When SMU launched its own Course Planner mid-project, that habit helped BidMaxxer find its edge: collaboration and track exploration.'],
  ['Decide, then design', 'As a Product Owner, I turn messy requirements into user stories, acceptance criteria and a clear order of work, so design effort goes where it counts.'],
  ['Design for the overlooked', 'Inclusion is a requirement, not a polish step: accessible contrast, readable type at every age, and interfaces that never leave someone at a dead end.'],
  ['Build to learn', 'I prototype in Figma and ship in code, then iterate based on what real users do, moving between technical building and human-centred research.'],
];

export default function About() {
  return (
    <section className="sec" id="about"><div className="w">
      <div className="head"><h2 className="poster">About</h2></div>
      <div className="about">
        <p className="big">I start with product thinking: who it is for, which problem is worth solving and what to leave out. Then comes design that makes the answer obvious, and code that makes it real.</p>
        <div><h4 className="cap mute">Now</h4><ul>{NOW.map(t => <li key={t}>{t}</li>)}</ul></div>
        <div><h4 className="cap mute">Toolkit</h4><ul>{TOOLKIT.map(t => <li key={t}>{t}</li>)}</ul></div>
      </div>
      <ol className="how">
        {HOW.map(([title, text]) => <li key={title}><b>{title}</b><span>{text}</span></li>)}
      </ol>
    </div></section>
  );
}
