import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowDownRight } from 'lucide-react';
import profilePic from '../assets/Anshul.png';

const Hero = () => {
  const rootRef = useRef(null);
  const wordmarkRef = useRef(null);
  const photoRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });

      tl.from('.hero-photo-reveal', {
        clipPath: 'inset(14% 0% 14% 0%)',
        scale: 1.06,
        opacity: 0,
        duration: 1.15,
        clearProps: 'clipPath,scale,opacity',
      })
        .from(
          '.hero-word-line',
          {
            yPercent: 40,
            opacity: 0,
            duration: 0.9,
            stagger: 0.08,
            clearProps: 'transform,opacity',
          },
          '-=0.8'
        )
        .from(
          '.hero-meta',
          {
            y: 18,
            opacity: 0,
            duration: 0.7,
            stagger: 0.08,
            clearProps: 'transform,opacity',
          },
          '-=0.55'
        );
    }, rootRef);

    const xToWord = gsap.quickTo(wordmarkRef.current, 'x', { duration: 0.6, ease: 'power3.out' });
    const yToPhoto = gsap.quickTo(photoRef.current, 'y', { duration: 0.8, ease: 'power3.out' });

    const onPointerMove = (e) => {
      const nx = e.clientX / window.innerWidth - 0.5;
      const ny = e.clientY / window.innerHeight - 0.5;
      xToWord(nx * -24);
      yToPhoto(ny * 16);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      ctx.revert();
    };
  }, []);

  return (
    <section
      id="top"
      ref={rootRef}
      className="relative min-h-screen flex items-center bg-void pt-24 pb-16 overflow-hidden border-b border-hairline"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 w-full relative">
        {/* Asymmetric Layered Composition */}
        <div className="relative grid grid-cols-1 lg:grid-cols-12 items-center gap-10">
          {/* Original Photograph (Editorial Vertical Crop, Unframed) */}
          <div className="lg:col-start-6 lg:col-span-6 order-1 lg:order-2">
            <div ref={photoRef} className="hero-photo-reveal relative aspect-[3/3.7] sm:aspect-[4/4.4] overflow-hidden bg-obsidian">
              <img
                src={profilePic}
                alt="Ansul — Full Stack Developer"
                className="w-full h-full object-cover object-top grayscale contrast-[1.08] brightness-90"
                loading="eager"
              />
              {/* Subtle vignette to blend edges softly */}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-void/80 via-transparent to-void/20"
              />
            </div>
          </div>

          {/* Overlapping Kinetic Wordmark + Minimal Intro */}
          <div className="lg:col-start-1 lg:col-span-7 lg:row-start-1 order-2 lg:order-1 relative z-10 pointer-events-none">
            <div ref={wordmarkRef} className="mix-blend-difference select-none">
              <h1 className="hero-word-line font-display font-extrabold text-[3.5rem] sm:text-[6rem] lg:text-[7.75rem] leading-[0.88] tracking-tighter text-text-primary">
                Ansul
                <span className="inline-block align-baseline text-[1.6rem] sm:text-[2.6rem] lg:text-[3.2rem] font-sans font-medium italic text-accent ml-1.5">
                  .exe
                </span>
              </h1>
            </div>

            <div className="mt-8 sm:mt-10 max-w-md space-y-5 pointer-events-auto">
              <p className="hero-meta text-sm uppercase tracking-[0.18em] text-accent font-medium">
                Full Stack Developer
              </p>

              <p className="hero-meta text-lg sm:text-xl text-text-secondary font-light leading-relaxed">
                I build web applications, connected backend systems, and applied AI tools.
              </p>

              <div className="hero-meta pt-2 flex flex-wrap items-center gap-6">
                <a
                  href="#work"
                  className="inline-flex items-center gap-2 px-5 py-3 bg-text-primary text-void text-sm font-medium hover:bg-accent hover:text-text-primary transition-colors"
                >
                  <span>Selected Work</span>
                  <ArrowDownRight size={16} aria-hidden="true" />
                </a>
                <a
                  href="#contact"
                  className="text-sm text-text-secondary hover:text-text-primary border-b border-hairline-strong pb-1 transition-colors"
                >
                  Get in touch
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
