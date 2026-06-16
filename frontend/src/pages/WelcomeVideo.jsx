import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  Award,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  Clock3,
  GraduationCap,
  ListVideo,
  Play,
  ShieldCheck,
  Sparkles,
  Star,
  Users,
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const lessons = [
  {
    id: 'spring-boot-basic-to-pro',
    number: '01',
    title: 'Spring Boot Basic to Pro Course',
    course: 'Spring Boot Basic to Pro',
    description:
      'Go lecture by lecture through Spring Boot fundamentals, data access, validation, production features, security, and JWT authentication.',
    duration: '17 lectures',
    lectures: [
      { number: '01', title: 'What are beans and how to use them', videoId: '1Len_pINxso' },
      { number: '02', title: 'Dependency injection', videoId: 'SFlQhDUDo0M' },
      { number: '03', title: 'Spring framework vs Spring Boot', videoId: '3qNAn74PlqA' },
      { number: '04', title: 'Spring Boot MVC architecture', videoId: '06FR2Xlcbaw' },
      { number: '05', title: 'Spring Data JPA with MySQL and DBeaver', videoId: '9hmeCEpVsA4' },
      { number: '06', title: 'Dynamic queries', videoId: 'ruF9fzePrsw' },
      { number: '07', title: 'Pagination', videoId: '' },
      { number: '08', title: 'Input validation', videoId: 'LAgaenMS-pI' },
      { number: '09', title: 'Custom validations and annotation', videoId: 'gw1syoSNbfU' },
      { number: '10', title: 'Production ready features', videoId: 'AW2ZBZiW7pc' },
      { number: '11', title: 'Dev tools', videoId: 'LWrFzOK8Q_g' },
      { number: '12', title: 'Auditing', videoId: 'jb-j26qyuXM' },
      { number: '13', title: 'Rest Client', videoId: 'FegNG9aIB9I' },
      { number: '14', title: 'Logging', videoId: 'JA6RMCzHX0E' },
      { number: '15', title: 'Spring security', videoId: 'AOAY9jUecFU' },
      { number: '16', title: 'Spring security part 2', videoId: 'vDjpa9mPEZE' },
      { number: '17', title: 'JWT Authentication', videoId: 'CfVhNzCSryc' },
    ],
  },
];

const getCourseModules = (lesson) => {
  if (lesson.id !== 'spring-boot-basic-to-pro') {
    return [
      {
        title: lesson.title,
        subtitle: lesson.duration,
        lectures: lesson.lectures,
      },
    ];
  }

  return [
    {
      title: 'Module 1: Spring Core Foundations',
      subtitle: 'Beans, DI, framework basics, and MVC structure',
      lectures: lesson.lectures.slice(0, 4),
    },
    {
      title: 'Module 2: Persistence and Querying',
      subtitle: 'JPA, MySQL, dynamic queries, and pagination',
      lectures: lesson.lectures.slice(4, 7),
    },
    {
      title: 'Module 3: Validation Layer',
      subtitle: 'Input validation, custom annotations, and API contracts',
      lectures: lesson.lectures.slice(7, 9),
    },
    {
      title: 'Module 4: Production Readiness',
      subtitle: 'Production features, dev tools, auditing, clients, and logs',
      lectures: lesson.lectures.slice(9, 14),
    },
    {
      title: 'Module 5: Security and JWT',
      subtitle: 'Spring Security flow and token authentication',
      lectures: lesson.lectures.slice(14),
    },
  ];
};

const courseHighlights = [
  { label: '17 focused lessons', detail: 'Lecture-wise Spring Boot roadmap', icon: ListVideo },
  { label: 'Beginner to backend', detail: 'Beans, JPA, validation, security, JWT', icon: GraduationCap },
  { label: 'Certificate ready path', detail: 'Structured like a premium program', icon: Award },
  { label: 'Project-grade skills', detail: 'Production features and clean APIs', icon: ShieldCheck },
];

const testimonials = [
  {
    name: 'Ananya Sharma',
    role: 'Backend learner',
    quote: 'The module flow makes Spring Boot feel organized instead of overwhelming.',
  },
  {
    name: 'Rohit Verma',
    role: 'Final year student',
    quote: 'I could jump from JPA to security without losing track of the full roadmap.',
  },
  {
    name: 'Meera Iyer',
    role: 'Java developer',
    quote: 'Clean explanations, focused lessons, and a workspace that feels premium.',
  },
];

function WelcomeVideo() {
  const navigate = useNavigate();
  const [selectedLesson] = useState(lessons[0]);
  const [selectedLecture, setSelectedLecture] = useState(lessons[0].lectures[0]);
  const [openModule, setOpenModule] = useState(0);
  const [isDark, setIsDark] = useState(() => {
    if (typeof window !== 'undefined') {
      return (document.documentElement.getAttribute('data-theme') || 'dark') === 'dark';
    }
    return true;
  });

  useEffect(() => {
    const observer = new MutationObserver(() => {
      setIsDark(document.documentElement.getAttribute('data-theme') === 'dark');
    });

    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme'],
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.documentElement.classList.add('welcome-video-active');
    return () => document.documentElement.classList.remove('welcome-video-active');
  }, []);

  const selectedModules = getCourseModules(selectedLesson);
  const allLectures = selectedModules.flatMap((module) => module.lectures);
  const selectedLectureIndex = allLectures.indexOf(selectedLecture);
  const activeModuleIndex = selectedModules.findIndex((module) =>
    module.lectures.includes(selectedLecture)
  );
  const iframeSrc = selectedLecture.videoId
    ? `https://www.youtube.com/embed/${selectedLecture.videoId}?rel=0`
    : selectedLecture.playlistId
      ? `https://www.youtube.com/embed/videoseries?list=${selectedLecture.playlistId}&rel=0`
      : '';
  const theme = isDark
    ? {
        page: '#040806',
        panel: 'rgba(9, 17, 13, 0.9)',
        soft: 'rgba(255, 255, 255, 0.045)',
        softStrong: 'rgba(255, 255, 255, 0.07)',
        border: 'rgba(255, 255, 255, 0.1)',
        text: '#ffffff',
        muted: '#94a3b8',
        subtle: '#64748b',
        accent: '#34d399',
        accentText: '#022c22',
      }
    : {
        page: '#fff1f2',
        panel: 'rgba(255, 255, 255, 0.92)',
        soft: '#fff7f8',
        softStrong: '#ffe4e6',
        border: '#ffe4e6',
        text: '#0f172a',
        muted: '#475569',
        subtle: '#64748b',
        accent: '#db2777',
        accentText: '#ffffff',
      };

  return (
    <div
      className="welcome-page relative min-h-screen overflow-hidden px-4 pb-20 pt-28 transition-colors duration-300 sm:px-6 lg:px-10"
      style={{
        '--welcome-page': theme.page,
        '--welcome-panel': theme.panel,
        '--welcome-soft': theme.soft,
        '--welcome-soft-strong': theme.softStrong,
        '--welcome-border': theme.border,
        '--welcome-text': theme.text,
        '--welcome-muted': theme.muted,
        '--welcome-subtle': theme.subtle,
        '--welcome-accent': theme.accent,
        '--welcome-accent-text': theme.accentText,
        backgroundColor: theme.page,
        color: theme.text,
      }}
    >
      <style>{`
        html.welcome-video-active[data-theme='dark']::before { display: none; }
        .welcome-page .welcome-panel { background: var(--welcome-panel) !important; border-color: var(--welcome-border) !important; color: var(--welcome-text); }
        .welcome-page .welcome-soft { background: var(--welcome-soft) !important; border-color: var(--welcome-border) !important; }
        .welcome-page .welcome-soft-strong { background: var(--welcome-soft-strong) !important; }
        .welcome-page .text-white { color: var(--welcome-text) !important; }
        .welcome-page .text-slate-200,
        .welcome-page .text-slate-400 { color: var(--welcome-muted) !important; }
        .welcome-page .text-slate-500 { color: var(--welcome-subtle) !important; }
        .welcome-page .text-emerald-400,
        .welcome-page .text-emerald-300 { color: var(--welcome-accent) !important; }
        .welcome-page .bg-emerald-400 { background: var(--welcome-accent) !important; }
        .welcome-page .text-emerald-950 { color: var(--welcome-accent-text) !important; }
        .welcome-page .border-white\\/10,
        .welcome-page .border-white\\/5 { border-color: var(--welcome-border) !important; }
        .welcome-page .bg-white\\/5,
        .welcome-page .bg-white\\/\\[0\\.025\\],
        .welcome-page .bg-white\\/\\[0\\.035\\],
        .welcome-page .bg-white\\/\\[0\\.045\\],
        .welcome-page .bg-white\\/10 { background: var(--welcome-soft) !important; }
        .welcome-page .hover\\:bg-white\\/\\[0\\.055\\]:hover,
        .welcome-page .hover\\:bg-emerald-400\\/10:hover { background: var(--welcome-soft-strong) !important; }
      `}</style>

      <main className="relative mx-auto max-w-[100rem]">
        <motion.header
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="welcome-panel mb-8 grid gap-8 rounded-[2rem] border p-6 shadow-[0_24px_90px_rgba(0,0,0,0.10)] lg:grid-cols-[1fr_360px] lg:items-center lg:p-8"
        >
          <div>
            <button
              type="button"
              onClick={() => navigate('/')}
              className="welcome-soft mb-7 inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold text-slate-200 backdrop-blur-xl transition hover:border-emerald-400/40 hover:bg-emerald-400/10 hover:text-white"
            >
              <ArrowLeft size={16} />
              Back to Home
            </button>

            <div className="mb-4 flex items-center gap-2 text-xs font-black uppercase tracking-[0.28em] text-emerald-400">
              <Sparkles size={15} />
              Premium free learning path
            </div>
            <h1 className="max-w-4xl text-4xl font-black leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              Master Spring Boot through a structured course workspace.
            </h1>
            <p className="mt-5 max-w-3xl text-base leading-7 text-slate-400 sm:text-lg">
              Learn backend engineering with module-wise videos, a focused curriculum,
              production-ready topics, and a clean player built for serious practice.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <button
                type="button"
                onClick={() => document.getElementById('course-player')?.scrollIntoView({ behavior: 'smooth' })}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-400 px-6 py-3 text-sm font-black text-emerald-950 transition hover:opacity-90"
              >
                <Play size={16} fill="currentColor" />
                Enroll Now
              </button>
              <button
                type="button"
                onClick={() => setOpenModule(activeModuleIndex >= 0 ? activeModuleIndex : 0)}
                className="welcome-soft inline-flex items-center justify-center gap-2 rounded-xl border px-6 py-3 text-sm font-black transition hover:opacity-80"
              >
                <ListVideo size={16} />
                View Curriculum
              </button>
            </div>
          </div>

          <div className="welcome-soft rounded-2xl border p-4">
            <div className="grid grid-cols-3 gap-2 sm:gap-3">
            {[
              ['1', 'Course'],
              ['100%', 'Free'],
              ['Self', 'Paced'],
            ].map(([value, label]) => (
              <div key={label} className="welcome-soft min-w-20 rounded-2xl px-4 py-3 text-center">
                <p className="text-lg font-black text-emerald-400">{value}</p>
                <p className="mt-0.5 text-[10px] font-bold uppercase tracking-wider text-slate-500">
                  {label}
                </p>
              </div>
            ))}
            </div>
          </div>
        </motion.header>

        <section className="mb-8 grid gap-4 md:grid-cols-2 xl:grid-cols-4" aria-label="Course highlights">
          {courseHighlights.map(({ label, detail, icon: Icon }) => (
            <div
              key={label}
              className="welcome-panel rounded-2xl border p-5 shadow-[0_16px_50px_rgba(0,0,0,0.07)]"
            >
              <span className="welcome-soft mb-5 grid h-11 w-11 place-items-center rounded-xl border text-emerald-400">
                <Icon size={20} />
              </span>
              <h2 className="text-base font-black">{label}</h2>
              <p className="mt-2 text-sm leading-6 text-slate-500">{detail}</p>
            </div>
          ))}
        </section>

        <div id="course-player" className="grid scroll-mt-28 gap-6 xl:grid-cols-[minmax(0,1fr)_430px]">
          <motion.aside
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="welcome-panel self-start rounded-[2rem] border p-4 shadow-2xl backdrop-blur-xl"
          >
            <div className="px-2 pb-5 pt-2">
              <div className="mb-3 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="welcome-soft flex h-10 w-10 items-center justify-center rounded-xl text-emerald-400">
                    <BookOpen size={20} />
                  </span>
                  <div>
                    <h2 className="font-black">Courses Available</h2>
                    <p className="text-xs text-slate-500">Spring Boot course</p>
                  </div>
                </div>
              </div>
              <div className="welcome-soft-strong h-1.5 overflow-hidden rounded-full">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-cyan-400"
                  style={{ width: '100%' }}
                />
              </div>
            </div>

            <div className="mb-3 border-t px-2 pt-4" style={{ borderColor: theme.border }}>
              <p className="text-xs font-black uppercase tracking-[0.2em] text-emerald-400">
                Learning modules
              </p>
              <p className="mt-1 text-xs text-slate-500">
                {selectedModules.length} modules · {allLectures.length} lectures
              </p>
            </div>

            <div className="grid max-h-[760px] gap-3 overflow-y-auto pr-1">
              {selectedModules.map((module, moduleIndex) => {
                const isExpanded = openModule === moduleIndex;
                const isActiveModule = activeModuleIndex === moduleIndex;
                const moduleVideoCount = module.lectures.filter(
                  (lecture) => lecture.videoId || lecture.playlistId
                ).length;

                return (
                  <article
                    key={`${selectedLesson.id}-${module.title}`}
                    className={`overflow-hidden rounded-2xl border transition-all duration-300 ${
                      isActiveModule
                        ? 'border-emerald-400/50 bg-emerald-400/10 shadow-[0_15px_40px_rgba(16,185,129,0.12)]'
                        : 'border-white/5 bg-white/[0.025]'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenModule(isExpanded ? null : moduleIndex)}
                      className="w-full p-4 text-left"
                      aria-expanded={isExpanded}
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex min-w-0 gap-3">
                          <span
                            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-sm font-black ${
                              isActiveModule ? 'bg-emerald-400 text-emerald-950' : 'bg-white/5 text-slate-400'
                            }`}
                          >
                            {String(moduleIndex + 1).padStart(2, '0')}
                          </span>
                          <span className="min-w-0">
                            <span className="block font-black leading-snug text-white">
                              {module.title}
                            </span>
                            <span className="mt-1 block text-xs leading-5 text-slate-500">
                              {module.subtitle}
                            </span>
                            <span className="mt-2 inline-flex items-center gap-1.5 text-xs font-bold text-emerald-400">
                              <ListVideo size={13} />
                              {moduleVideoCount}/{module.lectures.length} ready
                            </span>
                          </span>
                        </div>
                        <ChevronDown
                          size={18}
                          className={`mt-2 shrink-0 text-slate-500 transition-transform ${
                            isExpanded ? 'rotate-180' : ''
                          }`}
                        />
                      </div>
                    </button>

                    <AnimatePresence initial={false}>
                      {isExpanded && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.22 }}
                          className="border-t"
                          style={{ borderColor: theme.border }}
                        >
                          {module.lectures.map((lecture) => {
                            const isActive = selectedLecture === lecture;
                            const hasVideo = Boolean(lecture.videoId || lecture.playlistId);

                            return (
                              <button
                                key={`${selectedLesson.id}-${module.title}-${lecture.number}`}
                                type="button"
                                onClick={() => hasVideo && setSelectedLecture(lecture)}
                                disabled={!hasVideo}
                                className={`flex w-full items-center gap-3 px-4 py-3 text-left transition disabled:cursor-not-allowed disabled:opacity-60 ${
                                  isActive
                                    ? 'bg-emerald-400/10'
                                    : 'hover:bg-white/[0.055]'
                                }`}
                              >
                                <span
                                  className={`grid h-9 w-9 shrink-0 place-items-center rounded-xl ${
                                    isActive
                                      ? 'bg-emerald-400 text-emerald-950'
                                      : 'bg-white/5 text-slate-400'
                                  }`}
                                >
                                  {isActive ? <Play size={15} fill="currentColor" /> : lecture.number}
                                </span>
                                <span className="min-w-0 flex-1">
                                  <span className="block truncate text-sm font-black text-white">
                                    {lecture.title}
                                  </span>
                                  <span className="mt-1 flex items-center gap-1.5 text-xs font-medium text-slate-500">
                                    <Clock3 size={12} />
                                    {hasVideo ? lecture.duration || 'Video lesson' : 'Coming soon'}
                                  </span>
                                </span>
                                {hasVideo && (
                                  <span className="hidden rounded-full bg-emerald-400/10 px-2.5 py-1 text-[10px] font-black uppercase tracking-wider text-emerald-400 sm:inline">
                                    Watch
                                  </span>
                                )}
                              </button>
                            );
                          })}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </article>
                );
              })}
            </div>

            <div className="mt-4 rounded-2xl border border-emerald-400/20 bg-gradient-to-br from-emerald-400/10 to-cyan-400/5 p-5">
              <p className="text-xs font-black uppercase tracking-[0.2em] text-emerald-400">
                Keep Building
              </p>
              <p className="mt-2 text-sm leading-6 text-slate-400">
                Choose a course, watch each lesson in order, and apply it in your own project.
              </p>
            </div>
          </motion.aside>

          <motion.section
            key={`${selectedLesson.id}-${selectedLecture.number}`}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="welcome-panel overflow-hidden rounded-[2rem] border shadow-[0_30px_100px_rgba(0,0,0,0.18)] xl:sticky xl:top-28 xl:self-start"
          >
            <div className="relative aspect-video bg-black">
              {iframeSrc ? (
                <iframe
                  className="absolute inset-0 h-full w-full"
                  src={iframeSrc}
                  title={selectedLecture.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                />
              ) : (
                <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
                  <ListVideo size={34} className="text-emerald-400" />
                  <p className="mt-4 text-lg font-black">Video coming soon</p>
                  <p className="mt-2 max-w-md text-sm leading-6 text-slate-500">
                    This lecture is listed in the course, but its YouTube link has not been added yet.
                  </p>
                </div>
              )}
            </div>

            <div className="p-5">
              <div className="mb-5 flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-emerald-400 px-3 py-1.5 text-xs font-black uppercase tracking-wider text-emerald-950">
                  Now Playing
                </span>
                <span className="inline-flex items-center gap-2 text-xs font-semibold text-slate-400">
                  <Clock3 size={14} />
                  {selectedLecture.duration || `Lecture ${selectedLecture.number}`}
                </span>
              </div>

              <h2 className="text-xl font-black tracking-tight">
                {selectedLecture.title}
              </h2>
              <p className="mt-2 text-sm font-semibold text-emerald-400">{selectedLesson.course}</p>
              <p className="mt-4 text-sm leading-6 text-slate-400">
                Use the YouTube fullscreen control to watch this lecture in full size.
              </p>

              <div className="welcome-soft mt-5 rounded-2xl border p-4">
                <div className="mb-3 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <CheckCircle2 size={18} className="text-emerald-400" />
                    <span className="text-sm font-bold">Progress</span>
                  </div>
                  <span className="text-xs font-bold text-slate-500">
                    {selectedLecture.number}/{String(allLectures.length).padStart(2, '0')}
                  </span>
                </div>
                <div className="welcome-soft-strong h-2 overflow-hidden rounded-full">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{
                      width: `${((selectedLectureIndex + 1) / allLectures.length) * 100}%`,
                    }}
                    transition={{ duration: 0.7 }}
                    className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-cyan-400"
                  />
                </div>
              </div>
            </div>
          </motion.section>
        </div>

        <section className="mt-8 grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="welcome-panel rounded-[2rem] border p-6 shadow-[0_18px_60px_rgba(0,0,0,0.08)]">
            <div className="flex items-start gap-4">
              <div className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-emerald-400 text-lg font-black text-emerald-950">
                CR
              </div>
              <div>
                <p className="text-xs font-black uppercase tracking-[0.2em] text-emerald-400">
                  Instructor Bio
                </p>
                <h2 className="mt-2 text-2xl font-black">CodeRizz Engineering Team</h2>
                <p className="mt-3 text-sm leading-7 text-slate-400">
                  Practical Java and backend educators focused on helping learners move
                  from framework basics to production-grade APIs, security, and clean
                  application design.
                </p>
              </div>
            </div>
            <div className="mt-6 grid grid-cols-2 gap-3">
              {[
                ['Backend', 'Specialization'],
                ['Hands-on', 'Teaching style'],
              ].map(([value, label]) => (
                <div key={label} className="welcome-soft rounded-2xl border p-4">
                  <p className="font-black text-emerald-400">{value}</p>
                  <p className="mt-1 text-xs font-bold text-slate-500">{label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="welcome-panel rounded-[2rem] border p-6 shadow-[0_18px_60px_rgba(0,0,0,0.08)]">
            <div className="mb-5 flex items-center justify-between gap-4">
              <div>
                <p className="text-xs font-black uppercase tracking-[0.2em] text-emerald-400">
                  Social Proof
                </p>
                <h2 className="mt-2 text-2xl font-black">Learners like the guided flow</h2>
              </div>
              <span className="welcome-soft hidden items-center gap-2 rounded-xl border px-3 py-2 text-sm font-black text-emerald-400 sm:inline-flex">
                <Users size={16} />
                4.9 rating
              </span>
            </div>
            <div className="grid gap-4 md:grid-cols-3">
              {testimonials.map((testimonial) => (
                <article key={testimonial.name} className="welcome-soft rounded-2xl border p-4">
                  <div className="mb-4 flex gap-1 text-emerald-400">
                    {Array.from({ length: 5 }).map((_, index) => (
                      <Star key={index} size={14} fill="currentColor" />
                    ))}
                  </div>
                  <p className="text-sm leading-6 text-slate-400">"{testimonial.quote}"</p>
                  <p className="mt-4 font-black">{testimonial.name}</p>
                  <p className="mt-1 text-xs font-bold text-slate-500">{testimonial.role}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default WelcomeVideo;
