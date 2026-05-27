import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';
import { ArrowLeft, X, ShieldCheck, BookOpen, Layers, Clock, CheckCircle } from 'lucide-react';
// Change this on line 4 of Courses.jsx
import CourseDetail from '../components/CourseDetail'; // Importing the detailed content page below
import coursesData from '../data/courses'

function Courses() {
  const [backendStatus, setBackendStatus] = useState('Checking...');
  const [activePaymentUrl, setActivePaymentUrl] = useState(null);
  const [selectedCourse, setSelectedCourse] = useState(null);

  useEffect(() => {
    const checkBackend = async () => {
      try {
        const response = await fetch('http://localhost:5000/');
        if (response.ok) {
          setBackendStatus('Backend Connected');
        } else {
          setBackendStatus('Backend Error');
        }
      } catch (error) {
        setBackendStatus('Backend Not Connected');
      }
    };

    checkBackend();
  }, []);

  // Full rich syllabus content data matrix mapped to each dynamic course path


  // Render detail view page if a course card is opened
  if (selectedCourse) {
    return (
      <CourseDetail
        course={selectedCourse}
        onBack={() => setSelectedCourse(null)}
        onPay={(url) => setActivePaymentUrl(url)}
      />
    );
  }

  return (
    <>
      {/* Razorpay In-Page Payment Window Modal */}
      <AnimatePresence>
        {activePaymentUrl && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[200] bg-black/80 backdrop-blur-md flex flex-col p-4 md:p-8"
          >
            <div className="flex justify-between items-center mb-4 max-w-4xl w-full mx-auto">
              <span className="text-xs font-bold tracking-widest uppercase opacity-75 flex items-center gap-2" style={{ color: 'var(--text-main)' }}>
                <ShieldCheck size={16} className="text-[var(--accent-color,#10b981)]" /> Secure Checkout Window
              </span>
              <button
                onClick={() => setActivePaymentUrl(null)}
                className="flex items-center gap-2 px-4 py-2 bg-white/5 hover:bg-white/10 rounded-xl text-xs font-bold tracking-wider uppercase transition border border-white/10 text-white"
              >
                <X size={14} /> Close Window
              </button>
            </div>
            <div className="flex-grow w-full max-w-4xl mx-auto rounded-3xl overflow-hidden border border-white/10 bg-[#0c0f1d] shadow-2xl relative">
              <iframe
                src={activePaymentUrl}
                title="Razorpay Secure Payment Gateway"
                className="w-full h-full border-0"
                allow="payment"
                sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div
        className="relative min-h-screen overflow-hidden px-6 pt-6 pb-32 sm:px-8 lg:px-12"
        style={{
          backgroundColor: 'var(--bg-color)',
          color: 'var(--text-main)',
        }}
      >
        <style>{`
          .custom-scrollbar::-webkit-scrollbar { width: 5px; }
          .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
          .custom-scrollbar::-webkit-scrollbar-thumb { background: rgba(255, 255, 255, 0.1); border-radius: 9999px; }
          .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: rgba(255, 255, 255, 0.25); }
        `}</style>

        <div className="absolute inset-0" style={{
          background: 'radial-gradient(circle at top left, rgba(0, 163, 108, 0.08), transparent 40%)',
        }} />

        <div className="relative mx-auto max-w-7xl space-y-10">
          <motion.div initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <div className="mb-6">
              <button
                onClick={() => window.history.back()}
                className="flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition hover:-translate-y-0.5"
                style={{
                  backgroundColor: 'var(--secondary-bg)',
                  color: 'var(--text-main)',
                  border: '1px solid var(--border-color)',
                }}
              >
                <ArrowLeft size={16} /> Back
              </button>
            </div>
            <p className="text-sm uppercase tracking-[0.28em]" style={{ color: 'var(--accent-color)' }}>Courses </p>
            <h1 className="mt-4 text-5xl font-black tracking-[-0.04em] sm:text-6xl" style={{ color: 'var(--text-main)' }}>
              Choose your premium path
            </h1>
            <p className="mt-5 max-w-3xl text-base sm:text-lg" style={{ color: 'var(--text-muted)' }}>
              Flexible plans for learners and interviewers. Click on any card to view detailed course contents.
            </p>
          </motion.div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 pt-6">
            {coursesData.map((plan, index) => (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: index * 0.1 }}
                onClick={() => setSelectedCourse(plan)}
                className={`relative rounded-[32px] border p-8 flex flex-col justify-between transition-all duration-300 hover:scale-[1.02] shadow-xl cursor-pointer ${plan.isPopular
                  ? 'ring-2 ring-[var(--accent-color,#10b981)] bg-gradient-to-b from-white/[0.04] to-transparent shadow-[0_0_30px_rgba(0,163,108,0.15)]'
                  : 'bg-white/[0.01]'
                  }`}
                style={{
                  borderColor: plan.isPopular ? 'var(--accent-color)' : 'var(--border-color)',
                  backgroundColor: plan.isPopular ? 'none' : 'var(--surface-color)',
                }}
              >
                {plan.isPopular && (
                  <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full text-[10px] font-black tracking-widest uppercase bg-gradient-to-r from-[#10b981] to-[#059669] text-black shadow-lg">
                    Most Popular
                  </span>
                )}

                <div className="flex flex-col flex-grow">
                  <div className="mb-6 flex flex-col gap-2">
                    <p className="text-2xl font-black tracking-tight" style={{ color: 'var(--text-main)' }}>{plan.name}</p>
                    {plan.price && (
                      <div className="flex items-baseline gap-1 mt-1">
                        <span className="text-3xl font-black tracking-tight" style={{ color: plan.isPopular ? 'var(--accent-color)' : 'var(--text-main)' }}>
                          {plan.price}
                        </span>
                        <span className="text-xs opacity-50 font-medium solutions-txt">/ full access</span>
                      </div>
                    )}
                  </div>

                  <div className="w-full h-[1px] bg-white/5 mb-5" />

                  <div className="max-h-64 overflow-y-auto pr-2 custom-scrollbar flex-grow mb-6" >
                    <ul className="space-y-3.5 text-sm">
                      {plan.features.map((feature, fIdx) => (
                        <li key={fIdx} style={{ color: 'var(--text-muted)' }} className="leading-relaxed opacity-90">
                          {feature.startsWith('🔥') || feature.startsWith('📚') || feature.startsWith('💻') ? (
                            <span className="font-extrabold block mt-4 mb-1.5 text-white tracking-wide text-xs uppercase">{feature}</span>
                          ) : (
                            feature
                          )}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-4 flex justify-center">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation(); // Prevents triggers to main parent components
                      setActivePaymentUrl(plan.link);
                    }}
                    className="w-full py-4 rounded-2xl font-black uppercase tracking-widest text-xs border transition-all active:scale-95 text-white shadow-md"
                    style={{ backgroundColor: '#528FF0', borderColor: 'rgba(255,255,255,0.1)' }}
                  >
                    {plan.buttonText || 'Pay Now'}
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

export default Courses;