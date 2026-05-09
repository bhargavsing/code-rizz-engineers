import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, ShieldCheck, TrendingUp } from 'lucide-react';
import FloatingCards from './FloatingCards';
import Button from './Button';

const features = [
 'Master backend technologies like Spring Boot, Apache Kafka, Docker, Kubernetes, and Elasticsearch.',
'Build scalable microservices and enterprise-level applications with real-world architecture.',
'Learn API development, event-driven systems, containerization, and cloud-native deployment.',
'Hands-on tutorials covering Docker containers, Kubernetes orchestration, and Kafka messaging queues.'
];

function Hero() {
  return (
    <section className="relative flex flex-col gap-12 pt-28 pb-20 lg:flex-row lg:items-center lg:justify-between">
      <div className="relative z-10 max-w-2xl space-y-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="inline-flex items-center gap-3 rounded-full border px-4 py-2 text-sm shadow-[0_0_30px_rgba(0,255,157,0.2)]"
          style={{
            borderColor: 'var(--border-color)',
            backgroundColor: 'var(--secondary-bg)',
            color: 'var(--accent-color)',
          }}
        >
          <Sparkles size={18} />
          <span>300+ Learners</span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: -32 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, delay: 0.2 }}
          className="space-y-6"
        >
          <h1 className="text-5xl font-black leading-[0.95] tracking-[-0.04em] sm:text-6xl lg:text-7xl"
            style={{ color: 'var(--text-main)' }}>
            Code
            <br />
            Rizz
            <br />
            Engineers
          </h1>
          <p className="max-w-xl text-base sm:text-lg"
            style={{ color: 'var(--text-muted)' }}>
            Learn DSA, System Design, Core CS Subjects and Spring Boot with our expertly crafted sheets, detailed videos, and a vibrant community. Your journey to coding mastery starts here.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.35 }}
          className="flex flex-col gap-4 sm:flex-row"
        >
          <Button variant="ghost" href="https://www.youtube.com/@CodeRizz" target="_blank" rel="noopener noreferrer">
            Start Learning for Free
          </Button>
          <Button variant="primary" href="#explore">
            Explore Plus
          </Button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.45 }}
          className="glass-card grid gap-4 rounded-3xl border p-6"
          style={{
            borderColor: 'var(--border-color)',
          }}
        >
          {features.map((feature) => (
            <div key={feature} className="flex items-start gap-4">
              <div className="mt-1 rounded-2xl p-3"
                style={{
                  backgroundColor: 'var(--secondary-bg)',
                  color: 'var(--accent-color)',
                }}>
                <ShieldCheck size={18} />
              </div>
              <p className="text-sm" style={{ color: 'var(--text-muted)' }}>{feature}</p>
            </div>
          ))}
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 32 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.3 }}
        className="relative mx-auto w-full max-w-2xl lg:mx-0 lg:max-w-xl"
      >
        <FloatingCards />
      </motion.div>
    </section>
  );
}

export default Hero;
