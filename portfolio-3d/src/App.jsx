import React from 'react';
import Navbar from './components/Navbar';
import Hero from './sections/Hero';
import About from './sections/About';
import Projects from './sections/Projects';
import Experience from './sections/Experience';
import Skills from './sections/Skills';
import Contact from './sections/Contact';

function App() {
  return (
    <div className="bg-dark-900 min-h-screen text-white font-sans selection:bg-neon-purple selection:text-white">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Projects />
        <Experience />
        <Skills />
        <Contact />
      </main>
      <footer className="py-8 text-center border-t border-white/10 text-gray-500">
        <p>© {new Date().getFullYear()} Portfolio3D. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
