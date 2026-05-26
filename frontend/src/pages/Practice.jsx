import React, { useState, useEffect } from 'react';
import { ChevronDown, ChevronRight, Maximize2, Minimize2, ExternalLink, Code, Layers, CheckCircle, Shield, ArrowLeft } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';


// Data Structures - Add or remove questions freely here; the top rings update dynamically!
import leetcodeData from "../data/leetcode"
import codeforcesData from "../data/codeforces"
// Helper to count total questions
const getTotalQuestionsCount = (data) => data.reduce((acc, topic) => acc + topic.questions.length, 0);

const API_URL = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1'
    ? 'http://localhost:5000/api/'
    : 'https://coderizzengineers12.onrender.com/api/';

function Practice() {
  const [activePlatform, setActivePlatform] = useState('leetcode');
  const [expandedTopics, setExpandedTopics] = useState({});
  const [isFocusMode, setIsFocusMode] = useState(false);
  const [showIntroAnimation, setShowIntroAnimation] = useState(true);

  // State populated from Database instead of localStorage
  const [completedQuestions, setCompletedQuestions] = useState({});
  const [isLoading, setIsLoading] = useState(true);

  const totalLeetCode = getTotalQuestionsCount(leetcodeData);
  const totalCodeforces = getTotalQuestionsCount(codeforcesData);

  const completedLeetCodeCount = leetcodeData.reduce((acc, topic) =>
    acc + topic.questions.filter(q => completedQuestions[q.id]).length, 0
  );

  const completedCodeforcesCount = codeforcesData.reduce((acc, topic) =>
    acc + topic.questions.filter(q => completedQuestions[q.id]).length, 0
  );

  // 1. Fetch completed user progress from DB when component mounts
  useEffect(() => {
    const fetchUserProgress = async () => {
      try {
        const response = await fetch(`${API_URL}progress`, {
          method: 'GET',
          credentials: 'include', // Automatically passes HTTP-only cookies if you use tokens in cookies
        });
        const result = await response.json();

        if (result.success && result.data) {
          // Transform array [{questionId: 'lc-1'}, {questionId: 'lc-2'}] into an object mapping: { 'lc-1': true, 'lc-2': true }
          const mappedProgress = {};
          result.data.forEach((record) => {
            mappedProgress[record.questionId] = true;
          });
          setCompletedQuestions(mappedProgress);
        }
      } catch (error) {
        console.error('Failed to fetch progress from database:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchUserProgress();
  }, []);

  // Play entry audio and close introductory slash transition
  useEffect(() => {
    const audio = new Audio('/sword.mp3');
    audio.volume = 0.4;
    audio.play().catch(err => console.log("Audio autoplay prevented. Click required first.", err));

    const timer = setTimeout(() => {
      setShowIntroAnimation(false);
    }, 1200);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const handleFullscreenChange = () => setIsFocusMode(!!document.fullscreenElement);
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', handleFullscreenChange);
  }, []);

  const toggleFocusMode = async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
        setIsFocusMode(true);
      } else if (document.exitFullscreen) {
        await document.exitFullscreen();
        setIsFocusMode(false);
      }
    } catch (err) {
      console.error(err);
    }
  };

  // 2. Optimistic Toggle Handler communicating with backend
  const toggleQuestionCheck = async (id) => {
    // Determine platform dynamically based on ID prefix
    const platform = id.startsWith('lc-') ? 'leetcode' : 'codeforces';

    // OPTIMISTIC UPDATE: Change state immediately to keep interface snappy
    setCompletedQuestions(prev => ({ ...prev, [id]: !prev[id] }));

    try {
      const response = await fetch(`${API_URL}progress/toggle`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'include',
        body: JSON.stringify({ questionId: id, platform }),
      });

      const result = await response.json();

      if (!result.success) {
        // ROLLBACK: Revert the UI state if the backend network request fails
        setCompletedQuestions(prev => ({ ...prev, [id]: !prev[id] }));
        alert('Could not save your progress. Please try again!');
      }
    } catch (error) {
      console.error('Network error updating progress:', error);
      // ROLLBACK: Revert UI state on network failure
      setCompletedQuestions(prev => ({ ...prev, [id]: !prev[id] }));
    }
  };

  const toggleTopic = (id) => {
    setExpandedTopics(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const handleBackNavigation = () => {
    const audio = new Audio('/sword.mp3');
    audio.volume = 0.3;
    audio.play().catch(() => { });
    window.history.back();
  };

  // Open question in new tab
  const openQuestion = (url) => {
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  // Circular SVG Ring Progress Element Component
  const ProgressCircle = ({ completed, total, label, color }) => {
    const radius = 38;
    const circumference = 2 * Math.PI * radius;
    const strokeDashoffset = circumference - (total > 0 ? (completed / total) : 0) * circumference;

    return (
      <div className="flex items-center gap-5 bg-white/[0.02] border p-5 rounded-2xl" style={{ borderColor: 'var(--border-color, rgba(255,255,255,0.1))' }}>
        <div className="relative w-24 h-24 flex items-center justify-center">
          <svg className="w-full h-full transform -rotate-90">
            <circle cx="48" cy="48" r={radius} stroke="rgba(255,255,255,0.05)" strokeWidth="7" fill="transparent" />
            <motion.circle
              cx="48" cy="48" r={radius} stroke={color} strokeWidth="7" fill="transparent"
              strokeDasharray={circumference}
              initial={{ strokeDashoffset: circumference }}
              animate={{ strokeDashoffset }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              strokeLinecap="round"
              transparent="true"
            />
          </svg>
          <span className="absolute text-sm font-extrabold tracking-tighter">
            {completed}/{total}
          </span>
        </div>
        <div>
          <p className="text-[10px] font-bold uppercase tracking-widest opacity-60">Platform</p>
          <h4 className="text-base font-black tracking-wide">{label}</h4>
        </div>
      </div>
    );
  };

  const currentData = activePlatform === 'leetcode' ? leetcodeData : codeforcesData;

  return (
    <>
      {/* Cinematic Sword Slash Opener */}
      <AnimatePresence>
        {showIntroAnimation && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 z-[999] flex items-center justify-center bg-[#050d0a] overflow-hidden pointer-events-none"
          >
            <motion.div
              initial={{ x: '-100%', y: '-100%' }}
              animate={{ x: '100%', y: '100%' }}
              transition={{ duration: 0.6, ease: "easeInOut" }}
              className="absolute w-[200%] h-2 bg-gradient-to-r from-transparent via-white to-transparent transform rotate-45 opacity-80 shadow-[0_0_20px_#fff]"
            />
            <motion.div
              initial={{ x: '100%', y: '-100%' }}
              animate={{ x: '-100%', y: '100%' }}
              transition={{ duration: 0.6, ease: "easeInOut", delay: 0.15 }}
              className="absolute w-[200%] h-2 bg-gradient-to-r from-transparent via-[var(--accent-color,#10b981)] to-transparent transform -rotate-45 opacity-80 shadow-[0_0_20px_var(--accent-color)]"
            />
            <motion.h1
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 0.9 }}
              transition={{ delay: 0.2, duration: 0.4 }}
              className="text-3xl font-black uppercase tracking-[0.4em] text-white flex items-center gap-3"
            >
              <Shield size={32} className="text-[var(--accent-color)]" /> ENTER THE ARENA
            </motion.h1>
          </motion.div>
        )}
      </AnimatePresence>

      <div
        className={`min-h-screen w-full transition-all duration-300 ${isFocusMode ? 'p-8 sm:p-16 z-[100] fixed inset-0 overflow-y-auto' : 'pt-6 pb-24 px-4 sm:px-8'
          }`}
        style={{
          backgroundColor: 'var(--bg-color, #0b1a14)',
          color: 'var(--text-main, #f8faf9)'
        }}
      >
        <div className="w-full max-w-7xl mx-auto flex flex-col gap-10">

          {/* Back Button Row */}
          {!isFocusMode && (
            <div className="flex justify-start">
              <button
                type="button"
                onClick={handleBackNavigation}
                className="flex items-center gap-2.5 px-5 py-2.5 bg-white/[0.03] hover:bg-white/[0.08] text-sm font-bold uppercase tracking-wider rounded-xl transition-all border border-white/15 active:scale-95 text-opacity-90"
              >
                <ArrowLeft size={16} className="text-[var(--accent-color,#10b981)]" /> Back
              </button>
            </div>
          )}

          {/* Top Interface Layout Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">

            {/* Left Header Title Block */}
            <div className="md:col-span-1 flex flex-col gap-5">
              <div>
                <h1 className="text-4xl font-black tracking-tight uppercase">Practice Dashboard</h1>
                <p className="text-sm opacity-60 mt-2 uppercase tracking-wider">Slash through data structure roadmaps.</p>
              </div>

              {/* Focus Button */}
              <button
                type="button"
                onClick={toggleFocusMode}
                className="w-max flex items-center gap-2 px-5 py-2.5 rounded-full border text-xs font-extrabold tracking-wider uppercase transition active:scale-95"
                style={{
                  borderColor: 'var(--border-color, rgba(255,255,255,0.1))',
                  backgroundColor: isFocusMode ? 'var(--accent-color, #0f3d2f)' : 'rgba(255,255,255,0.02)',
                  color: isFocusMode ? '#fff' : 'var(--accent-color, #10b981)'
                }}
              >
                {isFocusMode ? <Minimize2 size={16} /> : <Maximize2 size={16} />}
                {isFocusMode ? 'Exit Focus' : 'Focus Mode'}
              </button>
            </div>

            {/* Middle Progress Circles */}
            <div className="md:col-span-2 flex flex-wrap gap-5 items-center justify-start md:justify-end">
              <ProgressCircle completed={completedLeetCodeCount} total={totalLeetCode} label="LeetCode" color="#ffa116" />
              <ProgressCircle completed={completedCodeforcesCount} total={totalCodeforces} label="Codeforces" color="#3182ce" />

              {/* Kung Fu Panda Animation Asset */}
              <div className="w-24 h-24 rounded-2xl overflow-hidden border bg-black/40 flex items-center justify-center flex-shrink-0" style={{ borderColor: 'var(--border-color, rgba(255,255,255,0.1))' }}>
                <img
                  src="/Animated/kungfupanda.png"
                  alt="Kung Fu Panda training motivation"
                  className="w-full h-full object-cover"
                  onError={(e) => { e.target.style.display = 'none'; }}
                />
              </div>
            </div>

          </div>

          {/* Platform Tab Selectors */}
          <div className="flex gap-5 p-2 rounded-xl border max-w-sm" style={{ borderColor: 'var(--border-color, rgba(255,255,255,0.1))', backgroundColor: 'rgba(0,0,0,0.2)' }}>
            <button
              onClick={() => setActivePlatform('leetcode')}
              className="flex-1 flex items-center justify-center gap-2.5 py-3 text-sm font-black tracking-wider uppercase rounded-lg transition-all"
              style={{
                backgroundColor: activePlatform === 'leetcode' ? 'var(--accent-color, #10b981)' : 'transparent',
                color: activePlatform === 'leetcode' ? '#fff' : 'var(--text-main, #f8faf9)'
              }}
            >
              <Layers size={16} /> LeetCode
            </button>
            <button
              onClick={() => setActivePlatform('codeforces')}
              className="flex-1 flex items-center justify-center gap-2.5 py-3 text-sm font-black tracking-wider uppercase rounded-lg transition-all"
              style={{
                backgroundColor: activePlatform === 'codeforces' ? 'var(--accent-color, #10b981)' : 'transparent',
                color: activePlatform === 'codeforces' ? '#fff' : 'var(--text-main, #f8faf9)'
              }}
            >
              <Code size={16} /> Codeforces
            </button>
          </div>

          {/* Main Core Content: Accordion List */}
          {isLoading ? (
            <div className="text-center py-10 uppercase text-xs font-bold tracking-widest opacity-50 animate-pulse">
              Syncing Arena Progress...
            </div>
          ) : (
            <div className="flex flex-col gap-5">
              {currentData.map((topic) => {
                const isOpen = !!expandedTopics[topic.id];
                return (
                  <div
                    key={topic.id}
                    className="rounded-xl border overflow-hidden transition-all duration-200"
                    style={{
                      borderColor: 'var(--border-color, rgba(255,255,255,0.1))',
                      backgroundColor: 'rgba(255, 255, 255, 0.01)'
                    }}
                  >
                    <button
                      onClick={() => toggleTopic(topic.id)}
                      className="w-full flex items-center justify-between p-6 text-left transition hover:bg-white/[0.01]"
                    >
                      <span className="font-extrabold text-lg sm:text-xl tracking-wide opacity-90">
                        {topic.title}
                      </span>
                      <div className="p-1 opacity-70" style={{ color: 'var(--accent-color, #10b981)' }}>
                        {isOpen ? <ChevronDown size={22} /> : <ChevronRight size={22} />}
                      </div>
                    </button>

                    {/* Sub-texts / Sub-menu rows */}
                    {isOpen && (
                      <div
                        className="border-t px-5 bg-black/10 flex flex-col divide-y"
                        style={{ borderColor: 'var(--border-color, rgba(255,255,255,0.05))', divideColor: 'rgba(255,255,255,0.05)' }}
                      >
                        {topic.questions.map((quest) => {
                          const isChecked = !!completedQuestions[quest.id];
                          return (
                            <div
                              key={quest.id}
                              className="flex items-center justify-between py-5 px-3 group transition-all"
                            >
                              <div className="flex items-center gap-5 flex-grow">
                                {/* Custom Checkbox Handler */}
                                <button
                                  type="button"
                                  onClick={() => toggleQuestionCheck(quest.id)}
                                  className="focus:outline-none transition-all active:scale-90"
                                  style={{
                                    color: isChecked
                                      ? 'var(--accent-color, #10b981)'
                                      : 'var(--text-main, #ffffff)'
                                  }}
                                >
                                  <CheckCircle size={22} fill={isChecked ? "rgba(16, 185, 129, 0.2)" : "transparent"} />
                                </button>

                                {/* Question Name — opens in new tab on click */}
                                <button
                                  type="button"
                                  onClick={() => openQuestion(quest.url)}
                                  className={`text-base font-semibold text-left transition-all group-hover:translate-x-0.5 ${isChecked ? 'line-through opacity-40' : 'opacity-80 group-hover:opacity-100'}`}
                                  style={{ color: 'var(--text-main, #f8faf9)' }}
                                >
                                  <span className="group-hover:text-[var(--accent-color,#10b981)] transition-colors">
                                    {quest.name}
                                  </span>
                                </button>
                              </div>

                              {/* External Link Icon — also opens in new tab */}
                              <button
                                type="button"
                                onClick={() => openQuestion(quest.url)}
                                className="opacity-20 group-hover:opacity-100 p-2 hover:bg-white/5 rounded-md transition-all"
                                style={{ color: 'var(--accent-color, #10b981)' }}
                              >
                                <ExternalLink size={16} />
                              </button>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}

        </div>
      </div>
    </>
  );
}

export default Practice;