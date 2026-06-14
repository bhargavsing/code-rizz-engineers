<<<<<<< HEAD
import React, { useState, useEffect } from 'react';
import {
  ChevronDown,
  ChevronRight,
  Maximize2,
  Minimize2,
  ExternalLink,
  Code,
  Layers,
  CheckCircle,
  Shield,
  ArrowLeft,
  Pencil
} from 'lucide-react';

import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

import leetcodeData from "../data/leetcode";
import codeforcesData from "../data/codeforces";

// Helper to count total questions
const getTotalQuestionsCount = (data) =>
  data.reduce((acc, topic) => acc + topic.questions.length, 0);

const API_URL =
  window.location.hostname === 'localhost' ||
  window.location.hostname === '127.0.0.1'
    ? 'http://localhost:5000/api/'
    : 'https://coderizzengineers12.onrender.com/api/';

function Practice() {
  const navigate = useNavigate();

=======

import React, { useState, useEffect } from 'react';
import { ChevronDown, ChevronRight, Maximize2, Minimize2, ExternalLink, Code, Layers, CheckCircle, Shield, X, ArrowLeft } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// Data Structures - Add or remove questions freely here; the top rings update dynamically!
const leetcodeData = [
  {
    id: 'arrays-hashing',
    title: 'Arrays & Hashing',
    questions: [
      { id: 'lc-1', name: 'Two Sum', url: 'https://leetcode.com/problems/two-sum/' },
      { id: 'lc-2', name: 'Valid Anagram', url: 'https://leetcode.com/problems/valid-anagram/' },
      { id: 'lc-3', name: 'Contains Duplicate', url: 'https://leetcode.com/problems/contains-duplicate/' },
      { id: 'lc-4', name: 'Group Anagrams', url: 'https://leetcode.com/problems/group-anagrams/' },
      { id: 'lc-4b', name: 'Top K Frequent Elements', url: 'https://leetcode.com/problems/top-k-frequent-elements/' },
      { id: 'lc-4c', name: 'Product of Array Except Self', url: 'https://leetcode.com/problems/product-of-array-except-self/' }
    ]
  },
  {
    id: 'binary-search',
    title: 'Binary Search',
    questions: [
      { id: 'lc-5', name: 'Binary Search', url: 'https://leetcode.com/problems/binary-search/' },
      { id: 'lc-6', name: 'Search a 2D Matrix', url: 'https://leetcode.com/problems/search-a-2d-matrix/' },
      { id: 'lc-7', name: 'Find Minimum in Rotated Sorted Array', url: 'https://leetcode.com/problems/find-min-in-rotated-sorted-array/' },
      { id: 'lc-7b', name: 'Search in Rotated Sorted Array', url: 'https://leetcode.com/problems/search-in-rotated-sorted-array/' }
    ]
  },
  {
    id: 'sliding-window',
    title: 'Sliding Window & Two Pointers',
    questions: [
      { id: 'lc-8', name: 'Valid Palindrome', url: 'https://leetcode.com/problems/valid-palindrome/' },
      { id: 'lc-9', name: 'Two Sum II - Input Array Is Sorted', url: 'https://leetcode.com/problems/two-sum-ii-input-array-is-sorted/' },
      { id: 'lc-10', name: 'Best Time to Buy and Sell Stock', url: 'https://leetcode.com/problems/best-time-to-buy-and-sell-stock/' },
      { id: 'lc-11', name: 'Longest Substring Without Repeating Characters', url: 'https://leetcode.com/problems/longest-substring-without-repeating-characters/' },
      { id: 'lc-11b', name: 'Minimum Window Substring', url: 'https://leetcode.com/problems/minimum-window-substring/' }
    ]
  },
  {
    id: 'graphs',
    title: 'Graphs',
    questions: [
      { id: 'lc-12', name: 'Number of Islands', url: 'https://leetcode.com/problems/number-of-islands/' },
      { id: 'lc-13', name: 'Clone Graph', url: 'https://leetcode.com/problems/clone-graph/' },
      { id: 'lc-13b', name: 'Pacific Atlantic Water Flow', url: 'https://leetcode.com/problems/pacific-atlantic-water-flow/' }
    ]
  },
  {
    id: 'dp',
    title: 'Dynamic Programming',
    questions: [
      { id: 'lc-14', name: 'Climbing Stairs', url: 'https://leetcode.com/problems/climbing-stairs/' },
      { id: 'lc-15', name: 'Min Cost Climbing Stairs', url: 'https://leetcode.com/problems/min-cost-climbing-stairs/' },
      { id: 'lc-15b', name: 'Coin Change', url: 'https://leetcode.com/problems/coin-change/' }
    ]
  }
];

const codeforcesData = [
  {
    id: 'div2-a',
    title: 'Div. 2 A Problems',
    questions: [
      { id: 'cf-1', name: 'Watermelon', url: 'https://codeforces.com/problemset/problem/4/A' },
      { id: 'cf-2', name: 'Way Too Long Words', url: 'https://codeforces.com/problemset/problem/71/A' },
      { id: 'cf-2b', name: 'Team', url: 'https://codeforces.com/problemset/problem/231/A' }
    ]
  },
  {
    id: 'div2-b',
    title: 'Div. 2 B Problems',
    questions: [
      { id: 'cf-3', name: 'Queue at the School', url: 'https://codeforces.com/problemset/problem/266/B' },
      { id: 'cf-3b', name: 'Xenia and Ringroad', url: 'https://codeforces.com/problemset/problem/339/B' }
    ]
  }
];

// Helper to count total questions
const getTotalQuestionsCount = (data) => data.reduce((acc, topic) => acc + topic.questions.length, 0);

function Practice() {
>>>>>>> varun-changes
  const [activePlatform, setActivePlatform] = useState('leetcode');
  const [expandedTopics, setExpandedTopics] = useState({});
  const [isFocusMode, setIsFocusMode] = useState(false);
  const [showIntroAnimation, setShowIntroAnimation] = useState(true);
<<<<<<< HEAD
  const [completedQuestions, setCompletedQuestions] = useState({});
  const [isLoading, setIsLoading] = useState(true);
  const [showWhiteboard, setShowWhiteboard] = useState(false);

  // =========================
  // Dynamic Theme Detection
  // =========================
  const [isDark, setIsDark] = useState(() => {
    if (typeof window !== 'undefined') {
      const theme =
        document.documentElement.getAttribute('data-theme') || 'dark';
      return theme === 'dark';
    }
    return true;
  });

  useEffect(() => {
    const observer = new MutationObserver(() => {
      const theme = document.documentElement.getAttribute('data-theme');
      setIsDark(theme === 'dark');
    });

    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme'],
    });

    return () => observer.disconnect();
  }, []);

  // =========================
  // Theme Palette
  // =========================
  const pageBg = isDark ? '#050c08' : '#fff1f2';

  const cardBg = isDark
    ? 'rgba(10, 18, 14, 0.4)'
    : '#ffffff';

  const borderPalette = isDark
    ? 'rgba(255, 255, 255, 0.05)'
    : '#ffe4e6';

  const textPrimary = isDark
    ? '#ffffff'
    : '#0f172a';

  const textSecondary = isDark
    ? 'rgba(255, 255, 255, 0.65)'
    : '#475569';

  const accentColor = isDark
    ? '#10b981'
    : '#db2777';

  const totalLeetCode = getTotalQuestionsCount(leetcodeData);
  const totalCodeforces = getTotalQuestionsCount(codeforcesData);

  const completedLeetCodeCount = leetcodeData.reduce(
    (acc, topic) =>
      acc + topic.questions.filter(q => completedQuestions[q.id]).length,
    0
  );

  const completedCodeforcesCount = codeforcesData.reduce(
    (acc, topic) =>
      acc + topic.questions.filter(q => completedQuestions[q.id]).length,
    0
  );

  useEffect(() => {
    const fetchUserProgress = async () => {
      try {
        const response = await fetch(`${API_URL}progress`, {
          method: 'GET',
          credentials: 'include',
        });

        const result = await response.json();

        if (result.success && result.data) {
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

  useEffect(() => {
    const audio = new Audio('/sword.mp3');
    audio.volume = 0.4;

    audio.play().catch(err =>
      console.log("Audio autoplay prevented.", err)
    );

    const timer = setTimeout(
      () => setShowIntroAnimation(false),
      1200
    );
=======
  const [activeIframeUrl, setActiveIframeUrl] = useState(null);
  
  // Persistent check state
  const [completedQuestions, setCompletedQuestions] = useState(() => {
    const saved = localStorage.getItem('arena_completed_questions');
    return saved ? JSON.parse(saved) : {};
  });

  const totalLeetCode = getTotalQuestionsCount(leetcodeData);
  const totalCodeforces = getTotalQuestionsCount(codeforcesData);

  const completedLeetCodeCount = leetcodeData.reduce((acc, topic) => 
    acc + topic.questions.filter(q => completedQuestions[q.id]).length, 0
  );

  const completedCodeforcesCount = codeforcesData.reduce((acc, topic) => 
    acc + topic.questions.filter(q => completedQuestions[q.id]).length, 0
  );

  // Play entry audio and close introductory slash transition
  useEffect(() => {
    const audio = new Audio('/sword.mp3');
    audio.volume = 0.4;
    audio.play().catch(err => console.log("Audio autoplay prevented. Click required first.", err));

    const timer = setTimeout(() => {
      setShowIntroAnimation(false);
    }, 1200);
>>>>>>> varun-changes

    return () => clearTimeout(timer);
  }, []);

<<<<<<< HEAD
  useEffect(() => {
    const handleFullscreenChange = () =>
      setIsFocusMode(!!document.fullscreenElement);

    document.addEventListener(
      'fullscreenchange',
      handleFullscreenChange
    );

    return () =>
      document.removeEventListener(
        'fullscreenchange',
        handleFullscreenChange
      );
=======
  // Synchronize localStorage mutations
  useEffect(() => {
    localStorage.setItem('arena_completed_questions', JSON.stringify(completedQuestions));
  }, [completedQuestions]);

  useEffect(() => {
    const handleFullscreenChange = () => setIsFocusMode(!!document.fullscreenElement);
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', handleFullscreenChange);
>>>>>>> varun-changes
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

<<<<<<< HEAD
  const toggleQuestionCheck = async (e, id) => {
    e.stopPropagation();

    const platform = id.startsWith('lc-')
      ? 'leetcode'
      : 'codeforces';

    setCompletedQuestions(prev => ({
      ...prev,
      [id]: !prev[id]
    }));

    try {
      const response = await fetch(
        `${API_URL}progress/toggle`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          credentials: 'include',
          body: JSON.stringify({
            questionId: id,
            platform
          }),
        }
      );

      const result = await response.json();

      if (!result.success) {
        setCompletedQuestions(prev => ({
          ...prev,
          [id]: !prev[id]
        }));

        alert('Could not save your progress. Please try again!');
      }
    } catch (error) {
      console.error('Network error updating progress:', error);

      setCompletedQuestions(prev => ({
        ...prev,
        [id]: !prev[id]
      }));
    }
  };

  const toggleTopic = (id) => {
    setExpandedTopics(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
=======
  const toggleQuestionCheck = (id) => {
    setCompletedQuestions(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleTopic = (id) => {
    setExpandedTopics(prev => ({ ...prev, [id]: !prev[id] }));
>>>>>>> varun-changes
  };

  const handleBackNavigation = () => {
    const audio = new Audio('/sword.mp3');
    audio.volume = 0.3;
<<<<<<< HEAD

    audio.play().catch(() => {});

    window.history.back();
  };

  const handleQuestionClick = (quest) => {
    navigate(`/solve/${encodeURIComponent(quest.id)}`);
  };

  const openQuestion = (e, url) => {
    e.stopPropagation();

    window.open(
      url,
      '_blank',
      'noopener,noreferrer'
    );
  };

  const getDifficultyColor = (difficulty) => {
    switch (difficulty?.toLowerCase()) {
      case 'easy':
        return 'text-emerald-500 bg-emerald-500/10';

      case 'medium':
        return 'text-amber-500 bg-amber-500/10';

      case 'hard':
        return 'text-rose-500 bg-rose-500/10';

      default:
        return 'text-gray-400 bg-gray-500/10';
    }
  };

  const ProgressCircle = ({
    completed,
    total,
    label,
    color
  }) => {
    const radius = 38;
    const circumference = 2 * Math.PI * radius;

    const strokeDashoffset =
      circumference -
      (total > 0 ? completed / total : 0) *
        circumference;

    return (
      <div
        className="flex items-center gap-5 border p-5 rounded-2xl backdrop-blur-sm"
        style={{
          backgroundColor: cardBg,
          borderColor: borderPalette,
        }}
      >
        <div className="relative w-24 h-24 flex items-center justify-center">
          <svg className="w-full h-full transform -rotate-90">
            <circle
              cx="48"
              cy="48"
              r={radius}
              stroke="rgba(255,255,255,0.05)"
              strokeWidth="7"
              fill="transparent"
            />

            <motion.circle
              cx="48"
              cy="48"
              r={radius}
              stroke={color}
              strokeWidth="7"
              fill="transparent"
              strokeDasharray={circumference}
              initial={{
                strokeDashoffset: circumference
              }}
              animate={{ strokeDashoffset }}
              transition={{
                duration: 0.8,
                ease: "easeOut"
              }}
              strokeLinecap="round"
            />
          </svg>

          <span
            className="absolute text-sm font-extrabold tracking-tighter"
            style={{ color: textPrimary }}
          >
            {completed}/{total}
          </span>
        </div>

        <div>
          <p
            className="text-[10px] font-bold uppercase tracking-widest"
            style={{ color: textSecondary }}
          >
            Platform
          </p>

          <h4
            className="text-base font-black tracking-wide"
            style={{ color: textPrimary }}
          >
            {label}
          </h4>
=======
    audio.play().catch(() => {});
    window.history.back();
  };

  // Circular SVG Ring Progress Element Component - Slightly scaled up sizes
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
            />
          </svg>
          <span className="absolute text-sm font-extrabold tracking-tighter">
            {completed}/{total}
          </span>
        </div>
        <div>
          <p className="text-[10px] font-bold uppercase tracking-widest opacity-60">Platform</p>
          <h4 className="text-base font-black tracking-wide">{label}</h4>
>>>>>>> varun-changes
        </div>
      </div>
    );
  };

<<<<<<< HEAD
  const currentData =
    activePlatform === 'leetcode'
      ? leetcodeData
      : codeforcesData;

  return (
    <>
      <AnimatePresence>
        {showIntroAnimation && (
          <motion.div
=======
  const currentData = activePlatform === 'leetcode' ? leetcodeData : codeforcesData;

  return (
    <>
      {/* Cinematic Sword Slash Opener */}
      <AnimatePresence>
        {showIntroAnimation && (
          <motion.div 
>>>>>>> varun-changes
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 z-[999] flex items-center justify-center bg-[#050d0a] overflow-hidden pointer-events-none"
          >
<<<<<<< HEAD
            <motion.div
              initial={{ x: '-100%', y: '-100%' }}
              animate={{ x: '100%', y: '100%' }}
              transition={{
                duration: 0.6,
                ease: "easeInOut"
              }}
              className="absolute w-[200%] h-2 bg-gradient-to-r from-transparent via-white to-transparent transform rotate-45 opacity-80 shadow-[0_0_20px_#fff]"
            />

            <motion.h1
              initial={{
                scale: 0.8,
                opacity: 0
              }}
              animate={{
                scale: 1,
                opacity: 0.9
              }}
              transition={{
                delay: 0.2,
                duration: 0.4
              }}
              className="text-3xl font-black uppercase tracking-[0.4em] text-white flex items-center gap-3"
            >
              <Shield
                size={32}
                style={{ color: accentColor }}
              />

              ENTER THE ARENA
=======
            {/* Visual slash representation lines crossing */}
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
>>>>>>> varun-changes
            </motion.h1>
          </motion.div>
        )}
      </AnimatePresence>

<<<<<<< HEAD
      <div
        className={`relative min-h-screen w-full transition-all duration-300 ${
          isFocusMode
            ? 'p-8 sm:p-16 z-[100] fixed inset-0 overflow-y-auto'
            :  'pt-28 pb-24 px-6 sm:px-12 lg:px-16'
        }`}
        style={{
          backgroundColor: pageBg,
          color: textPrimary,
        }}
      >
        <div
          className="absolute inset-0 pointer-events-none overflow-hidden select-none z-0 transition-all duration-300"
          style={{
            background: isDark
              ? 'radial-gradient(circle at top left, rgba(16, 185, 129, 0.08), transparent 50%)'
              : 'radial-gradient(circle at top left, rgba(244, 63, 94, 0.12), transparent 50%)',
          }}
        />

        <div className="relative z-10 w-full max-w-7xl mx-auto flex flex-col gap-10">

=======
      {/* Embedded Platform Modal Frame */}
      <AnimatePresence>
        {activeIframeUrl && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[150] bg-black/80 backdrop-blur-md flex flex-col p-4 md:p-8"
          >
            <div className="flex justify-between items-center mb-4 max-w-7xl w-full mx-auto">
              <span className="text-xs font-bold tracking-widest uppercase opacity-60 flex items-center gap-2">
                <Code size={14} className="text-[var(--accent-color,#10b981)]" /> Embedded Problem Arena
              </span>
              <button 
                onClick={() => setActiveIframeUrl(null)}
                className="flex items-center gap-2 px-3 py-1.5 bg-white/5 hover:bg-white/10 rounded-lg text-xs font-bold tracking-wider uppercase transition border border-white/10"
              >
                <X size={14} /> Close Frame
              </button>
            </div>
            <div className="flex-grow w-full max-w-7xl mx-auto rounded-2xl overflow-hidden border border-white/10 bg-[#050d0a]">
              <iframe 
                src={activeIframeUrl} 
                title="Embedded Problem Platform"
                className="w-full h-full border-0"
                sandbox="allow-scripts allow-same-origin allow-forms"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div 
        className={`min-h-screen w-full transition-all duration-300 ${
          isFocusMode ? 'p-8 sm:p-16 z-[100] fixed inset-0 overflow-y-auto' : 'pt-6 pb-24 px-4 sm:px-8'
        }`}
        style={{ 
          backgroundColor: 'var(--bg-color, #0b1a14)', 
          color: 'var(--text-main, #f8faf9)' 
        }}
      >
        <div className="w-full max-w-7xl mx-auto flex flex-col gap-10">
          
          {/* Back Button Row - Fixed flush to the top edge */}
>>>>>>> varun-changes
          {!isFocusMode && (
            <div className="flex justify-start">
              <button
                type="button"
                onClick={handleBackNavigation}
<<<<<<< HEAD
                className="flex items-center gap-2.5 px-5 py-3 text-sm font-bold uppercase tracking-wider rounded-xl transition-all border active:scale-95 backdrop-blur-sm"
                style={{
                  backgroundColor: isDark
                    ? 'rgba(255,255,255,0.03)'
                    : '#ffffff',
                  borderColor: borderPalette,
                  color: textPrimary,
                }}
              >
                <ArrowLeft
                  size={16}
                  style={{ color: accentColor }}
                />

                Back
=======
                className="flex items-center gap-2.5 px-5 py-2.5 bg-white/[0.03] hover:bg-white/[0.08] text-sm font-bold uppercase tracking-wider rounded-xl transition-all border border-white/15 active:scale-95 text-opacity-90"
              >
                <ArrowLeft size={16} className="text-[var(--accent-color,#10b981)]" /> Back
>>>>>>> varun-changes
              </button>
            </div>
          )}

<<<<<<< HEAD
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">

            <div className="md:col-span-1 flex flex-col gap-5">

              <div>
                <h1
                  className="text-4xl sm:text-5xl font-black tracking-tight uppercase"
                  style={{ color: textPrimary }}
                >
                  Practice Dashboard
                </h1>

                <p
                  className="text-sm mt-3 uppercase tracking-wider"
                  style={{ color: textSecondary }}
                >
                  Complete 300-question DSA roadmap across 20 interview patterns.
                </p>
              </div>

              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={toggleFocusMode}
                  className="w-max flex items-center gap-2 px-5 py-3 rounded-full border text-xs font-extrabold tracking-wider uppercase transition active:scale-95"
                  style={{
                    borderColor: borderPalette,
                    backgroundColor: isFocusMode
                      ? accentColor
                      : isDark
                      ? 'rgba(255,255,255,0.02)'
                      : '#ffffff',
                    color: isFocusMode
                      ? '#fff'
                      : accentColor,
                  }}
                >
                  {isFocusMode
                    ? <Minimize2 size={16} />
                    : <Maximize2 size={16} />
                  }
                  {isFocusMode ? 'Exit Focus' : 'Focus Mode'}
                </button>

                <button
                  type="button"
                  onClick={() => setShowWhiteboard(!showWhiteboard)}
                  className="w-max flex items-center gap-2 px-5 py-3 rounded-full border text-xs font-extrabold tracking-wider uppercase transition active:scale-95"
                  style={{
                    borderColor: borderPalette,
                    backgroundColor: showWhiteboard
                      ? accentColor
                      : isDark
                      ? 'rgba(255,255,255,0.02)'
                      : '#ffffff',
                    color: showWhiteboard
                      ? '#fff'
                      : accentColor,
                  }}
                >
                  <Pencil size={16} />
                  {showWhiteboard ? 'Hide Board' : 'Whiteboard'}
                </button>
              </div>
            </div>

            <div className="md:col-span-2 flex flex-wrap gap-5 items-center justify-start md:justify-end">
              <ProgressCircle
                completed={completedLeetCodeCount}
                total={totalLeetCode}
                label="LeetCode"
                color="#ffa116"
              />

              <ProgressCircle
                completed={completedCodeforcesCount}
                total={totalCodeforces}
                label="Codeforces"
                color="#3182ce"
              />
            </div>
          </div>

          {showWhiteboard && (
            <div className="w-full h-[600px] rounded-2xl border overflow-hidden shadow-2xl">
              <iframe
                src="https://excalidraw.com/"
                title="Whiteboard"
                className="w-full h-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              />
            </div>
          )}

          <div
            className="flex gap-5 p-2 rounded-2xl border max-w-sm backdrop-blur-sm"
            style={{
              borderColor: borderPalette,
              backgroundColor: cardBg,
            }}
          >
            <button
              onClick={() => setActivePlatform('leetcode')}
              className="flex-1 flex items-center justify-center gap-2.5 py-3 text-sm font-black tracking-wider uppercase rounded-xl transition-all"
              style={{
                backgroundColor:
                  activePlatform === 'leetcode'
                    ? accentColor
                    : 'transparent',
                color:
                  activePlatform === 'leetcode'
                    ? '#fff'
                    : textPrimary,
              }}
            >
              <Layers size={16} />
              DSA 300
            </button>

            <button
              onClick={() => setActivePlatform('codeforces')}
              className="flex-1 flex items-center justify-center gap-2.5 py-3 text-sm font-black tracking-wider uppercase rounded-xl transition-all"
              style={{
                backgroundColor:
                  activePlatform === 'codeforces'
                    ? accentColor
                    : 'transparent',
                color:
                  activePlatform === 'codeforces'
                    ? '#fff'
                    : textPrimary,
              }}
            >
              <Code size={16} />
              Codeforces
            </button>
          </div>

          {isLoading ? (
            <div
              className="text-center py-10 uppercase text-xs font-bold tracking-widest animate-pulse"
              style={{ color: textSecondary }}
            >
              Syncing Arena Progress...
            </div>
          ) : (
            <div className="flex flex-col gap-5">
              {currentData.map((topic) => {
                const isOpen = !!expandedTopics[topic.id];
                return (
                  <div
                    key={topic.id}
                    className="rounded-2xl border overflow-hidden transition-all duration-200 backdrop-blur-sm"
                    style={{
                      borderColor: borderPalette,
                      backgroundColor: cardBg,
                    }}
                  >
                    <button
                      onClick={() => toggleTopic(topic.id)}
                      className="w-full flex items-center justify-between p-6 text-left transition"
                    >
                      <span className="min-w-0">
                        <span
                          className="block font-extrabold text-lg sm:text-xl tracking-wide"
                          style={{ color: textPrimary }}
                        >
                          {topic.title}
                        </span>
                        <span
                          className="mt-1 block text-xs font-semibold tracking-wide"
                          style={{ color: textSecondary }}
                        >
                          {topic.pattern || 'Core problem-solving pattern'} · {topic.questions.length} questions
                        </span>
                      </span>
                      <div
                        className="p-1"
                        style={{ color: accentColor }}
                      >
                        {isOpen
                          ? <ChevronDown size={22} />
                          : <ChevronRight size={22} />
                        }
                      </div>
                    </button>

                    {isOpen && (
                      <div
                        className="border-t px-5 flex flex-col divide-y"
                        style={{
                          borderColor: borderPalette,
                          backgroundColor: isDark
                            ? 'rgba(0,0,0,0.15)'
                            : '#fff7f9',
                        }}
                      >
                        {topic.questions.map((quest) => {
                          const isChecked = !!completedQuestions[quest.id];
                          return (
                            <div
                              key={quest.id}
                              className="flex items-center justify-between py-4 px-3 group transition-all"
                            >
                              <div className="flex items-center gap-5">
                                <button
                                  type="button"
                                  onClick={(e) => toggleQuestionCheck(e, quest.id)}
                                  className="transition-all active:scale-90 shrink-0"
                                  style={{
                                    color: isChecked
                                      ? accentColor
                                      : textPrimary
                                  }}
                                  title="Mark as complete"
                                >
                                  <CheckCircle
                                    size={22}
                                    fill={
                                      isChecked
                                        ? `${accentColor}30`
                                        : "transparent"
                                    }
                                  />
                                </button>
                                <button
                                  type="button"
                                  onClick={() => handleQuestionClick(quest)}
                                  className={`text-base font-medium text-left transition-all hover:underline underline-offset-2 ${
                                    isChecked
                                      ? 'line-through opacity-40'
                                      : 'opacity-80 hover:opacity-100'
                                  }`}
                                  style={{ color: textPrimary }}
                                >
                                  {quest.name}
                                </button>
                              </div>
                              <div className="flex items-center gap-4">
                                <span
                                  className={`text-[10px] uppercase tracking-widest font-bold px-2.5 py-1 rounded-md ${getDifficultyColor(quest.difficulty)}`}
                                >
                                  {quest.difficulty || 'N/A'}
                                </span>
                                <button
                                  type="button"
                                  onClick={(e) => openQuestion(e, quest.url)}
                                  className="opacity-20 group-hover:opacity-100 p-2 hover:bg-white/5 rounded-md transition-all"
                                  style={{ color: accentColor }}
                                >
                                  <ExternalLink size={16} />
                                </button>
                              </div>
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
=======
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
                  onError={(e) => {
                    e.target.style.display = 'none';
                  }}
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
                                    : 'var(--text-main, #000000)'
                                }}
                              >
                                <CheckCircle size={22} fill={isChecked ? "rgba(16, 185, 129, 0.2)" : "transparent"} />
                              </button>
                              
                              {/* Question Inline Tab Handler */}
                              <button
                                type="button"
                                onClick={() => {
                                  if (quest.url.includes('codeforces.com')) {
                                    window.open(quest.url, '_blank', 'noopener,noreferrer');
                                  } else {
                                    setActiveIframeUrl(quest.url);
                                  }
                                }}
                                className={`text-base font-semibold text-left transition-all group-hover:translate-x-0.5 ${isChecked ? 'line-through opacity-40' : 'opacity-80 group-hover:opacity-100'}`}
                                style={{ color: 'var(--text-main, #f8faf9)' }}
                              >
                                <span className="group-hover:text-[var(--accent-color,#10b981)] transition-colors">
                                  {quest.name}
                                </span>
                              </button>
                            </div>

                            <button 
                              type="button"
                              onClick={() => setActiveIframeUrl(quest.url)}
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

>>>>>>> varun-changes
        </div>
      </div>
    </>
  );
}

export default Practice;
<<<<<<< HEAD
=======

>>>>>>> varun-changes
