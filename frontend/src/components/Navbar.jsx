import { useState, useEffect } from 'react';
import { Sun, Moon, ArrowRight, Menu, X, LogOut } from 'lucide-react';
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const navItems = [
  { name: 'Home', path: '/' },
  { name: 'Dashboard', path: '/dashboard' },
  { name: 'Courses', path: '/courses' },
  { name: 'Practice', path: '/practice' }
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
    user?.avatar
      ? <img
        src={user.avatar}
        alt={user.name}
        className="w-8 h-8 sm:w-12 sm:h-12 rounded-full object-cover border"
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
        {user?.name?.charAt(0).toUpperCase()}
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
              <UserAvatar />
              <span
                className="text-sm font-medium hidden sm:inline"
                style={{ color: 'var(--text-main)' }}
              >
                {user.name}
              </span>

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
            <Link
              to="/auth"
              className="hidden accent-button sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium transition-all"
            >
              Get Started <ArrowRight size={16} />
            </Link>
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
              className="text-sm font-medium transition px-4 py-2 rounded-lg flex items-center gap-2 w-full text-left"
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
              className="text-sm font-medium transition px-4 py-2 rounded-lg accent-button justify-center inline-flex items-center gap-2"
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