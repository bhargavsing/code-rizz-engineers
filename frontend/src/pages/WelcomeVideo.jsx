import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';

const playlistOptions = [
  {
    name: 'Spring Boot Free Course',
    id: 'PLJEt6-CiuMWyQFO-cDxeq7xwqNAlgge6c',
    description: 'Complete Spring Boot playlist with free lessons and live sessions.',
  },
  {
    name: 'Lovable Clone Live Building Free Playlist',
    id: 'PLJEt6-CiuMWzwFmBSR5ZRp3TIjv9cSA0x',
    description: 'Live build playlist for the Lovable Clone project.',
  },
  {
    name: 'Core CS Free Lectures',
    id: 'PLJEt6-CiuMWw1g81uSmg_fvVlhl47jLWP',
    description: 'Core computer science lectures covering essential topics for interviews.',
  },
];

function WelcomeVideo() {
  const [selectedPlaylist, setSelectedPlaylist] = useState(playlistOptions[0]);

  return (
    <div className="relative min-h-screen overflow-hidden bg-slate-950 px-6 py-32 sm:px-8 lg:px-12 text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(56,189,248,0.25),_transparent_40%)]" />
      <div className="relative mx-auto max-w-6xl space-y-10">
        <div className="mb-4">
          <button
            onClick={() => window.history.back()}
            className="flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition hover:-translate-y-0.5 bg-slate-900/90 border border-slate-700 text-white"
          >
            <ArrowLeft size={16} />
            Back
          </button>
        </div>
        <motion.div initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
          <h1 className="text-5xl font-black tracking-[-0.04em] sm:text-6xl">
            CodeRizz Video Library
          </h1>
          <p className="mt-5 max-w-3xl text-base text-slate-300 sm:text-lg">
            Explore a curated library of CodeRizz videos right inside the site. Watch tutorials, project walkthroughs, and interview prep lessons in one place.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="grid gap-12 lg:grid-cols-[1fr_1.2fr]"
        >
          <div className="space-y-8">
            <div>
              <p className="text-sm uppercase tracking-[0.28em] text-cyan-400">Free Video Library</p>
              <h2 className="mt-4 text-4xl font-black text-white">CodeRizz YouTube Lessons</h2>
              <p className="mt-6 text-base leading-8 text-slate-300">
                Watch video content from the CodeRizz channel in an embedded library layout. The iframe shows channel search results and lets you play videos directly.
              </p>
            </div>

            <div className="space-y-4 rounded-3xl border border-slate-800 bg-slate-950 p-6">
              <div className="rounded-3xl bg-slate-900 p-4">
                <h3 className="text-lg font-semibold text-white">Channel</h3>
                <p className="mt-2 text-sm text-slate-400">CodeRizz YouTube channel with tutorials, code walkthroughs, and interview prep videos.</p>
              </div>
              <div className="rounded-3xl bg-slate-900 p-4">
                <h3 className="text-lg font-semibold text-white">Choose Playlist</h3>
                <p className="mt-2 text-sm text-slate-400">Select one of the free playlists below to load it inside the embedded player.</p>
              </div>
              <div className="grid gap-3">
                {playlistOptions.map((playlist) => (
                  <button
                    key={playlist.id}
                    type="button"
                    onClick={() => setSelectedPlaylist(playlist)}
                    className={`w-full rounded-3xl px-4 py-3 text-left text-sm font-medium transition ${selectedPlaylist.id === playlist.id ? 'bg-cyan-500 text-slate-950' : 'bg-slate-900 text-slate-200 hover:bg-slate-800'}`}
                  >
                    <span className="block font-semibold">{playlist.name}</span>
                    <span className="mt-1 block text-xs text-slate-400">{playlist.description}</span>
                  </button>
                ))}
              </div>
              <a
                href="https://www.youtube.com/@CodeRizz"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center rounded-full border border-cyan-500 bg-cyan-500/10 px-5 py-3 text-sm font-semibold text-cyan-200 transition hover:bg-cyan-500/20"
              >
                Open CodeRizz Channel
              </a>
            </div>
          </div>

          <div className="pr-8">
            <div className="aspect-video overflow-hidden rounded-[32px] border border-slate-800 bg-black shadow-2xl">
              <iframe
                className="h-full w-full"
                src={`https://www.youtube.com/embed/videoseries?list=${selectedPlaylist.id}`}
                title={selectedPlaylist.name}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

export default WelcomeVideo;