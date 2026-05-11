import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { ArrowLeft } from 'lucide-react';
import lovableQr from '../qr/qr.jpg';

function Courses() {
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

  useEffect(() => {
    const script = document.createElement('script');
    script.defer = true;
    script.id = 'razorpay-embed-btn-js';
    script.src = 'https://cdn.razorpay.com/static/embed_btn/bundle.js';
    document.body.appendChild(script);

    return () => {
      const existingScript = document.getElementById('razorpay-embed-btn-js');
      if (existingScript) {
        document.body.removeChild(existingScript);
      }
    };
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
          <div className="mb-4">
            
            <button 
              onClick={() => window.history.back()} 
              className="flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition hover:-translate-y-0.5"
              style={{
                backgroundColor: 'var(--secondary-bg)',
                color: 'var(--text-main)',
                border: '1px solid var(--border-color)',
              }}
            >
              <ArrowLeft size={16} />
              Back
            </button>
          </div>
          <p 
            className="text-sm uppercase tracking-[0.28em]"
            style={{ color: 'var(--accent-color)' }}
          >Courses - {backendStatus}</p>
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
              price: '₹1999', 
              features: ['Starting from 21 May', 'Complete Spring Boot journey from basics to advanced'], 
              buttonText: 'Pay Now', 
              link: 'https://rzp.io/rzp/SpringBootCourse_0to100'
            },
            { 
              name: 'Buy Lovable Project', 
              price: '₹499', 
              features: ['Lovable clone – full package purchase for ₹499'], 
              buttons: [
                { text: 'Pay Now', price: 499, link: 'https://rzp.io/rzp/lovableCode' }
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
              {plan.buttons ? (
                <div className="mt-8 flex justify-center">
                  {plan.buttons.map((btn) => (
                    <div key={btn.text} className="razorpay-embed-btn" data-url={btn.link} data-text={`${btn.text} - ₹${btn.price}`} data-color="#528FF0" data-size="large"></div>
                  ))}
                </div>
              ) : (
                <div className="mt-8 flex justify-center">
                  
                  <div className="razorpay-embed-btn" data-url={plan.link} data-text={plan.buttonText || 'Pay Now'} data-color="#528FF0" data-size="large"></div>
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Courses;
