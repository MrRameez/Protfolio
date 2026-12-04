import {useEffect, useState} from 'react';
import {About} from './components/About.jsx';
import {Contact} from './components/Contact.jsx';
import {Education} from './components/Education.jsx';
import {Footer} from './components/Footer.jsx';
import {GitHubShowcase} from './components/GitHubShowcase.jsx';
import {Hero} from './components/Hero.jsx';
import {Navbar} from './components/Navbar.jsx';
import {Projects} from './components/Projects.jsx';
import {Skills} from './components/Skills.jsx';

const SECTION_IDS = ['about', 'skills', 'projects', 'education', 'github', 'contact'];

export default function App() {
  const [activeSection, setActiveSection] = useState('about');

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      {
        rootMargin: '-30% 0px -55% 0px',
        threshold: 0,
      }
    );

    for (const id of SECTION_IDS) {
      const element = document.getElementById(id);
      if (element) {
        observer.observe(element);
      }
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#050811] text-slate-100">
      <Navbar activeSection={activeSection} />
      <main className="flex-1">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Education />
        <GitHubShowcase />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
