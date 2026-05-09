import { useState, useEffect } from 'react';
import { Sun, Moon, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const navItems = [
  { name: 'Home', path: '/' },
  { name: 'Dashboard', path: '/dashboard' },
  { name: 'Pricing', path: '/pricing' }
];

function Navbar() {
  const [isDark, setIsDark] = useState(() => {
    if (typeof window !== 'undefined') {
      return document.documentElement.getAttribute('data-theme') === 'dark';
    }
    return true;
  });
  const [backendStatus, setBackendStatus] = useState('🔄');

  useEffect(() => {
    const theme = isDark ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);

    const sendThemeToBackend = async () => {
      try {
        await fetch('http://localhost:5000/api/theme', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ theme })
        });
      } catch (error) {
        // Ignore if backend not available
      }
    };
    sendThemeToBackend();
  }, [isDark]);

  useEffect(() => {
    const checkBackend = async () => {
      try {
        const response = await fetch('http://localhost:5000/');
        if (response.ok) {
          setBackendStatus('🟢');
        } else {
          setBackendStatus('🔴');
        }
      } catch (error) {
        setBackendStatus('🔴');
      }
    };

    checkBackend();
    const interval = setInterval(checkBackend, 30000);
    return () => clearInterval(interval);
  }, []);

  const toggleTheme = () => {
    setIsDark(prev => !prev);
  };

  return (
    <motion.header
      initial={{ y: -32, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: 'easeOut' }}
      className="fixed inset-x-0 top-0 z-50 mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-5 sm:px-8 lg:px-12"
      style={{
        backgroundColor: isDark ? 'rgba(5, 13, 10, 0.8)' : 'rgba(248, 250, 249, 0.8)',
      }}
    >
      <div 
        className="glass-card px-4 py-3 rounded-full border"
        style={{
          borderColor: 'var(--border-color)',
          backgroundColor: isDark ? 'rgba(11, 26, 20, 0.6)' : 'rgba(255, 255, 255, 0.9)',
        }}
      >
        <span 
          className="text-lg font-semibold tracking-[0.15em]"
          style={{ color: 'var(--text-main)' }}
        >
          CoderizzEngineers {backendStatus}
        </span>
      </div>

      <nav className="hidden items-center gap-8 md:flex">
        {navItems.map(item => (
          <Link
            key={item.name}
            to={item.path}
            className="text-sm font-medium transition"
            style={{ 
              color: 'var(--text-main)',
            }}
            onMouseEnter={(e) => e.target.style.color = 'var(--accent-color)'}
            onMouseLeave={(e) => e.target.style.color = 'var(--text-main)'}
          >
            {item.name}
          </Link>
        ))}
      </nav>

      <div className="flex items-center gap-4">
        <button
          type="button"
          onClick={toggleTheme}
          className="grid h-11 w-11 place-items-center rounded-full border transition"
          style={{
            borderColor: 'var(--border-color)',
            backgroundColor: isDark ? 'rgba(15, 61, 47, 0.6)' : 'rgba(232, 245, 233, 0.8)',
            color: 'var(--accent-color)',
          }}
          aria-label="Toggle theme"
        >
          {isDark ? <Sun size={18} /> : <Moon size={18} />}
        </button>
        <motion.a
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.98 }}
          href="https://www.youtube.com/@CodeRizz"
          target="_blank"
          rel="noopener noreferrer"
          className="accent-button"
        >
          Get Started <ArrowRight size={16} />
        </motion.a>
      </div>
    </motion.header>
  );
}

export default Navbar;
