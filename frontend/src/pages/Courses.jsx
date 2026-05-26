import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';
import { ArrowLeft, X, ShieldCheck, BookOpen, Layers, Clock, CheckCircle } from 'lucide-react';
// Change this on line 4 of Courses.jsx
import CourseDetail from '../components/CourseDetail'; // Importing the detailed content page below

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
  const coursesData = [
    {
      id: 'tcs-nqt-2027',
      name: 'TCS NQT LIVE 2027', 
      price: '₹1999', 
      isPopular: false,
      tagline: 'Crack Foundation & Advanced Profiles (Ninja, Digital, Prime)',
      duration: 'Full Live Access until Exam Day',
      totalModules: '14 Core Modules',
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
      link: 'https://rzp.io/rzp/TCSNQTCOURSE',
      syllabus: [
        { title: "Module 1: Numerical Ability Foundation", topics: ["Speed Math & Short Tricks", "Number Systems & Divisibility", "Percentages, Profit & Loss", "Ratio & Proportion"] },
        { title: "Module 2: Advanced Reasoning & Verbal", topics: ["Data Interpretation Matrix", "Syllogism & Logical Venn Diagrams", "Critical Reasoning Patterns", "Sentence Correction & Vocabulary"] },
        { title: "Module 3: Advanced Coding Engine (Digital/Prime)", topics: ["TCS Compiler Environment Setup", "Arrays & String Manipulation (20+ LeetCode)", "Searching & Sorting Algorithms", "Recursion & Dynamic Programming Essentials"] },
        { title: "Module 4: Actual Mock & PYQs Analysis", topics: ["2025 & 2026 Live Solved Papers", "Full-Length Mocks with Sectional Timers", "HR & Technical Interview Strategies"] }
      ]
    },
    { 
      id: 'spring-boot-0-to-100',
      name: 'Spring Boot Course 0 to 100', 
      price: '₹1999', 
      isPopular: true, 
      tagline: 'Absolute Beginner to Production-Ready Enterprise Backend Engineer',
      duration: 'Lifetime Validity',
      totalModules: '18 Comprehensive Modules',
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
        '• Architectural Blueprints: Step-by-Step code reviews, system design analysis, and debugging guides.',
        '• Interview Toolkits: Curated assignments, real enterprise case studies, and mock technical interview rounds.',
        '• Code Repositories: Direct access to production-ready GitHub repositories and boilerplate templates.',
        '• Dev Support: Dedicated Discord forum for swift technical review and pipeline troubleshooting.',
        '• Flexible Learning: 24/7 lifetime/validity access on both mobile and desktop screens.'
      ], 
      buttonText: 'Pay Now', 
      link: 'https://rzp.io/rzp/SpringBootCourse_0to100',
      syllabus: [
        { title: "Module 1: Spring Framework Foundation", topics: ["Inversion of Control (IoC)", "Dependency Injection Types", "Spring Bean Lifecycle", "ApplicationContext Architecture"] },
        { title: "Module 2: REST API Engine & Data JPA", topics: ["Building Clean REST Controllers", "DTO Pattern Implementation", "Spring Data JPA & Hibernate Custom Queries", "Database Migrations using Liquibase/Flyway"] },
        { title: "Module 3: Enterprise Production Security", topics: ["Spring Security 6 Architecture Filters", "JWT Authentication Custom Filter Implementation", "Method Level Authorization Roles", "OAuth2 Social Login Configuration"] },
        { title: "Module 4: Microservices & Cloud Scaling", topics: ["Spring Cloud Service Discovery (Eureka)", "API Gateway Routing & Filters", "Kafka & RabbitMQ Messaging Layers", "Docker Containerization & Kubernetes Deployment"] }
      ]
    },
    { 
      id: 'lovable-clone-project',
      name: 'Buy Lovable Project', 
      price: '₹499', 
      isPopular: false,
      tagline: 'Get Complete Production Ready Source Code Architecture',
      duration: 'Instant ZIP File Delivery',
      totalModules: 'Complete Codebase Packaging',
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
      link: 'https://rzp.io/rzp/SpringBootCourse_0to100',
      syllabus: [
        { title: "Section 1: Frontend Engine Structure", topics: ["Tailwind CSS Themes Setup", "Framer Motion Interactive Layer Configs", "Global Component UI Tree", "Highly Optimised Asset Management"] },
        { title: "Section 2: API Setup & Self Hosting", topics: ["Environment Variables Mapping", "Deploying to Vercel/Netlify instantly", "Configuring Custom Webhook Systems"] }
      ]
    },
  ];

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
                className={`relative rounded-[32px] border p-8 flex flex-col justify-between transition-all duration-300 hover:scale-[1.02] shadow-xl cursor-pointer ${
                  plan.isPopular 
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

                  <div className="max-h-64 overflow-y-auto pr-2 custom-scrollbar flex-grow mb-6" onClick={(e) => e.stopPropagation()}>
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