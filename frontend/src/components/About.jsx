
export default function About() {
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
                className="px-8 py-4 rounded-2xl font-bold transition-all duration-300 hover:scale-105 shadow-2xl"
                style={{
                  background: 'var(--accent-gradient)',
                  color: '#fff',
                }}
              >
                Explore Courses
              </button>

              <button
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

              {/* Floating Badge */}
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
                className="px-10 py-5 rounded-2xl font-bold transition-all duration-300 hover:scale-105 shadow-2xl"
                style={{
                  background: 'var(--accent-gradient)',
                  color: '#fff',
                }}
              >
                Start Learning
              </button>

              <button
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
    </>
  );
}
