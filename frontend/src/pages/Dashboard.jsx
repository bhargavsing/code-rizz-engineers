import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';

function Dashboard() {
  const [backendMessage, setBackendMessage] = useState('');

  useEffect(() => {
    const fetchBackendData = async () => {
      try {
        const response = await fetch('http://localhost:5000/');
        const data = await response.json();
        setBackendMessage(data.message);
      } catch (error) {
        console.error('Error fetching from backend:', error);
        setBackendMessage('Backend not connected');
      }
    };

    fetchBackendData();
  }, []);

  return (
    <div 
      className="relative min-h-screen overflow-hidden px-6 py-32 sm:px-8 lg:px-12"
      style={{
        backgroundColor: 'var(--bg-color)',
      }}
    >
      <div className="absolute inset-0" style={{
        background: 'radial-gradient(circle at top left, rgba(0, 163, 108, 0.08), transparent 40%)',
      }} />
      <div 
        className="relative mx-auto max-w-6xl rounded-[40px] border p-8 shadow-[0_40px_120px_rgba(0,0,0,0.35)] glass-card"
        style={{
          borderColor: 'var(--border-color)',
          backgroundColor: 'var(--surface-color)',
        }}
      >
        <motion.div initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
          <div 
            className="mb-6 inline-flex items-center gap-3 rounded-full border px-4 py-2 text-sm"
            style={{
              borderColor: 'var(--border-color)',
              backgroundColor: 'var(--secondary-bg)',
              color: 'var(--accent-color)',
            }}
          >
            Dashboard Preview - {backendMessage}
          </div>
          <h1 
            className="text-4xl font-black tracking-[-0.04em] sm:text-5xl"
            style={{ color: 'var(--text-main)' }}
          >
            Your learning engine in one premium control center
          </h1>
          <p 
            className="mt-5 max-w-3xl text-base leading-8 sm:text-lg"
            style={{ color: 'var(--text-muted)' }}
          >
            Track progress, review interview simulations, and explore personalised study paths built for high performers. Everything you need to stay ahead is designed with futuristic clarity and effortless motion.
          </p>
        </motion.div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {[
            { title: 'Real-time score', value: '84%', note: 'Interview readiness' },
            { title: 'Active streak', value: '12 days', note: 'Consistency growth' },
            { title: 'Top skills', value: 'React, DSA, System Design', note: 'Skill focus' },
          ].map((item) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: 'easeOut' }}
              className="rounded-[24px] border p-6"
              style={{
                borderColor: 'var(--border-color)',
                backgroundColor: 'var(--surface-color)',
              }}
            >
              <p 
                className="text-sm uppercase tracking-[0.26em]"
                style={{ color: 'var(--accent-color)' }}
              >{item.title}</p>
              <p 
                className="mt-4 text-3xl font-semibold"
                style={{ color: 'var(--text-main)' }}
              >{item.value}</p>
              <p 
                className="mt-2 text-sm"
                style={{ color: 'var(--text-muted)' }}
              >{item.note}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
