import Hero from '../components/Hero'; // ✅ Removed Navbar import
import { useEffect, useState } from 'react';

function Home() {
  const offerLetters = [
    '/offerletters/Bluestock OFFER-LETTER.png',
    '/offerletters/TCS OFFER-LETTER.png',
    '/offerletters/zorvyn OFFER-LETTER.png'
  ];

  const [selectedImage, setSelectedImage] = useState(null);
  const [currentTheme, setCurrentTheme] = useState('dark');

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme') || 'dark';
    document.documentElement.setAttribute('data-theme', savedTheme);
    setCurrentTheme(savedTheme);

    const observer = new MutationObserver(() => {
      const updatedTheme = document.documentElement.getAttribute('data-theme') || 'dark';
      setCurrentTheme(updatedTheme);
    });

    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    return () => observer.disconnect();
  }, []);

  const isLightMode = currentTheme === 'light';

  const themeStyles = isLightMode ? {
    '--page-bg': '#fff1f2',
    '--card-bg': '#ffffff',
    '--border-color': '#ffe4e6',
    '--text-primary': '#0f172a',
    '--text-secondary': '#475569',
    '--accent-color': '#db2777',
    '--marquee-bg': 'rgba(255, 255, 255, 0.7)',
  } : {
    '--page-bg': 'var(--bg-color)',
    '--card-bg': '#131926',
    '--border-color': 'rgba(255, 255, 255, 0.08)',
    '--text-primary': 'var(--text-main)',
    '--text-secondary': 'var(--text-muted)',
    '--accent-color': 'var(--accent-color)',
    '--marquee-bg': 'rgba(255, 255, 255, 0.01)',
  };

  return (
    <div 
      className="relative min-h-screen w-full transition-all duration-500 ease-in-out overflow-hidden font-sans" 
      style={{ 
        backgroundColor: 'var(--page-bg)', 
        color: 'var(--text-primary)',
        ...themeStyles 
      }}
    >
      <div 
        className="absolute inset-0 pointer-events-none transition-opacity duration-500 z-0"
        style={{
          background: isLightMode 
            ? 'radial-gradient(circle at top left, rgba(244, 63, 94, 0.12), transparent 45%)'
            : 'radial-gradient(circle at top left, rgba(0, 163, 108, 0.08), transparent 40%)',
        }} 
      />
      
      <div className={`absolute inset-0 pointer-events-none opacity-20 z-0 ${isLightMode ? 'hidden' : 'block'}`} />

      <div className="relative z-10 flex flex-col min-h-screen">
        
        {/* ✅ The duplicate header element that loaded <Navbar /> here has been completely removed */}
        
        <main className="flex-grow w-full max-w-[100rem] mx-auto px-6 md:px-12 py-8 flex flex-col gap-16 items-center justify-center">
          <section className="w-full">
            <Hero />
          </section>

          <section className="w-full max-w-7xl mx-auto flex flex-col items-center gap-6 overflow-hidden">
            <h2 
              className="text-xs font-bold tracking-widest uppercase transition-colors duration-300" 
              style={{ color: 'var(--accent-color)' }}
            >
              My Recent Offer Letters
            </h2>
            
            <div 
              className="relative w-full rounded-3xl overflow-hidden border shadow-xl backdrop-blur-md py-8 flex transition-all duration-300"
              style={{
                backgroundColor: 'var(--marquee-bg)',
                borderColor: 'var(--border-color)'
              }}
            >
              <div 
                className="absolute inset-y-0 left-0 w-24 pointer-events-none z-10 transition-all duration-300" 
                style={{ background: `linear-gradient(to right, var(--page-bg), transparent)` }}
              />
              <div 
                className="absolute inset-y-0 right-0 w-24 pointer-events-none z-10 transition-all duration-300" 
                style={{ background: `linear-gradient(to left, var(--page-bg), transparent)` }}
              />

              <div className="flex gap-8 animate-marquee whitespace-nowrap min-w-full">
                {[...offerLetters, ...offerLetters].map((src, index) => (
                  <button
                    onClick={() => setSelectedImage(src)}
                    key={`${src}-${index}`}
                    className="flex-shrink-0 w-52 h-72 sm:w-60 sm:h-80 flex items-center justify-center rounded-2xl p-4 border transition-all duration-300 hover:scale-[1.03] cursor-pointer z-20 outline-none hover:shadow-md"
                    style={{
                      backgroundColor: isLightMode ? '#ffffff' : 'rgba(255, 255, 255, 0.02)',
                      borderColor: 'var(--border-color)',
                    }}
                    title="Click to expand high-res preview"
                  >
                    <img
                      src={src}
                      alt={`Offer Letter Preview ${index + 1}`}
                      className="max-w-full max-h-full object-contain rounded-xl shadow-sm"
                    /> 
                  </button>
                ))}
              </div>
            </div>
          </section>
        </main>

        <footer 
          className="w-full max-w-[100rem] mx-auto px-6 md:px-12 py-8 text-xs uppercase tracking-widest transition-opacity duration-300"
          style={{ color: 'var(--text-secondary)', opacity: isLightMode ? 0.7 : 0.4 }}
        >
          <div 
            className="h-[1px] w-full mb-6" 
            style={{ background: 'linear-gradient(to right, transparent, var(--accent-color) 50%, transparent)' }} 
          />
          <p className="text-center font-bold tracking-widest">CodeRizzEngineers For A Change © 2025</p>
        </footer>
      </div>

      {selectedImage && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-4 transition-all duration-300 animate-fadeIn"
          onClick={() => setSelectedImage(null)} 
        >
          <div 
            className="relative max-w-3xl max-h-[85vh] w-full flex items-center justify-center"
            onClick={(e) => e.stopPropagation()} 
          >
            <button 
              className="absolute -top-14 right-0 text-white text-3xl font-light hover:text-pink-400 transition-colors cursor-pointer focus:outline-none bg-black/40 w-10 h-10 rounded-full flex items-center justify-center"
              onClick={() => setSelectedImage(null)}
              aria-label="Close image interface overlay"
            >
              ✕
            </button>
            
            <img 
              src={selectedImage} 
              alt="Expanded high-resolution document preview" 
              className="max-w-full max-h-[85vh] object-contain rounded-2xl shadow-2xl border border-white/10"
            />
          </div>
        </div>
      )}
    </div>
  );
}

export default Home;