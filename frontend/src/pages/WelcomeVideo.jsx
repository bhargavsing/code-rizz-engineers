import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  Clock3,
  ListVideo,
  Play,
  Sparkles,
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const lessons = [
  {
    number: '01',
    title: 'Welcome to CodeRizz Learning',
    course: 'Spring Boot Free Course',
    description:
      'Start your backend journey with practical Spring Boot lessons, live sessions, and production-focused concepts.',
    duration: 'Full playlist',
    playlistId: 'PLJEt6-CiuMWyQFO-cDxeq7xwqNAlgge6c',
  },
  {
    number: '02',
    title: 'Build a Lovable Clone',
    course: 'Project-Based Learning',
    description:
      'Follow the complete live-building process and learn how a modern product moves from idea to working application.',
    duration: 'Full playlist',
    playlistId: 'PLJEt6-CiuMWzwFmBSR5ZRp3TIjv9cSA0x',
  },
  {
    number: '03',
    title: 'Master Core Computer Science',
    course: 'Core CS Free Lectures',
    description:
      'Strengthen the computer science fundamentals that matter for interviews and real-world engineering.',
    duration: 'Full playlist',
    playlistId: 'PLJEt6-CiuMWw1g81uSmg_fvVlhl47jLWP',
  },
];

function WelcomeVideo() {
  const navigate = useNavigate();
  const [selectedLesson, setSelectedLesson] = useState(lessons[0]);

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#040806] px-4 pb-20 pt-28 text-white sm:px-6 lg:px-10">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_15%_5%,rgba(16,185,129,0.18),transparent_32%),radial-gradient(circle_at_90%_20%,rgba(34,211,238,0.12),transparent_30%)]" />
      <div className="pointer-events-none absolute inset-0 opacity-[0.035] [background-image:linear-gradient(rgba(255,255,255,.5)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.5)_1px,transparent_1px)] [background-size:48px_48px]" />

      <main className="relative mx-auto max-w-[100rem]">
        <motion.header
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between"
        >
          <div>
            <button
              type="button"
              onClick={() => navigate('/')}
              className="mb-7 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-semibold text-slate-200 backdrop-blur-xl transition hover:border-emerald-400/40 hover:bg-emerald-400/10 hover:text-white"
            >
              <ArrowLeft size={16} />
              Back to Home
            </button>

            <div className="mb-4 flex items-center gap-2 text-xs font-black uppercase tracking-[0.28em] text-emerald-400">
              <Sparkles size={15} />
              Start Learning for Free
            </div>
            <h1 className="max-w-4xl text-4xl font-black tracking-[-0.045em] sm:text-5xl lg:text-7xl">
              Your free learning journey starts here.
            </h1>
            <p className="mt-5 max-w-3xl text-base leading-7 text-slate-400 sm:text-lg">
              Learn with guided CodeRizz video courses, build real projects, and
              keep every lesson in one focused workspace.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-2 rounded-3xl border border-white/10 bg-white/[0.035] p-3 backdrop-blur-xl sm:gap-3">
            {[
              ['3', 'Courses'],
              ['100%', 'Free'],
              ['Self', 'Paced'],
            ].map(([value, label]) => (
              <div key={label} className="min-w-20 rounded-2xl bg-white/[0.045] px-4 py-3 text-center">
                <p className="text-lg font-black text-emerald-400">{value}</p>
                <p className="mt-0.5 text-[10px] font-bold uppercase tracking-wider text-slate-500">
                  {label}
                </p>
              </div>
            ))}
          </div>
        </motion.header>

        <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_390px]">
          <motion.section
            key={selectedLesson.playlistId}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="overflow-hidden rounded-[2rem] border border-white/10 bg-[#09110d]/90 shadow-[0_30px_100px_rgba(0,0,0,0.5)]"
          >
            <div className="relative aspect-video bg-black">
              <iframe
                className="absolute inset-0 h-full w-full"
                src={`https://www.youtube.com/embed/videoseries?list=${selectedLesson.playlistId}&rel=0`}
                title={selectedLesson.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            </div>

            <div className="p-5 sm:p-7 lg:p-9">
              <div className="mb-6 flex flex-wrap items-center gap-3">
                <span className="rounded-full bg-emerald-400 px-3 py-1.5 text-xs font-black uppercase tracking-wider text-emerald-950">
                  Now Playing
                </span>
                <span className="inline-flex items-center gap-2 text-sm font-semibold text-slate-400">
                  <Clock3 size={16} />
                  {selectedLesson.duration}
                </span>
                <span className="inline-flex items-center gap-2 text-sm font-semibold text-slate-400">
                  <ListVideo size={16} />
                  Lesson {selectedLesson.number}
                </span>
              </div>

              <h2 className="text-2xl font-black tracking-tight sm:text-4xl">
                {selectedLesson.title}
              </h2>
              <p className="mt-2 font-semibold text-emerald-400">{selectedLesson.course}</p>
              <p className="mt-5 max-w-4xl leading-7 text-slate-400">
                {selectedLesson.description}
              </p>

              <div className="mt-8 rounded-2xl border border-white/10 bg-white/[0.035] p-4 sm:p-5">
                <div className="mb-3 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <CheckCircle2 size={19} className="text-emerald-400" />
                    <span className="text-sm font-bold">Continue Learning</span>
                  </div>
                  <span className="text-xs font-bold text-slate-500">
                    Course {selectedLesson.number} of {String(lessons.length).padStart(2, '0')}
                  </span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-white/10">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{
                      width: `${((lessons.indexOf(selectedLesson) + 1) / lessons.length) * 100}%`,
                    }}
                    transition={{ duration: 0.7 }}
                    className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-cyan-400"
                  />
                </div>
              </div>
            </div>
          </motion.section>

          <motion.aside
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="self-start rounded-[2rem] border border-white/10 bg-[#09110d]/90 p-4 shadow-2xl backdrop-blur-xl xl:sticky xl:top-28"
          >
            <div className="px-2 pb-5 pt-2">
              <div className="mb-3 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-400/10 text-emerald-400">
                    <BookOpen size={20} />
                  </span>
                  <div>
                    <h2 className="font-black">Free Course Library</h2>
                    <p className="text-xs text-slate-500">{lessons.length} guided playlists</p>
                  </div>
                </div>
              </div>
              <div className="h-1.5 overflow-hidden rounded-full bg-white/10">
                <div className="h-full w-1/3 rounded-full bg-gradient-to-r from-emerald-500 to-cyan-400" />
              </div>
            </div>

            <div className="grid max-h-[670px] gap-3 overflow-y-auto pr-1">
              {lessons.map((lesson) => {
                const isActive = selectedLesson.playlistId === lesson.playlistId;

                return (
                  <button
                    key={lesson.playlistId}
                    type="button"
                    onClick={() => setSelectedLesson(lesson)}
                    className={`group relative overflow-hidden rounded-2xl border p-4 text-left transition-all duration-300 ${
                      isActive
                        ? 'border-emerald-400/50 bg-emerald-400/10 shadow-[0_15px_40px_rgba(16,185,129,0.12)]'
                        : 'border-white/5 bg-white/[0.025] hover:-translate-y-0.5 hover:border-white/15 hover:bg-white/[0.055]'
                    }`}
                  >
                    <div className="flex gap-4">
                      <span
                        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl font-black ${
                          isActive ? 'bg-emerald-400 text-emerald-950' : 'bg-white/5 text-slate-400'
                        }`}
                      >
                        {isActive ? <Play size={17} fill="currentColor" /> : lesson.number}
                      </span>
                      <span className="min-w-0">
                        <span className="block text-xs font-bold uppercase tracking-wider text-emerald-400">
                          Lesson {lesson.number}
                        </span>
                        <span className="mt-1 block font-black leading-snug text-white">
                          {lesson.title}
                        </span>
                        <span className="mt-2 flex items-center gap-1.5 text-xs font-medium text-slate-500">
                          <Clock3 size={13} />
                          {lesson.duration}
                        </span>
                      </span>
                    </div>
                  </button>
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
        </div>
      </main>
    </div>
  );
}

export default WelcomeVideo;
