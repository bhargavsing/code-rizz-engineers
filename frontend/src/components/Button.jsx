import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

function Button({ variant = 'ghost', children, href, to, target, rel }) {
  const styles = {
    ghost: {
      background: 'var(--secondary-bg)',
      color: 'var(--text-main)',
      border: '1px solid var(--border-color)',
    },
    primary: {
      background: 'var(--accent-color)',
      color: 'var(--bg-color)',
      border: 'none',
    },
  };

  const Component = to ? motion(Link) : motion.a;
  const componentProps = to
    ? { to }
    : { href, target, rel };

  return (
    <Component
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.98 }}
      className="inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-semibold transition duration-300"
      style={styles[variant]}
      {...componentProps}
    >
      {children}
    </Component>
  );
}

export default Button;
