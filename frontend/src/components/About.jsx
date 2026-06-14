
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
  const [isProjectsOpen, setIsProjectsOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    if (!isCommunityOpen && !isProjectsOpen) return undefined;

    const previousOverflow = document.body.style.overflow;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsCommunityOpen(false);
        setIsProjectsOpen(false);
      }
    };

    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isCommunityOpen, isProjectsOpen]);

  const projects = [
    {
      number: '01',
      name: 'LinkedIn Project',
      stack: 'Spring Boot',
      description: 'A professional networking platform with scalable backend architecture.',
      color: '#2563eb',
    },
    {
      number: '02',
      name: 'Lovable Clone',
      stack: 'Spring Boot',
      description: 'An AI-powered application builder recreated with production-ready APIs.',
      color: '#db2777',
    },
    {
      number: '03',
      name: 'ChatApp',
      stack: 'MERN',
      description: 'A responsive real-time messaging experience built with the MERN stack.',
      color: '#059669',
    },
    {
      number: '04',
      name: 'Social Media App',
      stack: 'MERN',
      description: 'A modern social platform for sharing, connecting, and engaging.',
      color: '#7c3aed',
    },
  ];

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

              <button
                type="button"
                onClick={() => setIsProjectsOpen(true)}
                className="px-8 py-4 rounded-2xl border backdrop-blur-xl transition-all duration-300 hover:scale-105"
                style={{
                  backgroundColor: 'var(--card-bg)',
                  borderColor: 'var(--border-color)',
                }}
              >
                View Projects
              </button>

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

      {isProjectsOpen && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-slate-950/60 p-4 backdrop-blur-md sm:p-6"
          onClick={() => setIsProjectsOpen(false)}
          role="presentation"
        >
          <div
            className="relative my-auto w-full max-w-4xl overflow-hidden rounded-[2rem] border border-slate-200 bg-[#fcfcfa] text-slate-950 shadow-[0_30px_100px_rgba(15,23,42,0.28)]"
            role="dialog"
            aria-modal="true"
            aria-labelledby="projects-title"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="border-b border-slate-200 px-6 py-7 sm:px-9 sm:py-9">
              <div className="flex items-start justify-between gap-5">
                <div>
                  <p className="mb-3 text-xs font-bold uppercase tracking-[0.24em] text-emerald-700">
                    Selected Work
                  </p>
                  <h2
                    id="projects-title"
                    className="text-3xl font-black tracking-[-0.04em] text-slate-950 sm:text-5xl"
                  >
                    Projects built with purpose.
                  </h2>
                  <p className="mt-4 max-w-2xl text-sm leading-6 text-slate-500 sm:text-base">
                    A selection of backend and full-stack products focused on useful
                    experiences and dependable engineering.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setIsProjectsOpen(false)}
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-500 shadow-sm transition hover:border-slate-300 hover:text-slate-950 hover:shadow-md"
                  aria-label="Close projects"
                >
                  <X size={19} />
                </button>
              </div>
            </div>

            <div className="p-3 sm:p-5">
              <div className="divide-y divide-slate-200">
                {projects.map((project) => (
                  <article
                    key={project.number}
                    className="group grid gap-4 rounded-2xl px-3 py-5 transition-colors duration-200 hover:bg-white sm:grid-cols-[64px_minmax(0,1fr)_auto] sm:items-center sm:px-5 sm:py-6"
                  >
                    <div>
                      <span
                        className="flex h-11 w-11 items-center justify-center rounded-xl text-sm font-black"
                        style={{
                          backgroundColor: `${project.color}12`,
                          color: project.color,
                        }}
                      >
                        {project.number}
                      </span>
                    </div>

                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-3">
                        <h3 className="text-lg font-bold tracking-tight text-slate-950 sm:text-xl">
                          {project.name}
                        </h3>
                        <span
                          className="rounded-full border px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider"
                          style={{
                            borderColor: `${project.color}30`,
                            backgroundColor: `${project.color}0d`,
                            color: project.color,
                          }}
                        >
                          {project.stack}
                        </span>
                      </div>
                      <p className="mt-2 text-sm leading-6 text-slate-500">
                        {project.description}
                      </p>
                    </div>

                    <span className="hidden h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-400 transition-all group-hover:border-slate-300 group-hover:text-slate-950 sm:flex">
                      <ArrowUpRight size={17} />
                    </span>
                  </article>
                ))}
              </div>

              <div className="mx-3 mb-3 mt-4 flex flex-col gap-2 rounded-2xl bg-slate-950 px-5 py-4 text-white sm:mx-5 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-sm font-medium text-slate-300">
                  Built with practical architecture and product thinking.
                </p>
                <span className="text-xs font-bold uppercase tracking-[0.16em] text-emerald-400">
                  4 Featured Projects
                </span>
              </div>
            </div>
          </div>
        </div>
      )}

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
