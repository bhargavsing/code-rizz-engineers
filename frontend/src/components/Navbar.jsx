import { useState, useEffect } from 'react';
import { Sun, Moon, ArrowRight, Menu, X, LogOut } from 'lucide-react';
import { motion } from 'framer-motion';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const navItems = [
  { name: 'Home', path: '/' },
  { name: 'Dashboard', path: '/dashboard' },
  { name: 'Courses', path: '/courses' },
  { name: 'Free', path: '/welcome-video' },
  { name: 'Practice', path: '/practice' },
  { name: 'Contests', path: '/contests' }, // ← add this

];

function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [isDark, setIsDark] = useState(() => {
    if (typeof window !== 'undefined') {
      const theme = document.documentElement.getAttribute('data-theme') || 'dark';
      return theme === 'dark';
    }
    return true;
  });
  const [navbarThemeOverride, setNavbarThemeOverride] = useState(() => {
    if (typeof window !== 'undefined') {
      return document.documentElement.getAttribute('data-navbar-theme') || '';
    }
    return '';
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
        // Soft fallback if server is unreachable
      }
    };
    sendThemeToBackend();
  }, [isDark]);

  useEffect(() => {
    const observer = new MutationObserver(() => {
      setNavbarThemeOverride(document.documentElement.getAttribute('data-navbar-theme') || '');
    });

    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-navbar-theme'],
    });

    return () => observer.disconnect();
  }, []);

  const toggleTheme = () => setIsDark(prev => !prev);
  const toggleMobileMenu = () => setMobileMenuOpen(!mobileMenuOpen);
  const closeMobileMenu = () => setMobileMenuOpen(false);

  const handleLogout = async () => {
    await logout();
    navigate('/');
    closeMobileMenu();
  };

  const effectiveIsDark = navbarThemeOverride
    ? navbarThemeOverride === 'dark'
    : isDark;

  // Translucent background configurations to support clean overlay visibility blending
  const navBgColor = effectiveIsDark ? 'rgba(5, 12, 8, 0.45)' : 'rgba(255, 241, 242, 0.45)';
  const navTextColor = effectiveIsDark ? '#ffffff' : '#0f172a';
  const navSubTextColor = effectiveIsDark ? 'rgba(255, 255, 255, 0.7)' : '#475569';
  const logoBgColor = effectiveIsDark ? 'rgba(20, 30, 24, 0.4)' : 'rgba(255, 255, 255, 0.6)';
  const navBorderColor = effectiveIsDark ? 'rgba(210, 205, 208, 0.05)' : '#ffe4e6';
  const dynamicAccent = effectiveIsDark ? '#10b981' : '#db2777';

  const UserAvatar = () => (
    user?.avatar ? (
      <img
        src={user.avatar}
        alt={user.name}
        className="w-8 h-8 rounded-full object-cover border"
        style={{ borderColor: dynamicAccent }}
      />
    ) : (
      <div
        className="w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs border flex-shrink-0"
        style={{
          backgroundColor: dynamicAccent,
          borderColor: dynamicAccent,
          color: '#ffffff',
        }}
      >
        {user?.name?.charAt(0).toUpperCase()}
      </div>
    )
  );

  return (
    <>
      {/* The invisible <div> spacer that was right here pushing the page content down has been REMOVED. 
        This allows the underlying page elements to sit fully behind the floating navbar framework.
      */}

      {/* Floating Header Core Frame */}
      <motion.header
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className="fixed inset-x-0 top-0 z-50 w-full backdrop-blur-md transition-all duration-300"
        style={{
          backgroundColor: navBgColor,
          boxShadow: 'none',
          outline: '1px solid transparent',
          border: 'none'
        }}
      >
        <div className="mx-auto flex max-w-[100rem] items-center justify-between px-4 py-4 sm:px-8 lg:px-12">

          {/* Brand/Logo Section */}
          <Link
            to="/"
            onClick={closeMobileMenu}
            className="flex items-center gap-2 rounded-xl px-4 py-2 border transition-all duration-200 hover:opacity-90 shadow-sm backdrop-blur-sm"
            style={{
              borderColor: navBorderColor,
              backgroundColor: logoBgColor,
            }}
          >
            <span
              className="text-sm sm:text-base font-black tracking-widest uppercase block truncate transition-colors"
              style={{ color: navTextColor }}
            >
              CoderizzEngineers
            </span>
          </Link>

          {/* Navigation Links */}
          <nav className="hidden items-center gap-1 md:flex">
            {navItems.map(item => {
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.name}
                  to={item.path}
                  className="text-sm font-bold transition-all px-4 py-2 rounded-lg relative"
                  style={{
                    color: isActive ? dynamicAccent : navSubTextColor
                  }}
                  onMouseEnter={(e) => {
                    if (!isActive) e.target.style.color = navTextColor;
                  }}
                  onMouseLeave={(e) => {
                    if (!isActive) e.target.style.color = navSubTextColor;
                  }}
                >
                  {item.name}
                  {isActive && (
                    <motion.div
                      layoutId="activeNavIndicator"
                      className="absolute bottom-0 left-4 right-4 h-0.5 rounded-full"
                      style={{ backgroundColor: dynamicAccent }}
                    />
                  )}
                </Link>
              );
            })}

            {/* Admin only link — add AFTER the map */}
            {user?.role === 'admin' && (
              <Link
                to="/admin/create-contest"
                className="text-sm font-bold px-4 py-2 rounded-lg"
                style={{ color: dynamicAccent }}
              >
                + Create Contest
              </Link>
            )}
          </nav>

          {/* Action Blocks */}
          <div className="flex items-center gap-3 flex-shrink-0">

            {/* Theme Toggle Button */}
            <button
              type="button"
              onClick={toggleTheme}
              className="grid h-10 w-10 place-items-center rounded-xl border transition-all duration-200 shadow-sm hover:opacity-90 active:scale-95 backdrop-blur-sm"
              style={{
                borderColor: navBorderColor,
                backgroundColor: logoBgColor,
                color: dynamicAccent,
              }}
              aria-label="Toggle layout theme color system"
            >
              {effectiveIsDark ? <Sun size={16} className="fill-current" /> : <Moon size={16} className="fill-current" />}
            </button>

            {/* Auth Conditional Checks */}
            {user ? (
              <div className="flex items-center gap-3">
                <Link
                  to="/profile"
                  className="hidden sm:flex items-center gap-2 hover:opacity-80 transition"
                >
                  <UserAvatar />
                  <span className="text-sm font-bold transition-colors" style={{ color: navTextColor }}>
                    {user.name}
                  </span>
                </Link>

                <button
                  type="button"
                  onClick={handleLogout}
                  className="flex items-center gap-2 px-4 py-2.5 rounded-xl border font-semibold text-sm transition-all duration-200 shadow-sm hover:opacity-90 active:scale-95 backdrop-blur-sm"
                  style={{
                    borderColor: navBorderColor,
                    backgroundColor: logoBgColor,
                    color: navSubTextColor,
                  }}
                >
                  <LogOut size={14} style={{ color: dynamicAccent }} />
                  <span className="hidden sm:inline">Logout</span>
                </button>
              </div>
            ) : (
              <Link
                to="/auth"
                className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold text-white transition-all duration-200 hover:opacity-90 shadow-md active:scale-95"
                style={{ backgroundColor: dynamicAccent }}
              >
                Get Started <ArrowRight size={14} />
              </Link>
            )}

            {/* Mobile Nav Trigger */}
            <button
              type="button"
              onClick={toggleMobileMenu}
              className="grid h-10 w-10 place-items-center rounded-xl border md:hidden transition-all duration-200 shadow-sm active:scale-95 backdrop-blur-sm"
              style={{
                borderColor: navBorderColor,
                backgroundColor: logoBgColor,
                color: navTextColor,
              }}
              aria-label="Toggle responsive configuration menu drawer"
            >
              {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Drawer Overlay Layout */}
      <motion.nav
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: mobileMenuOpen ? 1 : 0, y: mobileMenuOpen ? 0 : -8 }}
        transition={{ duration: 0.2 }}
        className={`fixed inset-x-0 top-[73px] z-40 md:hidden overflow-hidden shadow-xl ${mobileMenuOpen ? 'pointer-events-auto' : 'pointer-events-none'
          }`}
        style={{
          backgroundColor: effectiveIsDark ? 'rgba(5, 12, 8, 0.95)' : 'rgba(255, 241, 242, 0.95)',
          borderBottom: `1px solid ${navBorderColor}`,
          backdropBlur: 'md'
        }}
      >
        <div className="flex flex-col gap-3 px-4 py-6 max-w-md mx-auto">
          {user && (
            <Link
              to="/profile"
              onClick={closeMobileMenu}
              className="flex items-center gap-3 px-4 py-3 rounded-xl border shadow-sm hover:opacity-80 transition"
              style={{ backgroundColor: logoBgColor, borderColor: navBorderColor }}
            >
              <UserAvatar />
              <div>
                <span className="text-sm font-bold block" style={{ color: navTextColor }}>
                  {user.name}
                </span>
                <span className="text-xs" style={{ color: navSubTextColor }}>
                  View Profile →
                </span>
              </div>
            </Link>
          )}

          {navItems.map(item => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.name}
                to={item.path}
                onClick={closeMobileMenu}
                className="text-sm font-bold transition px-4 py-3 rounded-xl border shadow-sm flex items-center justify-between"
                style={{
                  color: isActive ? dynamicAccent : navTextColor,
                  backgroundColor: logoBgColor,
                  borderColor: isActive ? dynamicAccent : navBorderColor,
                }}
              >
                <span>{item.name}</span>
                {isActive && <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: dynamicAccent }} />}
              </Link>
            );
          })}

          {/* Admin link — OUTSIDE the map, AFTER it */}
          {user?.role === 'admin' && (
            <Link
              to="/admin/create-contest"
              onClick={closeMobileMenu}
              className="text-sm font-bold transition px-4 py-3 rounded-xl border shadow-sm flex items-center justify-between"
              style={{
                color: dynamicAccent,
                backgroundColor: logoBgColor,
                borderColor: dynamicAccent,
              }}
            >
              <span>+ Create Contest</span>
            </Link>
          )}

          {user ? (
            <button
              onClick={handleLogout}
              className="text-sm font-bold transition px-4 py-3 rounded-xl border shadow-sm flex items-center gap-2 w-full text-left"
              style={{
                color: navSubTextColor,
                backgroundColor: logoBgColor,
                borderColor: navBorderColor,
              }}
            >
              <LogOut size={16} style={{ color: dynamicAccent }} />
              Logout from Platform
            </button>
          ) : (
            <Link
              to="/auth"
              onClick={closeMobileMenu}
              className="text-sm font-bold transition-all px-4 py-3.5 rounded-xl shadow-md text-white text-center flex items-center justify-center gap-2"
              style={{ backgroundColor: dynamicAccent }}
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
