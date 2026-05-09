import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import lovableQr from '../qr/qr.jpg';

function Pricing() {
  const [backendStatus, setBackendStatus] = useState('Checking...');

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

  return (
    <div 
      className="relative min-h-screen overflow-hidden px-6 py-32 sm:px-8 lg:px-12"
      style={{
        backgroundColor: 'var(--bg-color)',
        color: 'var(--text-main)',
      }}
    >
      <div className="absolute inset-0" style={{
        background: 'radial-gradient(circle at top left, rgba(0, 163, 108, 0.08), transparent 40%)',
      }} />
      <div className="relative mx-auto max-w-6xl space-y-10">
        <motion.div initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
          <p 
            className="text-sm uppercase tracking-[0.28em]"
            style={{ color: 'var(--accent-color)' }}
          >Pricing Plans - {backendStatus}</p>
          <h1 
            className="mt-4 text-5xl font-black tracking-[-0.04em] sm:text-6xl"
            style={{ color: 'var(--text-main)' }}
          >
            Choose your premium path
          </h1>
          <p 
            className="mt-5 max-w-3xl text-base sm:text-lg"
            style={{ color: 'var(--text-muted)' }}
          >
            Flexible plans for learners and interviewers. Unlock personalised mentorship, deep analytics, and expert-led pathways designed for long-term success.
          </p>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-2">
          {[
            { 
              name: 'Spring Boot Course 0 to 100', 
              price: '₹999', 
              features: ['Starting from 21 May', 'Complete Spring Boot journey from basics to advanced'], 
              buttonText: 'Pay Now', 
              link: 'lovableQr' // Replace with actual QR payment link
            },
            { 
              name: 'Buy Lovable Project', 
              price: '₹499', 
              features: ['Lovable clone – full package purchase for ₹499'], 
              buttons: [
                { text: 'Pay Now', price: 499, link: lovableQr }
              ]
            },
          ].map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: index * 0.1 }}
              className="rounded-[32px] border p-7 glass-card"
              style={{
                borderColor: 'var(--border-color)',
                backgroundColor: 'var(--surface-color)',
              }}
            >
              <div className="mb-6 flex items-center justify-between">
                <p 
                  className="text-xl font-semibold"
                  style={{ color: 'var(--text-main)' }}
                >{plan.name}</p>
                {plan.price && <p 
                  className="text-lg font-semibold"
                  style={{ color: 'var(--accent-color)' }}
                >{plan.price}</p>}
              </div>
              <ul className="space-y-3 text-sm">
                {plan.features.map((feature) => (
                  <li 
                    key={feature}
                    style={{ color: 'var(--text-muted)' }}
                  >• {feature}</li>
                ))}
              </ul>
              {plan.buttons ? (
                <div className="mt-8 space-y-3">
                  {plan.buttons.map((btn) => (
                    <a key={btn.text} href={btn.link} target="_blank" rel="noopener noreferrer">
                      <button 
                        className="w-full rounded-full px-5 py-3 text-sm font-semibold shadow-glow transition hover:-translate-y-0.5"
                        style={{
                          backgroundColor: 'var(--accent-color)',
                          color: 'var(--bg-color)',
                        }}
                      >
                        {btn.text} - ₹{btn.price}
                      </button>
                    </a>
                  ))}
                </div>
              ) : (
                <a href={plan.link} target="_blank" rel="noopener noreferrer">
                  <button 
                    className="mt-8 w-full rounded-full px-5 py-3 text-sm font-semibold shadow-glow transition hover:-translate-y-0.5"
                    style={{
                      backgroundColor: 'var(--accent-color)',
                      color: 'var(--bg-color)',
                    }}
                  >
                    {plan.buttonText}
                  </button>
                </a>
              )}

              <div 
                className="mt-6 rounded-3xl border px-4 py-4 text-sm leading-6 sm:text-base"
                style={{
                  borderColor: 'var(--border-color)',
                  backgroundColor: 'var(--secondary-bg)',
                  color: 'var(--text-muted)',
                }}
              >
                <p className="font-semibold">Pay the amount shown above and complete your payment via the QR link.</p>
                <p className="mt-3">You will be verified and notified in less than an hour.</p>
                <p className="mt-3 font-semibold">Caution:</p>
                <p>Be sure to pay the correct amount, else it can take up to 24-48 hours for reschedule of payment.</p>
                <p className="mt-3 font-semibold">Disclaimer:</p>
                <p>After buying the course there is no refund provided. As a startup we value our students but not inconsistencies.</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Pricing;
