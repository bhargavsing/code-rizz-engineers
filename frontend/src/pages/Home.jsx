import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import { useEffect, useState } from 'react';

function Home() {
  // Exact name and case match from your VS Code sidebar
  // Change %20 to regular spaces to exactly match your filenames
  const offerLetters = [
    '/offerletters/Bluestock OFFER-LETTER.png',
    '/offerletters/TCS OFFER-LETTER.png',
    '/offerletters/zorvyn OFFER-LETTER.png'
  ];

  // State to track which image is currently selected for the popup view
  const [selectedImage, setSelectedImage] = useState(null);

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
        <main className="flex-grow w-full max-w-[90rem] mx-auto px-6 md:px-12 py-8 flex flex-col gap-12 items-center justify-center">
          {/* Hero Section */}
          <section className="w-full">
            <Hero />
          </section>

          {/* Offer Letters Infinite Scroll Band Section */}
          <section className="w-full max-w-5xl mx-auto flex flex-col items-center gap-6 overflow-hidden">
            <h2 className="text-sm font-semibold tracking-widest uppercase opacity-75" style={{ color: 'var(--accent-color)' }}>
              My Recent Offer Letters
            </h2>
            
            {/* Infinite Marquee Container */}
            <div className="relative w-full rounded-2xl overflow-hidden border shadow-2xl backdrop-blur-md py-6 flex"
                >
              {/* Left & Right subtle mask fade styling */}
              <div className="absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-[var(--bg-color)] to-transparent pointer-events-none z-10 opacity-30" />
              <div className="absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-[var(--bg-color)] to-transparent pointer-events-none z-10 opacity-30" />

              {/* Scrolling Track Group */}
              <div className="flex gap-8 animate-marquee whitespace-nowrap min-w-full">
                {[...offerLetters, ...offerLetters].map((src, index) => (
                  <button
                    onClick={() => setSelectedImage(src)}
                    key={`${src}-${index}`}
                    className="flex-shrink-0 w-48 h-64 sm:w-56 sm:h-72 flex items-center justify-center rounded-xl p-3 border border-white/5 transition-transform duration-300 hover:scale-105 hover:border-white/20 cursor-pointer z-20 outline-none focus:border-[var(--accent-color)]"
                    title="Click to view full image"
                  >
                    <img
                      src={src}
                      alt={`Offer Letter ${index + 1}`}
                      className="max-w-full max-h-full object-contain rounded-lg shadow-md"
                    /> 
                    
                  </button>
                ))}
              </div>
            </div>
          </section>
        </main>

        {/* Subtle Footer Accent */}
        <footer className="w-full max-w-[90rem] mx-auto px-6 md:px-12 py-6 text-xs uppercase tracking-widest opacity-40"
          style={{ color: 'var(--text-muted)' }}>
          <div className="h-[1px] w-full mb-4" 
            style={{ background: 'linear-gradient(to right, transparent, var(--accent-color) 50%, transparent)' }} />
          <p className="text-center font-medium">CodeRizzEngineers For A Change © 2025</p>
        </footer>
      </div>

      {/* Modal Popup Overlay (Triggers when an image is clicked) */}
      {selectedImage && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4 transition-all duration-300 animate-fadeIn"
          onClick={() => setSelectedImage(null)} // Closes the modal when clicking on the dark backdrop
        >
          <div 
            className="relative max-w-3xl max-h-[85vh] w-full flex items-center justify-center"
            onClick={(e) => e.stopPropagation()} // Prevents closing modal when clicking the image itself
          >
            {/* Close Button */}
            <button 
              className="absolute -top-12 right-0 sm:-right-8 text-white text-3xl font-light hover:opacity-70 transition-opacity cursor-pointer focus:outline-none"
              onClick={() => setSelectedImage(null)}
              aria-label="Close custom view"
            >
              ✕
            </button>
            
            {/* High-Res Target Image */}
            <img 
              src={selectedImage} 
              alt="Expanded Offer Letter" 
              className="max-w-full max-h-[85vh] object-contain rounded-xl shadow-2xl border border-white/10"
            />
          </div>
        </div>
      )}
    </div>
  );
}

export default Home;