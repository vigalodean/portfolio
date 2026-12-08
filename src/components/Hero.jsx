import './Hero.css';

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="slate">
        <span className="tag cap">Now showing · Product designer &amp; builder</span>
        <h1 className="poster">Vignesh Sundararaj</h1>
        <div className="frame">
          <div className="side l"><b>The thinking</b>Product strategy, research and the hard calls on what to build, and what to leave out.</div>
          <figure className="me">
            <img src="img/portrait.webp" alt="Vignesh smiling, in a green polo, against a soft sage background" />
          </figure>
          <div className="side r"><b>The making</b>Design systems, screens in Figma, and frontends I build myself, in Vue.js, React and Tailwind.</div>
        </div>
        <p className="cap hint">Singapore · SMU Information Systems · Business Analytics &amp; Product Development</p>
      </div>
    </section>
  );
}
