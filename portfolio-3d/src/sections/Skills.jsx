import React, { useEffect, useRef } from 'react';
import anime from 'animejs';

const skills = [
  { name: 'React', level: 90, color: '#00f3ff' },
  { name: 'Three.js', level: 85, color: '#bc13fe' },
  { name: 'Tailwind CSS', level: 95, color: '#00f3ff' },
  { name: 'JavaScript (ES6+)', level: 90, color: '#ff00a0' },
  { name: 'Anime.js', level: 80, color: '#bc13fe' },
  { name: 'WebGL', level: 70, color: '#ff00a0' },
];

const Skills = () => {
  const sectionRef = useRef(null);
  const animated = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !animated.current) {
          animated.current = true;

          const tl = anime.timeline({
            easing: 'easeOutExpo',
            duration: 1500
          });

          // Animate the bars
          tl.add({
            targets: '.skill-bar',
            width: (el) => {
              // Find the corresponding skill level based on the index in DOM
              const index = Array.from(el.parentNode.parentNode.parentNode.children).indexOf(el.parentNode.parentNode);
              return `${skills[index].level}%`;
            },
            delay: anime.stagger(150)
          });

          // Animate the numbers
          const percentElements = document.querySelectorAll('.skill-percentage');
          percentElements.forEach((el, i) => {
            anime({
              targets: el,
              innerHTML: [0, skills[i].level],
              round: 1,
              easing: 'linear',
              duration: 1500,
              delay: 150 * i,
              update: function(anim) {
                el.innerHTML = Math.round(anim.animations[0].currentValue) + '%';
              }
            });
          });
        }
      },
      { threshold: 0.3 }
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
    <section id="skills" ref={sectionRef} className="py-24 relative overflow-hidden bg-dark-900">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            My <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-blue to-neon-purple">Skills</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-neon-blue to-neon-purple mx-auto rounded-full"></div>
        </div>

        <div className="space-y-8">
          {skills.map((skill, index) => (
            <div key={index} className="skill-item">
              <div className="flex justify-between mb-2">
                <span className="text-white font-medium">{skill.name}</span>
                <span className="text-gray-400 skill-percentage" data-level={skill.level}>0%</span>
              </div>
              <div className="h-3 w-full bg-dark-700 rounded-full overflow-hidden border border-white/5">
                <div
                  className="skill-bar h-full rounded-full shadow-[0_0_10px_currentColor]"
                  style={{ backgroundColor: skill.color, color: skill.color, width: '0%' }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
