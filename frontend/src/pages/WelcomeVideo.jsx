import { motion } from 'framer-motion';

function WelcomeVideo() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-blue-50 to-white px-6 py-32 sm:px-8 lg:px-12 text-blue-900">
      <div className="absolute inset-0 bg-gradient-to-br from-blue-100/20 to-transparent" />
      <div className="relative mx-auto max-w-4xl space-y-10 text-center">
        <motion.div initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
          <h1 className="text-5xl font-black tracking-[-0.04em] text-blue-900 sm:text-6xl">
            Welcome to CodeRizz Engineers
          </h1>
          <p className="mt-5 max-w-2xl mx-auto text-base text-blue-700 sm:text-lg">
            Your welcome video will be displayed here once uploaded. This is a placeholder page.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="aspect-video rounded-[32px] border border-blue-200 bg-blue-50 shadow-lg flex items-center justify-center"
        >
          <div className="text-center">
            <div className="text-6xl mb-4">🎥</div>
            <p className="text-blue-600 font-semibold">Welcome Video Coming Soon</p>
            <p className="text-blue-500 text-sm mt-2">Upload your video here</p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

export default WelcomeVideo;