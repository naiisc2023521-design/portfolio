import React, { useEffect, useRef } from 'react';
import anime from 'animejs';
import CanvasContainer from '../three/CanvasContainer';

const Hero = () => {
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);
  const ctaRef = useRef(null);

  useEffect(() => {
    const timeline = anime.timeline({
      easing: 'easeOutExpo',
      duration: 1000
    });

    timeline
      .add({
        targets: titleRef.current,
        translateY: [50, 0],
        opacity: [0, 1],
        delay: 500
      })
      .add({
        targets: subtitleRef.current,
        translateY: [30, 0],
        opacity: [0, 1],
      }, '-=600')
      .add({
        targets: ctaRef.current,
        translateY: [20, 0],
        opacity: [0, 1],
      }, '-=600');
  }, []);

  return (
    <section id="home" className="relative h-screen w-full flex items-center justify-center overflow-hidden pt-16">
      <CanvasContainer />
      <div className="relative z-10 text-center px-4 pointer-events-none">
        <h1 ref={titleRef} className="hero-title text-5xl md:text-7xl font-extrabold mb-4 tracking-tight opacity-0">
          Creative <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-blue via-neon-purple to-neon-pink">Developer</span>
        </h1>
        <p ref={subtitleRef} className="hero-subtitle text-lg md:text-2xl text-gray-300 max-w-2xl mx-auto mb-8 font-light opacity-0">
          Building immersive 3D web experiences and next-gen interfaces.
        </p>
        <div ref={ctaRef} className="hero-cta flex flex-col sm:flex-row items-center justify-center gap-4 opacity-0 pointer-events-auto">
          <a href="#projects" className="px-8 py-3 rounded-full bg-gradient-to-r from-neon-blue to-neon-purple text-white font-semibold transition-transform hover:scale-105 hover:shadow-[0_0_15px_rgba(188,19,254,0.5)]">
            View Work
          </a>
          <a href="#contact" className="px-8 py-3 rounded-full border border-white/20 glass text-white font-semibold transition-all hover:bg-white/10 hover:border-white/40">
            Contact Me
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
