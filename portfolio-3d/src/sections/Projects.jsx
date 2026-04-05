import React, { useRef, useEffect } from 'react';

const projects = [
  {
    title: 'Cyberpunk E-Commerce',
    description: 'A 3D product configurator using React Three Fiber and Next.js.',
    tags: ['React', 'Three.js', 'Tailwind'],
    link: '#',
  },
  {
    title: 'Web3 Dashboard',
    description: 'Interactive analytics dashboard with complex data visualizations.',
    tags: ['React', 'D3.js', 'Framer Motion'],
    link: '#',
  },
  {
    title: 'Neon Portfolio',
    description: 'Award-winning personal portfolio featuring GLSL shaders.',
    tags: ['WebGL', 'Three.js', 'GSAP'],
    link: '#',
  }
];

const Projects = () => {
  const cardsRef = useRef([]);

  useEffect(() => {
    const handleMouseMove = (e, card) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      card.style.setProperty('--mouse-x', `${x}px`);
      card.style.setProperty('--mouse-y', `${y}px`);
    };

    cardsRef.current.forEach(card => {
      if (card) {
        card.addEventListener('mousemove', (e) => handleMouseMove(e, card));
      }
    });

    return () => {
      cardsRef.current.forEach(card => {
        if (card) {
          card.removeEventListener('mousemove', (e) => handleMouseMove(e, card));
        }
      });
    };
  }, []);

  return (
    <section id="projects" className="py-24 relative overflow-hidden bg-dark-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Featured <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-blue to-neon-purple">Projects</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-neon-blue to-neon-purple mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              ref={el => cardsRef.current[index] = el}
              className="project-card relative group glass rounded-2xl overflow-hidden border border-white/10 transition-transform duration-300 hover:-translate-y-2 hover:shadow-[0_0_30px_rgba(0,243,255,0.2)]"
            >
              {/* Glow effect on mouse hover */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                style={{
                  background: 'radial-gradient(600px circle at var(--mouse-x) var(--mouse-y), rgba(0, 243, 255, 0.1), transparent 40%)'
                }}
              />

              <div className="h-48 bg-dark-800 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-neon-blue/20 to-neon-purple/20 opacity-50 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="w-full h-full flex items-center justify-center text-4xl group-hover:scale-110 transition-transform duration-500">🚀</div>
              </div>
              <div className="p-6 relative z-10 bg-dark-900/80 backdrop-blur-md">
                <h3 className="text-xl font-bold mb-2 text-white group-hover:text-neon-blue transition-colors">{project.title}</h3>
                <p className="text-gray-400 mb-4 text-sm">{project.description}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag, i) => (
                    <span key={i} className="text-xs px-2 py-1 rounded bg-white/5 border border-white/10 text-gray-300">
                      {tag}
                    </span>
                  ))}
                </div>
                <a href={project.link} className="inline-flex items-center text-sm font-medium text-neon-purple hover:text-neon-blue transition-colors relative z-20">
                  View Project <span className="ml-1 group-hover:translate-x-1 transition-transform">→</span>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
