import { useState, useEffect } from 'react';
import { Sun, Moon, ArrowRight, Menu, X, LogOut } from 'lucide-react';
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const navItems = [
  { name: 'Home', path: '/' },
  { name: 'Dashboard', path: '/dashboard' },
  { name: 'Courses', path: '/courses' },
  {name: 'Practice', path:'/practice'}
];

function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [isDark, setIsDark] = useState(() => {
    if (typeof window !== 'undefined') {
      const theme = document.documentElement.getAttribute('data-theme') || 'dark';
      return theme === 'dark';
    }
    return true;
  });
  const [backendStatus, setBackendStatus] = useState('🔄');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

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
  // useless for production as it send 30sec pings every time (waste traffic or server start which will cost in real time)
  // useEffect(() => {
  //   const checkBackend = async () => {
  //     try {
  //       const response = await fetch('http://localhost:5000/');
  //       if (response.ok) {
  //         setBackendStatus('🟢');
  //       } else {
  //         setBackendStatus('🔴');
  //       }
  //     } catch (error) {
  //       setBackendStatus('🔴');
  //     }
  //   };

  //   checkBackend();
  //   const interval = setInterval(checkBackend, 30000);
  //   return () => clearInterval(interval);
  // }, []);

  const toggleTheme = () => {
    setIsDark(prev => !prev);
  };

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
  };

  const handleLogout = async () => {
    await logout();
    navigate('/');
    closeMobileMenu();
  };

  // Avatar component reused in both desktop and mobile
  const UserAvatar = () => (
    user.avatar
      ? <img
        src={user.avatar}
        alt={user.name}
        className="w-12 h-12 rounded-full object-cover border"
        style={{ borderColor: 'var(--accent-color)' }}
      />
      : <div
        className="w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm border"
        style={{
          backgroundColor: 'var(--accent-color)',
          borderColor: 'var(--accent-color)',
          color: 'white',
        }}
      >
        {user.name?.charAt(0).toUpperCase()}
      </div>
  );

  return (
    <>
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
            CoderizzEngineers
          </span>
        </div>

        <nav className="hidden items-center gap-8 md:flex">
          {navItems.map(item => (
            <Link
              key={item.name}
              to={item.path}
              className="text-sm font-medium transition"
              style={{ color: 'var(--text-main)' }}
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
            className="grid h-12 w-12 place-items-center rounded-full border transition"
            style={{
              borderColor: 'var(--border-color)',
              backgroundColor: isDark ? 'rgba(15, 61, 47, 0.6)' : 'rgba(232, 245, 233, 0.8)',
              color: 'var(--accent-color)',
            }}
            aria-label="Toggle theme"
          >
            {isDark ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          {user ? (
            <div className="flex items-center gap-3">
              {/* Avatar */}
              <UserAvatar />

              {/* Name - hidden on small screens */}
              <span
                className="text-sm font-medium hidden sm:inline"
                style={{ color: 'var(--text-main)' }}
              >
                {user.name}
              </span>

              {/* Logout button */}
              <button
                type="button"
                onClick={handleLogout}
                className="flex items-center gap-2 px-4 py-2 rounded-full border transition hover:scale-105"
                style={{
                  borderColor: 'var(--border-color)',
                  backgroundColor: isDark ? 'rgba(15, 61, 47, 0.6)' : 'rgba(232, 245, 233, 0.8)',
                  color: 'var(--accent-color)',
                }}
                aria-label="Logout"
              >
                <LogOut size={16} />
                <span className="text-sm font-medium hidden sm:inline">Logout</span>
              </button>
            </div>
          ) : (
            <motion.a
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              href="/auth"
              className="hidden accent-button sm:inline-flex"
            >
              Get Started <ArrowRight size={16} />
            </motion.a>
          )}

          <button
            type="button"
            onClick={toggleMobileMenu}
            className="grid h-11 w-11 place-items-center rounded-full border md:hidden transition"
            style={{
              borderColor: 'var(--border-color)',
              backgroundColor: isDark ? 'rgba(15, 61, 47, 0.6)' : 'rgba(232, 245, 233, 0.8)',
              color: 'var(--accent-color)',
            }}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </motion.header>

      {/* Mobile Menu */}
      <motion.nav
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: mobileMenuOpen ? 1 : 0, y: mobileMenuOpen ? 0 : -10 }}
        transition={{ duration: 0.3 }}
        className={`fixed inset-x-0 top-20 z-40 md:hidden ${mobileMenuOpen ? 'pointer-events-auto' : 'pointer-events-none'}`}
        style={{
          backgroundColor: isDark ? 'rgba(5, 13, 10, 0.95)' : 'rgba(248, 250, 249, 0.95)',
          borderBottom: `1px solid var(--border-color)`,
        }}
      >
        <div className="flex flex-col gap-4 px-6 py-6">
          {/* Mobile user info with avatar */}
          {user && (
            <div className="flex items-center gap-3 px-4 py-2 rounded-lg"
              style={{ backgroundColor: 'var(--secondary-bg)' }}
            >
              <UserAvatar />
              <span className="text-sm font-medium" style={{ color: 'var(--text-main)' }}>
                {user.name}
              </span>
            </div>
          )}

          {navItems.map(item => (
            <Link
              key={item.name}
              to={item.path}
              onClick={closeMobileMenu}
              className="text-sm font-medium transition px-4 py-2 rounded-lg"
              style={{
                color: 'var(--text-main)',
                backgroundColor: 'var(--secondary-bg)',
              }}
            >
              {item.name}
            </Link>
          ))}

          {user ? (
            <button
              onClick={handleLogout}
              className="text-sm font-medium transition px-4 py-2 rounded-lg flex items-center gap-2"
              style={{
                color: 'var(--text-main)',
                backgroundColor: 'var(--secondary-bg)',
              }}
            >
              <LogOut size={16} />
              Logout
            </button>
          ) : (
            <Link
              to="/auth"
              onClick={closeMobileMenu}
              className="text-sm font-medium transition px-4 py-2 rounded-lg accent-button justify-center inline-flex"
            >
              Get Started <ArrowRight size={16} />
            </Link>
          )}
        </div>
      </motion.nav>
    </>
  );
}

export default Navbar;