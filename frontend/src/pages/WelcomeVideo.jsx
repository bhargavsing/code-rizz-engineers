import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  Award,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  Clock,
  FileText,
  LayoutDashboard,
  ListVideo,
  MessageCircle,
  Play,
  Users,
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const course = {
  id: 'spring-boot-basic-to-pro',
  title: 'Spring Boot Basic to Pro Course',
  course: 'Spring Boot Basic to Pro',
  description:
    'Go lecture by lecture through Spring Boot fundamentals, data access, validation, production features, security, and JWT authentication.',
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
};

const freeCourses = [course];

const getCourseModules = (selectedCourse) => [
  {
    title: 'Module 1: Spring Core Foundations',
    subtitle: 'Beans, DI, framework basics, and MVC structure',
    lectures: selectedCourse.lectures.slice(0, 4),
  },
  {
    title: 'Module 2: Persistence and Querying',
    subtitle: 'JPA, MySQL, dynamic queries, and pagination',
    lectures: selectedCourse.lectures.slice(4, 7),
  },
  {
    title: 'Module 3: Validation Layer',
    subtitle: 'Input validation, custom annotations, and API contracts',
    lectures: selectedCourse.lectures.slice(7, 9),
  },
  {
    title: 'Module 4: Production Readiness',
    subtitle: 'Production features, dev tools, auditing, clients, and logs',
    lectures: selectedCourse.lectures.slice(9, 14),
  },
  {
    title: 'Module 5: Security and JWT',
    subtitle: 'Spring Security flow and token authentication',
    lectures: selectedCourse.lectures.slice(14),
  },
];

function WelcomeVideo() {
  const navigate = useNavigate();
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [selectedLecture, setSelectedLecture] = useState(null);
  const [openModule, setOpenModule] = useState(0);
  const [activeSection, setActiveSection] = useState('overview');
  const [isDarkMode, setIsDarkMode] = useState(() => {
    if (typeof window !== 'undefined') {
      return (document.documentElement.getAttribute('data-theme') || 'dark') === 'dark';
    }
    return true;
  });

  useEffect(() => {
    const observer = new MutationObserver(() => {
      setIsDarkMode(document.documentElement.getAttribute('data-theme') === 'dark');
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

  const modules = selectedCourse ? getCourseModules(selectedCourse) : [];
  const allLectures = modules.flatMap((module) => module.lectures);
  const selectedLectureIndex = selectedLecture ? allLectures.indexOf(selectedLecture) : -1;
  const activeModuleIndex = selectedLecture ? modules.findIndex((module) => module.lectures.includes(selectedLecture)) : -1;
  const courseProgressPercentage = allLectures.length && selectedLectureIndex >= 0
    ? Math.round(((selectedLectureIndex + 1) / allLectures.length) * 100)
    : 0;
  const iframeSrc = selectedLecture?.videoId
    ? `https://www.youtube.com/embed/${selectedLecture.videoId}?rel=0`
    : '';

  const navItems = [
    { id: 'overview', label: 'Course overview', icon: LayoutDashboard },
    { id: 'materials', label: 'Materials', icon: FileText },
    { id: 'community', label: 'Community forums', icon: Users },
  ];

  const courseTheme = isDarkMode
    ? {
        '--course-page': '#050d0a',
        '--course-sidebar': '#0b1a14',
        '--course-hero-start': '#0b1a14',
        '--course-hero-end': '#123d2c',
        '--course-surface': '#0f2119',
        '--course-soft': '#142b20',
        '--course-border': '#1b4332',
        '--course-text': '#e0f2f1',
        '--course-muted': '#88a096',
        '--course-accent': '#34d399',
        '--course-accent-strong': '#10b981',
        '--course-accent-soft': 'rgba(52, 211, 153, 0.12)',
      }
    : {
        '--course-page': '#fff1f2',
        '--course-sidebar': '#ffffff',
        '--course-hero-start': '#831843',
        '--course-hero-end': '#be185d',
        '--course-surface': '#ffffff',
        '--course-soft': '#fff1f2',
        '--course-border': '#ffe4e6',
        '--course-text': '#0f172a',
        '--course-muted': '#64748b',
        '--course-accent': '#db2777',
        '--course-accent-strong': '#be185d',
        '--course-accent-soft': '#fce7f3',
      };

  const playLecture = (lecture, moduleIndex) => {
    if (!lecture.videoId) return;
    setSelectedLecture(lecture);
    setOpenModule(moduleIndex);
    setActiveSection('overview');
    setTimeout(() => {
      document.getElementById('course-player')?.scrollIntoView({
        behavior: 'smooth',
        block: 'center',
      });
    }, 100);
  };

  const openCourse = (nextCourse) => {
    setSelectedCourse(nextCourse);
    setSelectedLecture(nextCourse.lectures.find((lecture) => lecture.videoId) || nextCourse.lectures[0]);
    setOpenModule(0);
    setActiveSection('overview');
  };

  const resumeLearning = () => {
    if (!selectedCourse) return;
    setActiveSection('overview');
    setOpenModule(activeModuleIndex >= 0 ? activeModuleIndex : 0);
    setTimeout(() => {
      document.getElementById('course-player')?.scrollIntoView({
        behavior: 'smooth',
        block: 'center',
      });
    }, 100);
  };

  return (
    <div className="course-workspace min-h-screen overflow-x-hidden pt-20 font-sans sm:pt-24" style={courseTheme}>
      <style>{`
        html.welcome-video-active[data-theme='dark']::before { display: none; }
        .course-workspace { background: var(--course-page); color: var(--course-text); }
        .course-workspace .course-sidebar { background: var(--course-sidebar); border-color: var(--course-border); }
        .course-workspace .course-hero { background: linear-gradient(135deg, var(--course-hero-start), var(--course-hero-end)); }
        .course-workspace .course-card { background: var(--course-surface); border-color: var(--course-border); color: var(--course-text); }
        .course-workspace .course-soft { background: var(--course-soft); }
        .course-workspace .course-border { border-color: var(--course-border); }
        .course-workspace .course-text { color: var(--course-text); }
        .course-workspace .course-muted { color: var(--course-muted); }
        .course-workspace .course-accent { color: var(--course-accent); }
        .course-workspace .course-accent-bg { background: var(--course-accent-strong); color: white; }
        .course-workspace .course-accent-soft { background: var(--course-accent-soft); color: var(--course-accent); }
        .course-workspace * { min-width: 0; }
        .course-tabs::-webkit-scrollbar { display: none; }
      `}</style>

      {!selectedCourse ? (
        <main className="mx-auto min-h-[calc(100vh-5rem)] max-w-7xl px-4 py-6 sm:min-h-[calc(100vh-6rem)] sm:px-7 sm:py-8 lg:px-10 lg:py-12">
          <button
            type="button"
            onClick={() => navigate('/')}
            className="course-muted mb-8 flex items-center gap-2 text-sm font-semibold transition hover:opacity-70"
          >
            <ArrowLeft size={16} /> Home
          </button>

          <section className="course-hero rounded-xl p-5 text-white shadow-xl sm:p-8">
            <span className="inline-flex max-w-full items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-bold uppercase tracking-wide text-white/80 sm:tracking-[0.16em]">
              <Award size={14} /> Free learning library
            </span>
            <h1 className="mt-5 max-w-3xl text-2xl font-bold tracking-tight sm:text-4xl">
              Choose a free course to start learning
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-300 sm:text-base">
              Select a course first. After that, the full module list, lectures, and video player will open for that course.
            </p>
          </section>

          <section className="mt-8">
            <div className="mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
              <div>
                <p className="course-accent text-xs font-bold uppercase tracking-wide sm:tracking-[0.16em]">Available courses</p>
                <h2 className="course-text mt-2 text-xl font-bold sm:text-2xl">Free courses</h2>
              </div>
              <p className="course-muted text-sm">{freeCourses.length} course available</p>
            </div>

            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {freeCourses.map((courseItem) => {
                const courseModules = getCourseModules(courseItem);
                const lectureCount = courseModules.reduce((total, module) => total + module.lectures.length, 0);
                const videoCount = courseItem.lectures.filter((lecture) => lecture.videoId).length;

                return (
                  <article key={courseItem.id} className="course-card rounded-xl border p-4 shadow-sm transition hover:-translate-y-1 hover:shadow-lg sm:p-5">
                    <div className="flex items-start justify-between gap-4">
                      <span className="course-accent-soft grid h-12 w-12 shrink-0 place-items-center rounded-xl">
                        <BookOpen size={22} />
                      </span>
                      <span className="course-accent-soft rounded-full px-3 py-1 text-xs font-bold">FREE</span>
                    </div>
                    <h3 className="course-text mt-5 text-xl font-bold leading-7">{courseItem.title}</h3>
                    <p className="course-muted mt-2 text-sm leading-6">{courseItem.description}</p>

                    <div className="course-soft mt-5 grid grid-cols-2 gap-3 rounded-xl p-3">
                      <div>
                        <p className="course-muted text-xs">Modules</p>
                        <p className="course-text mt-1 font-bold">{courseModules.length}</p>
                      </div>
                      <div>
                        <p className="course-muted text-xs">Lectures</p>
                        <p className="course-text mt-1 font-bold">{lectureCount}</p>
                      </div>
                      <div>
                        <p className="course-muted text-xs">Videos ready</p>
                        <p className="course-text mt-1 font-bold">{videoCount}</p>
                      </div>
                      <div>
                        <p className="course-muted text-xs">Access</p>
                        <p className="course-text mt-1 font-bold">Free</p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => openCourse(courseItem)}
                      className="course-accent-bg mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-bold shadow-lg transition hover:opacity-90"
                    >
                      <Play size={16} fill="currentColor" />
                      Open course
                    </button>
                  </article>
                );
              })}
            </div>
          </section>
        </main>
      ) : (
      <div className="mx-auto grid min-h-[calc(100vh-5rem)] max-w-[100rem] sm:min-h-[calc(100vh-6rem)] lg:grid-cols-[260px_1fr]">
        <aside className="course-sidebar border-b px-4 py-4 lg:sticky lg:top-24 lg:h-[calc(100vh-6rem)] lg:border-b-0 lg:border-r lg:px-5 lg:py-7">
          <button
            type="button"
            onClick={() => {
              setSelectedCourse(null);
              setSelectedLecture(null);
              setOpenModule(0);
              setActiveSection('overview');
            }}
            className="course-muted mb-4 flex items-center gap-2 text-sm font-semibold transition hover:opacity-70 lg:mb-6"
          >
            <ArrowLeft size={16} /> Free courses
          </button>

          <div className="mb-7 hidden lg:block">
            <p className="course-accent text-xs font-bold uppercase tracking-[0.18em]">Learning workspace</p>
            <p className="course-text mt-3 line-clamp-2 text-base font-bold leading-6">{selectedCourse.title}</p>
          </div>

          <nav className="course-tabs -mx-1 flex gap-2 overflow-x-auto px-1 lg:mx-0 lg:flex-col lg:overflow-visible lg:px-0" aria-label="Course navigation">
            {navItems.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                type="button"
                onClick={() => setActiveSection(id)}
                className={`flex shrink-0 items-center gap-2 rounded-xl px-3 py-2.5 text-left text-sm font-semibold transition sm:gap-3 sm:px-4 sm:py-3 lg:w-full ${
                  activeSection === id
                    ? 'course-accent-bg shadow-lg'
                    : 'course-muted hover:opacity-70'
                }`}
              >
                <Icon size={17} /> {label}
              </button>
            ))}
          </nav>

          <div className="course-card mt-8 hidden rounded-xl border p-4 lg:block">
            <div className="flex items-center justify-between text-xs font-semibold">
              <span className="course-muted">Course progress</span>
              <span className="course-accent">{courseProgressPercentage}%</span>
            </div>
            <div className="course-soft mt-3 h-1.5 overflow-hidden rounded-full">
              <div className="course-accent-bg h-full rounded-full" style={{ width: `${courseProgressPercentage}%` }} />
            </div>
            <p className="course-muted mt-3 text-xs leading-5">
              Lecture {selectedLecture?.number} of {allLectures.length}
            </p>
          </div>
        </aside>

        <main className="min-w-0 px-4 py-6 sm:px-7 lg:px-10 lg:py-10">
          <div className="mx-auto max-w-6xl">
            <header className="course-hero rounded-xl p-5 text-white shadow-xl sm:p-8">
              <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
                <div className="max-w-3xl">
                  <span className="inline-flex max-w-full items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-bold uppercase tracking-wide text-white/80 sm:tracking-[0.16em]">
                    <Award size={14} /> Free course
                  </span>
                  <h1 className="mt-5 text-2xl font-bold tracking-tight sm:text-4xl">{selectedCourse.title}</h1>
                  <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-300 sm:text-base">{selectedCourse.description}</p>
                </div>
                <button
                  type="button"
                  onClick={resumeLearning}
                  className="course-accent-bg inline-flex w-full shrink-0 items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-sm font-bold shadow-lg transition hover:opacity-90 sm:w-auto"
                >
                  <Play size={17} fill="currentColor" />
                  Resume learning
                </button>
              </div>

              <div className="mt-7 grid gap-4 border-t border-white/10 pt-5 sm:mt-8 sm:grid-cols-3 sm:pt-6">
                <div><p className="text-xs text-slate-400">Progress</p><p className="mt-1 font-bold">{courseProgressPercentage}% complete</p></div>
                <div><p className="text-xs text-slate-400">Curriculum</p><p className="mt-1 font-bold">{modules.length} modules · {allLectures.length} lessons</p></div>
                <div><p className="text-xs text-white/60">Access</p><p className="mt-1 font-bold">Free</p></div>
              </div>
            </header>

            {activeSection === 'overview' && (
              <>
                <section className="course-card mt-6 flex flex-col justify-between gap-4 rounded-xl border p-4 shadow-sm sm:flex-row sm:items-center sm:p-5">
                  <div className="flex items-start gap-4">
                    <span className="course-accent-soft grid h-11 w-11 shrink-0 place-items-center rounded-xl">
                      <BookOpen size={20} />
                    </span>
                    <div>
                      <h2 className="course-text font-bold">Now playing: {selectedLecture?.title}</h2>
                      <p className="course-muted mt-1 text-sm leading-6">Use the YouTube player controls for fullscreen viewing.</p>
                    </div>
                  </div>
                </section>

                <section id="course-player" className="course-card mt-4 overflow-hidden rounded-xl border shadow-sm">
                  <div className="relative aspect-video bg-black">
                    {iframeSrc ? (
                      <iframe
                        className="absolute inset-0 h-full w-full"
                        src={iframeSrc}
                        title={selectedLecture?.title}
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                        allowFullScreen
                      />
                    ) : (
                      <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
                        <ListVideo size={34} className="course-accent" />
                        <p className="course-text mt-4 text-lg font-black">Video coming soon</p>
                        <p className="course-muted mt-2 max-w-md text-sm leading-6">
                          This lecture is listed in the course, but its YouTube link has not been added yet.
                        </p>
                      </div>
                    )}
                  </div>
                </section>

                <section className="mt-8">
                  <div className="mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
                    <div>
                      <p className="course-accent text-xs font-bold uppercase tracking-wide sm:tracking-[0.16em]">Course curriculum</p>
                      <h2 className="course-text mt-2 text-xl font-bold sm:text-2xl">Continue your learning path</h2>
                    </div>
                    <p className="course-muted text-sm">Open a module and choose a lecture to play it above.</p>
                  </div>

                  <div className="space-y-4">
                    {modules.map((module, moduleIndex) => {
                      const isExpanded = openModule === moduleIndex;
                      const isActiveModule = activeModuleIndex === moduleIndex;
                      const moduleVideoCount = module.lectures.filter((lecture) => lecture.videoId).length;

                      return (
                        <article key={module.title} className="course-card overflow-hidden rounded-xl border shadow-sm">
                          <button
                            type="button"
                            onClick={() => setOpenModule(isExpanded ? null : moduleIndex)}
                            className="w-full p-4 text-left sm:p-6"
                            aria-expanded={isExpanded}
                          >
                            <div className="flex items-start justify-between gap-3 sm:gap-5">
                              <div className="min-w-0 flex-1">
                                <div className="flex items-start gap-3">
                                  <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-xl text-sm font-bold ${
                                    isActiveModule ? 'course-accent-bg' : 'course-soft course-muted'
                                  }`}>
                                    {String(moduleIndex + 1).padStart(2, '0')}
                                  </span>
                                  <div className="min-w-0">
                                    <h3 className="course-text font-bold">{module.title}</h3>
                                    <p className="course-muted mt-1 text-xs">{module.subtitle}</p>
                                  </div>
                                </div>
                                <div className="course-soft mt-5 h-1.5 overflow-hidden rounded-full">
                                  <div className="course-accent-bg h-full rounded-full transition-all" style={{ width: `${(moduleVideoCount / module.lectures.length) * 100}%` }} />
                                </div>
                              </div>
                              <div className="flex shrink-0 items-center gap-3">
                                <span className="course-accent hidden text-sm font-bold sm:inline">{moduleVideoCount}/{module.lectures.length}</span>
                                <ChevronDown size={20} className={`course-muted transition ${isExpanded ? 'rotate-180' : ''}`} />
                              </div>
                            </div>
                          </button>

                          <AnimatePresence initial={false}>
                            {isExpanded && (
                              <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: 'auto', opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                className="course-border border-t"
                              >
                                {module.lectures.map((lecture) => {
                                  const isActive = selectedLecture === lecture;
                                  const hasVideo = Boolean(lecture.videoId);

                                  return (
                                    <div
                                      key={`${module.title}-${lecture.number}`}
                                      className={`course-border flex flex-col gap-3 border-b px-4 py-4 last:border-b-0 sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:px-6 ${
                                        isActive ? 'course-accent-soft' : ''
                                      }`}
                                    >
                                      <button
                                        type="button"
                                        onClick={() => playLecture(lecture, moduleIndex)}
                                        disabled={!hasVideo}
                                        className="flex min-w-0 items-center gap-4 text-left disabled:cursor-not-allowed disabled:opacity-60"
                                      >
                                        <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl ${
                                          isActive ? 'course-accent-bg' : 'course-soft course-muted'
                                        }`}>
                                          {isActive ? <Play size={16} fill="currentColor" /> : lecture.number}
                                        </span>
                                        <span className="min-w-0">
                                          <span className="course-text block text-sm font-semibold leading-5 sm:truncate">{lecture.title}</span>
                                          <span className="course-muted mt-1 flex items-center gap-1.5 text-xs"><Clock size={12} /> {hasVideo ? lecture.duration || 'Video lesson' : 'Coming soon'}</span>
                                        </span>
                                      </button>

                                      <span className={`ml-14 w-max rounded-full px-3 py-1 text-xs font-bold sm:ml-0 ${
                                        isActive || hasVideo ? 'course-accent-soft' : 'course-soft course-muted'
                                      }`}>{isActive ? 'Playing' : hasVideo ? 'Ready' : 'Coming soon'}</span>
                                    </div>
                                  );
                                })}
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </article>
                      );
                    })}
                  </div>
                </section>
              </>
            )}

            {activeSection === 'materials' && (
              <section className="course-card mt-8 rounded-xl border p-6 shadow-sm sm:p-8">
                <FileText className="course-accent" size={28} />
                <h2 className="course-text mt-5 text-2xl font-bold">Course materials</h2>
                <p className="course-muted mt-2 max-w-2xl text-sm leading-6">Downloadable notes, source code, assignments, and reference guides will appear here as they are added to the course.</p>
                <div className="course-soft course-muted course-border mt-7 rounded-xl border border-dashed p-8 text-center text-sm">No downloadable materials have been published yet.</div>
              </section>
            )}

            {activeSection === 'community' && (
              <section className="course-card mt-8 rounded-xl border p-6 shadow-sm sm:p-8">
                <MessageCircle className="course-accent" size={28} />
                <h2 className="course-text mt-5 text-2xl font-bold">Community forums</h2>
                <p className="course-muted mt-2 max-w-2xl text-sm leading-6">Discuss lessons, share progress, and get support from fellow learners and instructors.</p>
                <a href="https://t.me/Code_Riz" target="_blank" rel="noreferrer" className="course-accent-bg mt-7 inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-bold transition hover:opacity-90">
                  <Users size={17} /> Open learner community
                </a>
              </section>
            )}
          </div>
        </main>
      </div>
      )}
    </div>
  );
}

export default WelcomeVideo;
