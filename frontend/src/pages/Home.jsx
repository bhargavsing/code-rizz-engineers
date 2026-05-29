import Hero from '../components/Hero';
import { useState } from 'react';
import About from '../components/About';
const offerLetters = [
  '/offerletters/Bluestock OFFER-LETTER.png',
  '/offerletters/TCS OFFER-LETTER.png',
  '/offerletters/zorvyn OFFER-LETTER.png',
];

function Home() {
  const [selectedImage, setSelectedImage] = useState(null);

  return (
    <div
      className="relative min-h-screen w-full overflow-hidden font-sans"
      style={{
        backgroundColor: 'var(--page-bg)',
        color: 'var(--text-primary)',
      }}
    >
      {/* Glow */}
      <div
        className="absolute inset-0 pointer-events-none z-0"
        style={{
          background:
            'radial-gradient(circle at top left, var(--glow-color), transparent 45%)',
        }}
      />

      {/* Main */}
      <div className="relative z-10 flex flex-col min-h-screen">
        <main className="flex-grow w-full max-w-[100rem] mx-auto px-6 md:px-12 py-8 flex flex-col gap-16 items-center justify-center">

          {/* Hero */}
          <section className="w-full">
            <Hero />
          </section>

          {/* Offer Letters */}
          <section className="w-full max-w-7xl mx-auto flex flex-col items-center gap-6 overflow-hidden">

            <h2
              className="text-xs font-bold tracking-widest uppercase"
              style={{
                color: 'var(--accent-color)',
              }}
            >
              My Recent Offer Letters
            </h2>

            {/* Marquee */}
            <div
              className="relative w-full rounded-3xl overflow-hidden border shadow-xl backdrop-blur-sm py-8 flex"
              style={{
                backgroundColor: 'var(--marquee-bg)',
                borderColor: 'var(--border-color)',
              }}
            >
              {/* Left Gradient */}
              <div
                className="absolute inset-y-0 left-0 w-24 pointer-events-none z-10"
                style={{
                  background:
                    'linear-gradient(to right, var(--page-bg), transparent)',
                }}
              />

              {/* Right Gradient */}
              <div
                className="absolute inset-y-0 right-0 w-24 pointer-events-none z-10"
                style={{
                  background:
                    'linear-gradient(to left, var(--page-bg), transparent)',
                }}
              />

              {/* Images */}
              <div className="flex gap-8 animate-marquee whitespace-nowrap min-w-full">
                {[...offerLetters, ...offerLetters].map(
                  (src, index) => (
                    <button
                      key={`${src}-${index}`}
                      onClick={() => setSelectedImage(src)}
                      className="flex-shrink-0 w-52 h-72 sm:w-60 sm:h-80 flex items-center justify-center rounded-2xl p-4 border hover:scale-[1.02] transition-transform duration-150 cursor-pointer z-20"
                      style={{
                        backgroundColor: 'var(--card-bg)',
                        borderColor: 'var(--border-color)',
                      }}
                    >
                      <img
                        src={src}
                        alt={`Offer Letter ${index + 1}`}
                        className="max-w-full max-h-full object-contain rounded-xl shadow-sm"
                      />
                    </button>
                  )
                )}
              </div>
            </div>
          </section>
       
          <About />
        
        </main>

        {/* Footer */}
        <footer
          className="w-full max-w-[100rem] mx-auto px-6 md:px-12 py-8 text-xs uppercase tracking-widest"
          style={{
            color: 'var(--text-secondary)',
            opacity: 0.7,
          }}
        >
          <div
            className="h-[1px] w-full mb-6"
            style={{
              background:
                'linear-gradient(to right, transparent, var(--accent-color) 50%, transparent)',
            }}
          />

          <p className="text-center font-bold tracking-widest">
            CodeRizzEngineers For A Change © 2025
          </p>
        </footer>
      </div>

      {/* Modal */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-sm p-4"
          onClick={() => setSelectedImage(null)}
        >
          <div
            className="relative max-w-3xl max-h-[85vh] w-full flex items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close */}
            <button
              className="absolute -top-14 right-0 text-white text-3xl font-light hover:text-pink-400 transition-colors duration-150 cursor-pointer bg-black/40 w-10 h-10 rounded-full flex items-center justify-center"
              onClick={() => setSelectedImage(null)}
            >
              ✕
            </button>

            {/* Image */}
            <img
              src={selectedImage}
              alt="Expanded preview"
              className="max-w-full max-h-[85vh] object-contain rounded-2xl shadow-2xl border border-white/10"
            />

            
          </div>

          
        </div>
      )}
    </div>
  );
}

export default Home;