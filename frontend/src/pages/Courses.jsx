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
      {/* Inject a quick style snippet for cleaner scrollbar appearance */}
      <style>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 5px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(255, 255, 255, 0.1);
          border-radius: 9999px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: rgba(255, 255, 255, 0.25);
        }
      `}</style>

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
          >Courses </p>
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
              name: 'TCS NQT LIVE 2027', 
              price: '₹1999', 
              features: [
                'Starting from 21 May',
                'Comprehensive TCS NQT preparation course covering Foundation and Advanced levels.',
                '100% updated to match the latest 2026 TCS NQT pattern and difficulty level.',
                '🔥 Key Highlights',
                '• Complete TCS NQT Prep: One-stop solution covering the entire Foundation + Advanced syllabus.',
                '• Latest 2026 Pattern: 100% updated to match the exact difficulty level of current TCS drives.',
                '• Theory + Practice: Step-by-step conceptual videos followed by intensive hands-on coding.',
                '• Exam-Ready Mocks: Simulated mock tests with exact sectional timers and marking schemes.',
                ' ',
                '📚 What You Will Master',
                '• Foundation Section: Shortcuts and speed-math tricks for Numerical, Verbal, and Reasoning Ability.',
                '• Advanced Sections: High-yield practice to help you target the higher-tier TCS packages (Digital and Prime profiles).',
                '• Coding Mastery: Data Structures and Algorithms simplified specifically for the TCS compiler environment.',
                '• Past Exam Questions: Video solutions to actual Previous Year Questions (PYQs) from recent NQT cycles.',
                ' ',
                '💻 Premium Course Features',
                '• Zero-to-Hero Coding: Designed carefully for beginners—no advanced prior coding knowledge required.',
                '• Full-Length Mock Tests: Multiple exam-level mock tests with detailed analytics and performance scorecards.',
                '• Step-by-Step Explanations: Comprehensive text and video solutions for every single test question.',
                '• Revision Notes: Downloadable cheat sheets, formula sheets, and code snippets for last-minute revision.',
                '• Doubt Support: Dedicated discussion forum to clear your technical and aptitude doubts quickly.',
                '• Flexible Learning: 24/7 validity access on both mobile and desktop screens. untill tcs nqt 2027 exam day.'
              ], 
              buttonText: 'Pay Now', 
              link: 'https://rzp.io/rzp/TCSNQTCOURSE'
            },
            { 
              name: 'Spring Boot Course 0 to 100', 
              price: '₹1999', 
              features: ['Starting from 21 May', 'Complete Spring Boot journey from basics to advanced','🔥 Key Highlights',
                '• Ultimate Backend Roadmap: Absolute beginner to production-ready enterprise developer.',
                '• Modern Tech Stack: Deep dive into Spring Boot 3.x, Spring Security 6, OAuth2, and JPA/Hibernate.',
                '• Real-World Architecture: Microservices development using Spring Cloud, Docker, and Kubernetes.',
                '• Production Projects: Build and deploy robust, scalable REST APIs and full-stack solutions.',
                ' ',
                '📚 What You Will Master',
                '• Core Fundamentals: Comprehensive understanding of Dependency Injection, Inversion of Control, and Beans.',
                '• Security Protocols: Complete implementation of JWT authentication and method-level access controls.',
                '• Data Management: Advanced querying with Spring Data JPA, transaction handling, and database migrations.',
                '• Scaling & Messaging: Asynchronous processing utilizing Kafka, RabbitMQ, and Redis caching layers.',
                ' ',
                '💻 Premium Course Features',
                '• Production-Grade Code: Clean-code architecture based on Industry-standard design patterns.',
                '• Architectural Blueprints: Step-by-step code reviews, system design analysis, and debugging guides.',
                '• Interview Toolkits: Curated assignments, real enterprise case studies, and mock technical interview rounds.',
                '• Code Repositories: Direct access to production-ready GitHub repositories and boilerplate templates.',
                '• Dev Support: Dedicated Discord forum for swift technical review and pipeline troubleshooting.',
                '• Flexible Learning: 24/7 lifetime/validity access on both mobile and desktop screens.'
              ], 
              buttonText: 'Pay Now', 
              link: 'https://rzp.io/rzp/SpringBootCourse_0to100'
            },
            { 
              name: 'Buy Lovable Project', 
              price: '₹499', 
              features: [
                '🔥 Key Highlights',
                '• Full Stack Engine: Complete source code delivery of the highly requested Lovable Clone.',
                '• Production Ready: Polished, production-tested architectural foundation ready to self-host instantly.',
                '• Modern UI/UX Architecture: Beautiful layouts designed natively using Tailwind CSS and Framer Motion.',
                '• Highly Configurable: Clean structural separation making features easy to customize or strip down.',
                ' ',
                '📚 What You Will Master',
                '• Component Strategy: Modular, reusable component design patterns across global layouts.',
                '• Seamless Integration: Connecting responsive UI elements cleanly to modern API environments.',
                '• State & Transitions: Handling subtle animations, dynamic state logic, and visual transitions cleanly.',
                '• Deployment Strategies: Best practices for deploying the application on Vercel, Netlify, or custom VPS.',
                ' ',
                '💻 Premium Course Features',
                '• Clean Source Code: Complete codebase access with inline notes and documentation strings.',
                '• Zero Dependencies bloat: Built lean with performant libraries for lightning fast responses.',
                '• Step-by-Step Setup: Step-by-step documentation on setting up local environments and variables.',
                '• Assets & Resources: Includes all associated SVG elements, UI assets, and style theme properties.',
                '• Upgrade Path: Community forum access for tracking visual iterations and engine patches.',
                '• Lifetime File Access: Unlimited lifetime access to the zip codebase package with future build fixes.'], 
              buttonText: 'Pay Now', 
              link: 'https://rzp.io/rzp/SpringBootCourse_0to100'
            },
           
          ].map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: index * 0.1 }}
              className="rounded-[32px] border p-7 glass-card flex flex-col justify-between"
              style={{
                borderColor: 'var(--border-color)',
                backgroundColor: 'var(--surface-color)',
              }}
            >
              <div>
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
                
                {/* Scroll container setup to keep length uniform */}
                <div className="max-h-60 overflow-y-auto pr-2 custom-scrollbar">
                  <ul className="space-y-3 text-sm">
                    {plan.features.map((feature, fIdx) => (
                      <li 
                        key={fIdx}
                        style={{ color: 'var(--text-muted)' }}
                      >
                        {feature.startsWith('🔥') || feature.startsWith('📚') || feature.startsWith('💻') ? (
                          <span className="font-bold block mt-3 mb-1 text-white">{feature}</span>
                        ) : (
                          feature
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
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