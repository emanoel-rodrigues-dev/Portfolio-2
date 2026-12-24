import type { ReactNode } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Experience } from './components/Experience';
import { Projects } from './components/Projects';
import { Skills } from './components/Skills';
import { Workshops } from './components/Workshops';
import { Recommendations } from './components/Recommendations';
import { Availability } from './components/Availability';
import { Footer } from './components/Footer';
import { useRevealOnScroll } from './hooks/useRevealOnScroll';
import { useFinishAnchorScroll } from './hooks/useFinishAnchorScroll';

function App({ heroEffects }: { heroEffects?: ReactNode }) {
  useRevealOnScroll();
  useFinishAnchorScroll();

  return (
    <>
      <Navbar />
      <Hero>{heroEffects}</Hero>
      <main className="container" id="conteudo">
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Workshops />
        <Recommendations />
        <Availability />
      </main>
      <Footer />
    </>
  );
}

export default App;
