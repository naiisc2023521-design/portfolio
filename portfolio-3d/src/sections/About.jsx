import React, { useEffect, useRef } from 'react';
import anime from 'animejs';

const About = () => {
  const sectionRef = useRef(null);
  const textRef = useRef(null);
  const visualRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            anime({
              targets: textRef.current.children,
              translateX: [-50, 0],
              opacity: [0, 1],
              delay: anime.stagger(200),
              easing: 'easeOutExpo',
              duration: 1000
            });

            anime({
              targets: visualRef.current,
              translateX: [50, 0],
              opacity: [0, 1],
              easing: 'easeOutExpo',
              duration: 1000,
              delay: 400
            });

            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  return (
    <section id="about" ref={sectionRef} className="py-24 relative overflow-hidden bg-dark-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            About <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-blue to-neon-purple">Me</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-neon-blue to-neon-purple mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center overflow-hidden">
          <div ref={textRef} className="about-text space-y-6 text-gray-300 text-lg">
            <p className="opacity-0">
              I am a passionate frontend developer specializing in building immersive and interactive 3D web experiences. With a strong foundation in modern web technologies, I bridge the gap between design and engineering.
            </p>
            <p className="opacity-0">
              My expertise lies in React, Three.js, and crafting performant animations. I strive to create digital products that not only look stunning but also provide intuitive and seamless user interactions.
            </p>
            <div className="pt-6 opacity-0">
              <a href="#contact" className="inline-block px-6 py-3 rounded-full border border-neon-blue text-neon-blue hover:bg-neon-blue hover:text-dark-900 transition-colors font-medium">
                Let's Collaborate
              </a>
            </div>
          </div>
          <div ref={visualRef} className="about-visual opacity-0 relative h-64 md:h-96 glass rounded-2xl flex items-center justify-center overflow-hidden border border-white/10 shadow-[0_0_30px_rgba(188,19,254,0.1)]">
            <div className="absolute inset-0 bg-gradient-to-br from-neon-blue/10 to-neon-purple/10"></div>
            <div className="text-6xl animate-bounce">👨‍💻</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
