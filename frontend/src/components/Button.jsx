import { motion } from 'framer-motion';

function Button({ variant = 'ghost', children, href, target, rel }) {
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

  return (
    <motion.a
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.98 }}
      href={href}
      target={target}
      rel={rel}
      className="inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-semibold transition duration-300"
      style={styles[variant]}
    >
      {children}
    </motion.a>
  );
}

export default Button;
