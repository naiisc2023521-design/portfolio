import React, { useRef } from 'react';
import anime from 'animejs';

const Contact = () => {
  const formRef = useRef(null);

  const handleFocus = (e) => {
    const parent = e.target.parentElement;
    const label = parent.querySelector('label');
    const border = parent.querySelector('.input-border');

    anime({
      targets: label,
      translateY: -24,
      scale: 0.85,
      color: '#00f3ff',
      duration: 300,
      easing: 'easeOutQuart'
    });

    anime({
      targets: border,
      width: '100%',
      duration: 300,
      easing: 'easeOutQuart'
    });
  };

  const handleBlur = (e) => {
    if (e.target.value === '') {
      const parent = e.target.parentElement;
      const label = parent.querySelector('label');
      const border = parent.querySelector('.input-border');

      anime({
        targets: label,
        translateY: 0,
        scale: 1,
        color: '#9ca3af',
        duration: 300,
        easing: 'easeOutQuart'
      });

      anime({
        targets: border,
        width: '0%',
        duration: 300,
        easing: 'easeOutQuart'
      });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Dummy submit logic
    const btn = e.target.querySelector('button');
    const originalText = btn.innerHTML;
    btn.innerHTML = 'Sending...';
    btn.disabled = true;

    setTimeout(() => {
      btn.innerHTML = 'Message Sent!';
      btn.classList.add('bg-neon-blue');
      btn.classList.remove('bg-gradient-to-r');
      e.target.reset();

      // Reset labels
      const inputs = e.target.querySelectorAll('input, textarea');
      inputs.forEach(input => {
        handleBlur({ target: input });
      });

      setTimeout(() => {
        btn.innerHTML = originalText;
        btn.disabled = false;
        btn.classList.remove('bg-neon-blue');
        btn.classList.add('bg-gradient-to-r');
      }, 3000);
    }, 1500);
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden bg-dark-800">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Get In <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-blue to-neon-purple">Touch</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-neon-blue to-neon-purple mx-auto rounded-full"></div>
        </div>

        <div className="glass p-8 md:p-12 rounded-2xl border border-white/10 shadow-[0_0_30px_rgba(0,0,0,0.5)]">
          <form ref={formRef} onSubmit={handleSubmit} className="space-y-8">
            <div className="relative group">
              <label className="absolute left-0 top-2 text-gray-400 pointer-events-none transform origin-left transition-transform">Name</label>
              <input
                type="text"
                required
                onFocus={handleFocus}
                onBlur={handleBlur}
                className="w-full bg-transparent border-b border-white/20 py-2 text-white focus:outline-none focus:border-transparent transition-colors"
              />
              <div className="input-border absolute bottom-0 left-0 h-[2px] w-0 bg-gradient-to-r from-neon-blue to-neon-purple shadow-[0_0_10px_rgba(0,243,255,0.5)]"></div>
            </div>

            <div className="relative group">
              <label className="absolute left-0 top-2 text-gray-400 pointer-events-none transform origin-left transition-transform">Email</label>
              <input
                type="email"
                required
                onFocus={handleFocus}
                onBlur={handleBlur}
                className="w-full bg-transparent border-b border-white/20 py-2 text-white focus:outline-none focus:border-transparent transition-colors"
              />
              <div className="input-border absolute bottom-0 left-0 h-[2px] w-0 bg-gradient-to-r from-neon-blue to-neon-purple shadow-[0_0_10px_rgba(0,243,255,0.5)]"></div>
            </div>

            <div className="relative group pt-2">
              <label className="absolute left-0 top-4 text-gray-400 pointer-events-none transform origin-left transition-transform">Message</label>
              <textarea
                required
                rows="4"
                onFocus={handleFocus}
                onBlur={handleBlur}
                className="w-full bg-transparent border-b border-white/20 py-2 text-white focus:outline-none focus:border-transparent transition-colors resize-none"
              ></textarea>
              <div className="input-border absolute bottom-0 left-0 h-[2px] w-0 bg-gradient-to-r from-neon-blue to-neon-purple shadow-[0_0_10px_rgba(0,243,255,0.5)]"></div>
            </div>

            <button type="submit" className="w-full py-4 rounded-xl bg-gradient-to-r from-neon-blue to-neon-purple text-white font-bold tracking-wider uppercase hover:shadow-[0_0_20px_rgba(188,19,254,0.6)] transition-all transform hover:-translate-y-1">
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
