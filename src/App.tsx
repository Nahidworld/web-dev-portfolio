import { About } from './components/About';
import { Awards } from './components/Awards';
import { Contact } from './components/Contact';
import { Education } from './components/Education';
import { Experience } from './components/Experience';
import { Hero } from './components/Hero';
import { Projects } from './components/Projects';
import { Research } from './components/Research';
import { SiteFooter } from './components/SiteFooter';
import { SiteHeader } from './components/SiteHeader';
import { Skills } from './components/Skills';

export default function App() {
  return (
    <>
      <SiteHeader />
      <main id="main-content">
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Research />
        <Education />
        <Awards />
        <Contact />
      </main>
      <SiteFooter />
    </>
  );
}
