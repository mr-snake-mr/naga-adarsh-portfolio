import TopBar from './components/TopBar';
import Hero from './components/Hero';
import Marquee from './components/Marquee';
import Projects from './components/Projects';
import CnnLab from './components/CnnLab';
import Experience from './components/Experience';
import Proof from './components/Proof';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="site">
      <a className="skip" href="#main">skip to content</a>
      <TopBar />
      <main id="main">
        <Hero />
        <Marquee />
        <Projects />
        <CnnLab />
        <Experience />
        <Proof />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
