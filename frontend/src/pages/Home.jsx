import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import { useEffect } from 'react';

function Home() {
  useEffect(() => {
    // Initialize theme from localStorage or default to dark
    const savedTheme = localStorage.getItem('theme') || 'dark';
    document.documentElement.setAttribute('data-theme', savedTheme);
  }, []);

  return (
    <div className="relative min-h-screen w-full transition-all duration-700 ease-in-out overflow-hidden" 
      style={{ backgroundColor: 'var(--bg-color)', color: 'var(--text-main)' }}>
      
      {/* Hero Glow Effect */}
      <div className="hero-glow absolute inset-0" />
      
      {/* Grid Pattern Overlay (Dark theme only) */}
      <div className="absolute inset-0 pointer-events-none opacity-20" />

      {/* Structured Content Wrapper */}
      <div className="relative z-10 flex flex-col min-h-screen">
        
        {/* Navigation Area */}
        <header className="w-full max-w-[90rem] mx-auto px-6 md:px-12 py-4">
          <Navbar />
        </header>
        
        {/* Main Content Area */}
        <main className="flex-grow w-full max-w-[90rem] mx-auto px-6 md:px-12 py-8 flex items-center">
          <section className="w-full">
            <Hero />
          </section>
        </main>

        {/* Subtle Footer Accent */}
        <footer className="w-full max-w-[90rem] mx-auto px-6 md:px-12 py-6 text-xs uppercase tracking-widest opacity-40"
          style={{ color: 'var(--text-muted)' }}>
          <div className="h-[1px] w-full mb-4" 
            style={{ background: 'linear-gradient(to right, transparent, var(--accent-color) 50%, transparent)' }} />
          <p className="text-center font-medium">Elevating Digital Architecture © 2024</p>
        </footer>
      </div>
    </div>
  );
}

export default Home;