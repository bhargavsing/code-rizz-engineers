import { useState } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

function Auth() {
  const [isLogin, setIsLogin] = useState(true);
  const [loading, setLoading] = useState(false);
  const { login, register, error } = useAuth();
  const navigate = useNavigate();
  const backendURL = import.meta.env.VITE_API_URL
    || (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1'
      ? 'http://localhost:5000'
      : 'https://coderizzengineers12.onrender.com');

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    passwordConfirm: '',
  });
  const handleGoogleLogin = () => {
    const clientURL = encodeURIComponent(window.location.origin);
    window.location.assign(`${backendURL}/auth/google?client_url=${clientURL}`);
  };

  const handleGithubLogin = () => {
    const clientURL = encodeURIComponent(window.location.origin);
    window.location.assign(`${backendURL}/auth/github?client_url=${clientURL}`);
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      let result;
      if (isLogin) {
        result = await login(formData.email, formData.password);
      } else {
        result = await register(
          formData.name,
          formData.email,
          formData.password,
          formData.passwordConfirm
        );
      }

      if (result.success) {
        navigate('/');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="relative min-h-screen flex items-center justify-center px-4 py-32"
      style={{
        backgroundColor: 'var(--bg-color)',
        color: 'var(--text-main)',
      }}
    >
      <div className="absolute inset-0" style={{
        background: 'radial-gradient(circle at top left, rgba(0, 163, 108, 0.08), transparent 40%)',
      }} />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative w-full max-w-md"
      >
        <div
          className="rounded-[32px] border p-8"
          style={{
            borderColor: 'var(--border-color)',
            backgroundColor: 'var(--surface-color)',
          }}
        >
          <h1 className="text-3xl font-bold mb-2">
            {isLogin ? 'Welcome Back' : 'Create Account'}
          </h1>
          <p
            className="text-sm mb-6"
            style={{ color: 'var(--text-muted)' }}
          >
            {isLogin
              ? 'Sign in to your account to continue'
              : 'Join us to get started with CodeRizz'}
          </p>

          {error && (
            <div
              className="mb-4 p-3 rounded-lg text-sm"
              style={{
                backgroundColor: 'rgba(239, 68, 68, 0.1)',
                color: '#ef4444',
                borderColor: '#ef4444',
                border: '1px solid',
              }}
            >
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {!isLogin && (
              <div>
                <label className="block text-sm font-medium mb-2">Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required={!isLogin}
                  className="w-full px-4 py-2 rounded-lg border transition focus:outline-none focus:ring-2"
                  style={{
                    backgroundColor: 'var(--secondary-bg)',
                    borderColor: 'var(--border-color)',
                    color: 'var(--text-main)',
                  }}
                  placeholder="John Doe"
                />
              </div>
            )}

            <div>
              <label className="block text-sm font-medium mb-2">Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 rounded-lg border transition focus:outline-none focus:ring-2"
                style={{
                  backgroundColor: 'var(--secondary-bg)',
                  borderColor: 'var(--border-color)',
                  color: 'var(--text-main)',
                }}
                placeholder="your@email.com"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Password</label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 rounded-lg border transition focus:outline-none focus:ring-2"
                style={{
                  backgroundColor: 'var(--secondary-bg)',
                  borderColor: 'var(--border-color)',
                  color: 'var(--text-main)',
                }}
                placeholder="••••••••"
              />
            </div>

            {!isLogin && (
              <div>
                <label className="block text-sm font-medium mb-2">
                  Confirm Password
                </label>
                <input
                  type="password"
                  name="passwordConfirm"
                  value={formData.passwordConfirm}
                  onChange={handleChange}
                  required={!isLogin}
                  className="w-full px-4 py-2 rounded-lg border transition focus:outline-none focus:ring-2"
                  style={{
                    backgroundColor: 'var(--secondary-bg)',
                    borderColor: 'var(--border-color)',
                    color: 'var(--text-main)',
                  }}
                  placeholder="••••••••"
                />
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-lg font-semibold transition disabled:opacity-50"
              style={{
                backgroundColor: 'var(--accent-color)',
                color: 'white',
              }}
            >
              {loading ? 'Loading...' : isLogin ? 'Sign In' : 'Create Account'}
            </button>

          </form>

          {/* OAuth Buttons */}
          <div className="mt-4 space-y-3">
            <div className="flex items-center gap-3">
              <hr style={{ borderColor: 'var(--border-color)' }} className="flex-1" />
              <span style={{ color: 'var(--text-muted)' }} className="text-sm">or continue with</span>
              <hr style={{ borderColor: 'var(--border-color)' }} className="flex-1" />
            </div>

            <button
              type="button"
              onClick={handleGoogleLogin}
              className="w-full py-3 rounded-lg font-semibold border transition hover:opacity-80"
              style={{
                borderColor: 'var(--border-color)',
                backgroundColor: 'var(--secondary-bg)',
                color: 'var(--text-main)',
              }}
            >
              Continue with Google
            </button>

            <button
              type="button"
              onClick={handleGithubLogin}
              className="w-full py-3 rounded-lg font-semibold border transition hover:opacity-80"
              style={{
                borderColor: 'var(--border-color)',
                backgroundColor: 'var(--secondary-bg)',
                color: 'var(--text-main)',
              }}
            >
              Continue with GitHub
            </button>
          </div>

          <div className="mt-6 text-center">
            <p style={{ color: 'var(--text-muted)' }}>
              {isLogin ? "Don't have an account? " : 'Already have an account? '}
              <button
                onClick={() => {
                  setIsLogin(!isLogin);
                  setFormData({ name: '', email: '', password: '', passwordConfirm: '' });
                }}
                style={{ color: 'var(--accent-color)' }}
                className="font-semibold hover:underline"
              >
                {isLogin ? 'Sign Up' : 'Sign In'}
              </button>
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export default Auth;
