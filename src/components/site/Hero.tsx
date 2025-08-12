import { useEffect, useState } from 'react';
import hero from '@/assets/hero-veerangana.jpg';
import { siteConfig } from '@/config/site';
import { useParallax } from '@/hooks/useParallax';

interface HeroProps {
  onRegisterClick: () => void;
}

export function Hero({ onRegisterClick }: HeroProps) {
  const parallaxY = useParallax(0.15); // Reduced ratio for subtler movement
  const [scrollY, setScrollY] = useState(0);
  
  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  
  // More gradual opacity fade - starts fading later and over longer distance
  const opacity = Math.max(0.2, 1 - (scrollY / (window.innerHeight * 1.5)));
  // More subtle scale effect with smaller range
  const scale = Math.max(0.95, 1 - (scrollY / (window.innerHeight * 4)));
  
  return (
    <section id="hero" className="relative min-h-[92vh] w-full grid place-items-center overflow-hidden">
      <img
        src={hero}
        alt="Cinematic female warrior portrait"
        className="absolute inset-0 h-full w-full object-cover transition-all duration-300 ease-out"
        style={{ 
          transform: `translateY(${parallaxY}px) scale(${scale})`,
          opacity: opacity,
          willChange: 'transform, opacity'
        }}
        loading="eager"
      />
      <div className="absolute inset-0 pointer-events-none" style={{ background: 'var(--gradient-hero)' }} />
      <div className="relative z-10 container text-center animate-enter px-6">
        <p className="uppercase tracking-[0.3em] text-secondary/90 mb-2">{siteConfig.tagline}</p>
        <h1 className="font-decorative text-5xl md:text-7xl lg:text-8xl font-bold leading-none mb-4" style={{ color: '#FF1800' }}>MISSION VEERANGANA</h1>
        <p className="max-w-2xl mx-auto text-muted-foreground">Practical self‑defence workshops that build awareness, confidence, and the courage to act.</p>
        <div className="mt-8 flex items-center justify-center gap-4">
          <button
            onClick={onRegisterClick}
            className="inline-flex items-center rounded-md px-6 py-3 text-sm md:text-base font-semibold text-primary-foreground shadow-[var(--shadow-elevate)] hover:opacity-95 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 focus:ring-offset-background"
            style={{ backgroundColor: '#FF1800' }}
          >
            Register now
          </button>
          <a href="#teach" className="inline-flex items-center rounded-md border border-border px-6 py-3 text-sm md:text-base hover:bg-accent/30">
            See the curriculum
          </a>
        </div>
      </div>
    </section>
  );
}