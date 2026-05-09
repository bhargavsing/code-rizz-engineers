import { motion } from 'framer-motion';

function LoadingScreen() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#020206] text-white">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
        className="relative flex h-40 w-40 items-center justify-center rounded-full bg-white/5 shadow-[0_0_80px_rgba(255,122,0,0.24)]"
      >
        <div className="absolute inset-0 rounded-full border border-orangebrand/20" />
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1.6, repeat: Infinity, ease: 'linear' }}
          className="h-12 w-12 rounded-full border-t-4 border-orangebrand"
        />
        <span className="absolute bottom-6 text-xs uppercase tracking-[0.35em] text-slate-400">CoderizzEngineers</span>
      </motion.div>
    </div>
  );
}

export default LoadingScreen;
