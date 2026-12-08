import Nav from './components/Nav.jsx';
import Hero from './components/Hero.jsx';
import Intro from './components/Intro.jsx';
import Work from './components/Work.jsx';
import CaseStudies from './components/CaseStudies.jsx';
import SideWork from './components/SideWork.jsx';
import About from './components/About.jsx';
import Footer from './components/Footer.jsx';

// Sections render in the same order as the original page, so the cascade of the
// per-component stylesheets is identical to the original inline <style> blocks.
export default function App() {
  return (
    <>
      <Nav />
      <Hero />
      <Intro />
      <Work />
      <CaseStudies />
      <SideWork />
      <About />
      <Footer />
    </>
  );
}
