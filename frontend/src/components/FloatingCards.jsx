import { motion } from 'framer-motion';
import { Code2, Terminal, Award, UserCheck } from 'lucide-react';
import frontpic from './images/frontpic.png';
const techBadges = [
  { name: 'Java', icon: Code2 },
  { name: 'SpringBoot', icon: Terminal },
  { name: 'React', icon: Award },
  { name: 'DSA', icon: Code2 },
  { name: 'SystemDesign', icon: Award },
];

function FloatingCards() {

  return (
    <div className="glass-card relative overflow-hidden rounded-[40px] border p-6"
      style={{
        borderColor: 'var(--border-color)',
        backgroundColor: 'var(--surface-color)',
      }}>
      <div className="absolute -left-16 top-10 h-44 w-44 rounded-full blur-3xl"
        style={{ backgroundColor: 'rgba(0, 255, 157, 0.08)' }} />
      <div className="absolute -right-20 bottom-0 h-64 w-64 rounded-full blur-3xl"
        style={{ backgroundColor: 'rgba(0, 255, 157, 0.05)' }} />
      <div className="absolute inset-x-0 top-0 h-1"
        style={{ background: 'linear-gradient(to right, transparent, var(--accent-color) 50%, transparent)' }} />

      <div className="flex items-center justify-between gap-4 pb-6">
        <div>
          {/* <p className="text-sm uppercase tracking-[0.24em]"
            style={{ color: 'var(--accent-color)' }}>Interview analytics</p>
          <h2 className="mt-3 text-2xl font-semibold"
            style={{ color: 'var(--text-main)' }}>Mock interview dashboard</h2>
        </div>
        <div className="rounded-2xl px-4 py-3 text-sm"
          style={{
            backgroundColor: 'var(--secondary-bg)',
            color: 'var(--text-main)',
          }}>Live */}
          </div>
      </div>

      <div className="glass-card grid gap-5 rounded-[32px] border p-6"
        style={{
          borderColor: 'var(--border-color)',
        }}>
        <div className="flex items-center justify-between gap-4">
          {/* <div>
            <p className="text-sm" style={{ color: 'var(--text-muted)' }}>Completion</p>
            <p className="mt-2 text-3xl font-semibold" style={{ color: 'var(--text-main)' }}>82%</p>
          </div> */}
          <img src={frontpic} alt="" />
          {/* <div className="h-16 w-16 rounded-3xl p-4"
            style={{
              backgroundColor: 'var(--secondary-bg)',
              color: 'var(--accent-color)',
            }}>
            <UserCheck size={24} />
          </div> */}
        </div>
        <div className="h-2 w-full overflow-hidden rounded-full"
          style={{ backgroundColor: 'var(--border-color)' }}>
          <div className="h-full w-[82%] rounded-full"
            style={{ background: 'linear-gradient(to right, var(--accent-color), var(--accent-color) 70%, var(--accent-color) 30%)' }} />
        </div>
      </div>

      <div className="glass-card mt-7 grid gap-4 rounded-[28px] border p-5"
        style={{
          borderColor: 'var(--border-color)',
        }}>
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-sm" style={{ color: 'var(--text-muted)' }}>CodeRizz</p>
            <p className="mt-2 text-lg font-semibold" style={{ color: 'var(--text-main)' }}>Learning is not about tutorials — it’s about thinking like an engineer.</p>
          </div>
          
        </div>
        <div className="grid grid-cols-5 gap-3">
          {techBadges.map((badge) => {
            const Icon = badge.icon;
            return (
              <motion.div
                key={badge.name}
                initial={{ y: -12, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.1 }}
                className="flex flex-col items-center justify-center gap-2 rounded-3xl px-3 py-4 text-center"
                style={{ backgroundColor: 'var(--secondary-bg)' }}
              >
                {/* <div className="flex h-12 w-12 items-center justify-center rounded-3xl"
                  style={{
                    backgroundColor: 'rgba(0, 255, 157, 0.1)',
                    color: 'var(--accent-color)',
                  }}>
                  <Icon size={18} />
                </div> */}
                <span className="text-xs" style={{ color: 'var(--text-muted)' }}>{badge.name}</span>
              </motion.div>
            );
          })}
        </div>
      </div>

      <div className="absolute -right-8 top-1/3 hidden h-28 w-28 rounded-full blur-3xl md:block"
        style={{ backgroundColor: 'rgba(0, 255, 157, 0.08)' }} />
      <div className="absolute left-4 top-32 rounded-full border p-3"
        style={{
          borderColor: 'var(--accent-color)',
          borderOpacity: 0.3,
        }}>
        <div className="flex h-14 w-14 items-center justify-center rounded-full"
          style={{
            backgroundColor: 'var(--secondary-bg)',
            color: 'var(--accent-color)',
          }}>
          <Code2 size={20} />
        </div>
      </div>

      <motion.div
        animate={{ rotate: [0, 3, -2, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -bottom-8 right-8 hidden h-20 w-20 rounded-full blur-2xl md:block"
        style={{ backgroundColor: 'rgba(0, 255, 157, 0.08)' }}
      />
    </div>
  );
}

export default FloatingCards;
