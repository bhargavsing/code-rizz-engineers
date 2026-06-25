
import { useEffect, useState } from 'react';
import { ArrowUpRight, MessageCircle, Send, UsersRound, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

function YouTubeIcon({ size = 21 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M21.58 7.19a2.83 2.83 0 0 0-1.99-2C17.84 4.72 12 4.72 12 4.72s-5.84 0-7.59.47a2.83 2.83 0 0 0-1.99 2A29.55 29.55 0 0 0 1.95 12c0 1.61.16 3.22.47 4.81a2.83 2.83 0 0 0 1.99 2c1.75.47 7.59.47 7.59.47s5.84 0 7.59-.47a2.83 2.83 0 0 0 1.99-2c.31-1.59.47-3.2.47-4.81 0-1.61-.16-3.22-.47-4.81Z"
        fill="currentColor"
      />
      <path d="m9.95 15.1 5.35-3.1-5.35-3.1v6.2Z" fill="var(--accent-color)" />
    </svg>
  );
}

export default function About() {
  const [isCommunityOpen, setIsCommunityOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    if (!isCommunityOpen) return undefined;

    const previousOverflow = document.body.style.overflow;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsCommunityOpen(false);
      }
    };

    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isCommunityOpen]);

  const communityLinks = [
    {
      name: 'Telegram',
      handle: 't.me/Code_Riz',
      href: 'https://t.me/Code_Riz',
      icon: Send,
      description: 'Join discussions, updates, and learning sessions.',
      action: 'Join channel',
      color: '#229ED9',
    },
    {
      name: 'LinkedIn',
      handle: 'linkedin.com/in/bhargav-singh-danu-549866222',
      href: 'https://www.linkedin.com/in/bhargav-singh-danu-549866222',
      iconText: 'in',
      description: 'Connect professionally and follow engineering updates.',
      action: 'Connect',
      color: '#0A66C2',
    },
    {
      name: 'X',
      handle: 'x.com/BhargavSin97873',
      href: 'https://x.com/BhargavSin97873',
      icon: X,
      description: 'Follow quick thoughts, progress, and tech conversations.',
      action: 'Follow',
      color: '#111827',
    },
    {
      name: 'WhatsApp',
      handle: 'whatsapp.com/channel/0029Vb7dwux5EjxzXYsrSY2s',
      href: 'https://whatsapp.com/channel/0029Vb7dwux5EjxzXYsrSY2s',
      icon: MessageCircle,
      description: 'Receive community announcements directly on WhatsApp.',
      action: 'Join channel',
      color: '#16a34a',
    },
    {
      name: 'YouTube',
      handle: 'https://youtube.com/@coderizz?si=z6z0jbwQ3zeB6RGu',
      href: 'https://youtube.com/@coderizz?si=z6z0jbwQ3zeB6RGu',
      icon: YouTubeIcon,
      description: 'Watch free coding lessons, tutorials, and project builds.',
      action: 'Watch videos',
      color: '#dc2626',
    },
  ];

  const stats = [
    {
      number: '5+',
      label: 'Offer Letters received',
    },
    {
      number: '12+',
      label: 'Projects Built',
    },

    {
      number: '18/7',
      label: 'Community Support',
    },
  ];

  const skills = [
    'Spring Boot',
    'React',
    'Next.js',
    'Tailwind CSS',
    'Node.js',
    'MongoDB',
    'GSAP',
    'Framer Motion',
    'System Design',
    'Java',
    'AI Workflows',
    'DSA',
    'Backend APIs',
  ];

  return (
    <>
      {/* HERO SECTION */}
      <section className="relative py-40 px-6 overflow-hidden">

        {/* Glow Effects */}
        <div
          className="absolute top-0 left-0 w-[400px] h-[400px] rounded-full blur-3xl opacity-30 pointer-events-none"
          style={{
            background: 'var(--glow-color)',
          }}
        />

        <div
          className="absolute bottom-0 right-0 w-[400px] h-[400px] rounded-full blur-3xl opacity-30 pointer-events-none"
          style={{
            background: 'var(--glow-color)',
          }}
        />

        <div className="relative z-10 max-w-7xl mx-auto grid lg:grid-cols-2 gap-32 items-center">

          {/* LEFT */}
          <div>

            <p
              className="uppercase tracking-[0.4em] text-xs font-bold mb-6"
              style={{
                color: 'var(--accent-color)',
              }}
            >
              About CoderizzEngineers
            </p>

            <h1 className="text-5xl md:text-5xl font-black leading-[1.1] ">
              Bhargav Singh Danu
              <span
                className="block"
                style={{
                  background: 'var(--accent-gradient)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}
              >
                Future Developers
              </span>
            </h1>

            <p
              className="text-lg leading-relaxed max-w-2xl mb-8"
              style={{
                color: 'var(--text-secondary)',
              }}
            >
               The founder of CoderizzEngineers— building a
              learning ecosystem where developers master frontend, backend,
              AI tools, and real-world engineering through practical projects.
            </p>

            <p
              className="text-lg leading-relaxed max-w-2xl mb-12"
              style={{
                color: 'var(--text-secondary)',
              }}
            >
              The mission is simple — help developers escape tutorial dependency
              and build production-level applications with confidence.
            </p>

            {/* Buttons */}
            <div className="flex flex-wrap gap-5 mb-16">

              <button
                type="button"
                onClick={() => navigate('/courses')}
                className="px-8 py-4 rounded-2xl font-bold transition-all duration-300 hover:scale-105 shadow-2xl"
                style={{
                  background: 'var(--accent-gradient)',
                  color: '#fff',
                }}
              >
                Explore Courses
              </button>

              <a
                href="https://razorpay.me/@coderizzengineers"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center rounded-2xl border px-5 py-3 text-sm font-bold transition-all duration-300 hover:scale-105"
                style={{
                  backgroundColor: 'var(--card-bg)',
                  borderColor: 'var(--border-color)',
                  color: 'var(--text-secondary)',
                }}
              >
                Want to contribute to us?
              </a>

            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-5">

              {stats.map((item, index) => (
                <div
                  key={index}
                  className="rounded-[2rem] p-6 border shadow-2xl backdrop-blur-xl transition-all duration-300 hover:-translate-y-2"
                  style={{
                    backgroundColor: 'var(--card-bg)',
                    borderColor: 'var(--border-color)',
                  }}
                >
                  <h2
                    className="text-3xl font-black mb-2"
                    style={{
                      color: 'var(--accent-color)',
                    }}
                  >
                    {item.number}
                  </h2>

                  <p className="text-sm font-semibold">
                    {item.label}
                  </p>
                </div>
              ))}

            </div>
          </div>

          {/* RIGHT IMAGE */}
          <div className="flex justify-center lg:justify-end">

            <div className="relative">

              {/* Glow */}
              <div
                className="absolute inset-0 rounded-full blur-3xl scale-110 opacity-40"
                style={{
                  background: 'var(--accent-gradient)',
                }}
              />

              {/* IMAGE */}
              <div className="relative w-[180px] h-[180px] md:w-[260px] md:h-[260px] mr-32 rounded-full overflow-hidden shadow-[0_0_80px_rgba(0,0,0,0.3)]">

                <img
                  src="abc.png"
                  alt="Bhargav Singh"
                  className="w-full h-full object-cover hover:scale-110 transition-all duration-700"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />

              </div>

              Floating Badge
              <div
                className="absolute -left-10 top-4 px-5 py-3 rounded-2xl border shadow-2xl backdrop-blur-xl"
                style={{
                  backgroundColor: 'var(--card-bg)',
                  borderColor: 'var(--border-color)',
                }}
              >
                <p className="text-sm font-semibold">
                  Frontend Developer
                </p>
              </div>

              {/* Floating Badge */}
              <div
                className="absolute -right-10 bottom-4 px-5 py-3 rounded-2xl border shadow-2xl backdrop-blur-xl"
                style={{
                  backgroundColor: 'var(--card-bg)',
                  borderColor: 'var(--border-color)',
                }}
              >
                <p className="text-sm font-semibold">
                  AI + Backend Enthusiast
                </p>
              </div>

            </div>
          </div>

        </div>
      </section>

      {/* SKILLS */}
      <section className="py-40 px-6">

        <div className="max-w-7xl mx-auto">

          <div className="text-center mb-20">

            <p
              className="uppercase tracking-[0.3em] text-xs font-bold mb-5"
              style={{
                color: 'var(--accent-color)',
              }}
            >
              Technologies
            </p>

            <h2 className="text-4xl md:text-6xl font-black mb-8">
              Skills & Expertise
            </h2>

            <p
              className="max-w-3xl mx-auto text-lg leading-relaxed"
              style={{
                color: 'var(--text-secondary)',
              }}
            >
              Modern technologies used for building scalable applications,
              stunning interfaces, and production-ready systems.
            </p>

          </div>

          {/* Skills */}
          <div className="flex flex-wrap justify-center gap-5">

            {skills.map((skill, index) => (
              <div
                key={index}
                className="px-7 py-4 rounded-2xl border shadow-xl transition-all duration-300 hover:scale-105"
                style={{
                  backgroundColor: 'var(--card-bg)',
                  borderColor: 'var(--border-color)',
                }}
              >
                <p className="font-semibold">
                  {skill}
                </p>
              </div>
            ))}

          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="pb-40 px-6">

        <div
          className="max-w-6xl mx-auto rounded-[3rem] border overflow-hidden relative shadow-2xl"
          style={{
            backgroundColor: 'var(--card-bg)',
            borderColor: 'var(--border-color)',
          }}
        >

          {/* Glow */}
          <div
            className="absolute top-0 right-0 w-[300px] h-[300px] rounded-full blur-3xl opacity-30"
            style={{
              background: 'var(--glow-color)',
            }}
          />

          <div className="relative z-10 px-8 md:px-20 py-24 text-center">

            <p
              className="uppercase tracking-[0.3em] text-xs font-bold mb-6"
              style={{
                color: 'var(--accent-color)',
              }}
            >
              Join The Community
            </p>

            <h2 className="text-4xl md:text-6xl font-black mb-8 leading-tight">
              Build Real Projects.
              <span className="block">
                Become A Better Engineer.
              </span>
            </h2>

            <p
              className="max-w-3xl mx-auto text-lg leading-relaxed mb-10"
              style={{
                color: 'var(--text-secondary)',
              }}
            >
              Learn frontend, backend, AI tools, and engineering workflows
              through practical execution and industry-level guidance.
            </p>

            <div className="flex flex-wrap justify-center gap-5">

              <button
                type="button"
                onClick={() => navigate('/courses')}
                className="px-10 py-5 rounded-2xl font-bold transition-all duration-300 hover:scale-105 shadow-2xl"
                style={{
                  background: 'var(--accent-gradient)',
                  color: '#fff',
                }}
              >
                Start Learning
              </button>

              <button
                type="button"
                onClick={() => setIsCommunityOpen(true)}
                className="px-10 py-5 rounded-2xl border transition-all duration-300 hover:scale-105 backdrop-blur-xl"
                style={{
                  backgroundColor: 'var(--card-bg)',
                  borderColor: 'var(--border-color)',
                }}
              >
                Explore Community
              </button>

            </div>

          </div>
        </div>
      </section>

      {isCommunityOpen && (
        <div
          className="fixed inset-0 z-[200] flex items-center justify-center bg-slate-950/95 p-4"
          onClick={() => setIsCommunityOpen(false)}
          role="presentation"
        >
          <div
            className="relative w-full max-w-lg overflow-hidden rounded-3xl border border-slate-200 bg-[#fcfcfa] text-slate-950 shadow-2xl"
            role="dialog"
            aria-modal="true"
            aria-labelledby="community-title"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="relative overflow-hidden bg-slate-950 px-5 py-5 text-white sm:px-6">
              <div className="relative flex items-start justify-between gap-5">
                <div>
                  <div className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-emerald-400">
                    <UsersRound size={14} />
                    CodeRizz Community
                  </div>
                  <h2
                    id="community-title"
                    className="text-2xl font-black tracking-tight sm:text-3xl"
                  >
                    Join the community
                  </h2>
                  <p className="mt-2 text-sm text-slate-400">
                    Choose a platform to connect and learn.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setIsCommunityOpen(false)}
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/10 text-slate-300 transition hover:bg-white/15 hover:text-white"
                  aria-label="Close community links"
                >
                  <X size={19} />
                </button>
              </div>
            </div>

            <div className="p-3">
              <div className="grid gap-1">
                {communityLinks.map(({ name, href, icon: Icon, iconText, description, action, color }) => (
                <a
                  key={name}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center gap-3 rounded-xl p-3 transition-colors hover:bg-slate-100"
                >
                  <span
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
                    style={{ backgroundColor: `${color}12`, color }}
                  >
                    {Icon ? <Icon size={19} /> : <span className="font-black">{iconText}</span>}
                  </span>

                  <span className="min-w-0 flex-1">
                    <span className="block font-bold text-slate-950">{name}</span>
                    <span className="block truncate text-xs text-slate-500">
                      {description}
                    </span>
                  </span>

                  <span className="hidden text-[10px] font-bold uppercase tracking-wider sm:block" style={{ color }}>
                    {action}
                  </span>
                  <ArrowUpRight size={16} className="shrink-0 text-slate-300 group-hover:text-slate-700" />
                </a>
              ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
