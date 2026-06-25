import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Editor from '@monaco-editor/react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft, CheckCircle2, ChevronLeft, ChevronRight, Code2, ExternalLink,
  FileText, FlaskConical, Gauge, IndianRupee, Loader2, LockKeyhole, Maximize2, Minimize2, Moon,
  PanelLeftClose, PanelLeftOpen, Play, RotateCcw, Sun, Terminal, XCircle,
} from 'lucide-react';
import leetcodeData from '../data/leetcode';
import codeforcesData from '../data/codeforces';

const API_URL =
  window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1'
    ? 'http://localhost:5000/api/'
    : 'https://coderizzengineers12.onrender.com/api/';

const LANGUAGES = [
  { label: 'Python', value: 'python', monaco: 'python', stub: 'def solve(input_text):\n    # Return your answer\n    return input_text\n' },
  { label: 'JavaScript', value: 'javascript', monaco: 'javascript', stub: 'function solve(input) {\n    // Return your answer\n    return input;\n}\n' },
  { label: 'C++', value: 'cpp', monaco: 'cpp', stub: 'string solve(const string& input) {\n    // Return your answer\n    return input;\n}\n' },
  { label: 'Java', value: 'java', monaco: 'java', stub: '    static String solve(String input) {\n        // Return your answer\n        return input;\n    }\n' },
];

const QUESTIONS = [
  ...leetcodeData.flatMap((topic) => topic.questions.map((question) => ({
    ...question, platform: 'leetcode', topicTitle: topic.title,
  }))),
  ...codeforcesData.flatMap((topic) => topic.questions.map((question) => ({
    ...question, platform: 'codeforces', topicTitle: topic.title,
  }))),
];

const difficultyClasses = {
  easy: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
  medium: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
  hard: 'bg-rose-500/10 text-rose-400 border-rose-500/20',
};

const statusConfig = {
  accepted: { label: 'Accepted', icon: CheckCircle2, className: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20' },
  failed: { label: 'Wrong Answer', icon: XCircle, className: 'text-amber-400 bg-amber-500/10 border-amber-500/20' },
  error: { label: 'Error', icon: XCircle, className: 'text-rose-400 bg-rose-500/10 border-rose-500/20' },
  ran: { label: 'Executed', icon: CheckCircle2, className: 'text-sky-400 bg-sky-500/10 border-sky-500/20' },
};

function ProblemPanel({ question, dark }) {
  const [html, setHtml] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (question.platform === 'codeforces') {
      setLoading(false);
      return undefined;
    }

    const controller = new AbortController();
    setLoading(true);
    setError('');
    fetch(`${API_URL}problems/details?url=${encodeURIComponent(question.url)}`, { signal: controller.signal })
      .then(async (response) => {
        const data = await response.json();
        if (!response.ok || !data.success) throw new Error(data.message || 'Unable to load statement');
        setHtml(data.html);
      })
      .catch((requestError) => {
        if (requestError.name !== 'AbortError') setError(requestError.message);
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });
    return () => controller.abort();
  }, [question.platform, question.url]);

  const themedHtml = useMemo(() => {
    if (!html) return html;
    const themeStyles = dark
      ? `
        :root { color-scheme: dark !important; }
        html, body { background: #111318 !important; color: #cbd5e1 !important; }
        h1, h2, h3, h4, h5, h6, strong, b { color: #f1f5f9 !important; }
        p, li, span, div, section, article, label { color: #cbd5e1 !important; }
        code, pre, input, textarea {
          background: #0c0e12 !important;
          border-color: rgba(255,255,255,.08) !important;
          color: #e2e8f0 !important;
        }
        a { color: #a78bfa !important; }
      `
      : `
        :root { color-scheme: light !important; }
        html, body { background: #ffffff !important; color: #334155 !important; }
        h1, h2, h3, h4, h5, h6, strong, b { color: #0f172a !important; }
        p, li, span, div, section, article, label { color: #334155 !important; }
        code, pre { background: #f8fafc !important; border-color: #e2e8f0 !important; color: #334155 !important; }
        input, textarea { background: #ffffff !important; color: #334155 !important; }
        a { color: #7c3aed !important; }
      `;

    return html.replace('</head>', `<style>${themeStyles}</style></head>`);
  }, [dark, html]);

  return (
    <section className={`flex h-full min-h-0 flex-col ${dark ? 'bg-[#111318]' : 'bg-white'}`}>
      <div className={`shrink-0 border-b px-5 py-4 ${dark ? 'border-white/5' : 'border-slate-200'}`}>
        <div className="flex items-start gap-3">
          <div className="min-w-0 flex-1">
            <p className={`mb-1 text-[10px] font-bold uppercase tracking-[0.18em] ${dark ? 'text-slate-500' : 'text-slate-400'}`}>
              {question.topicTitle || 'Problem solving'}
            </p>
            <h1 className="truncate text-base font-semibold">{question.name}</h1>
          </div>
          <span className={`rounded-md border px-2 py-1 text-[10px] font-bold uppercase ${difficultyClasses[question.difficulty?.toLowerCase()] || 'border-slate-500/20 text-slate-400'}`}>
            {question.difficulty || 'Practice'}
          </span>
        </div>
        <div className="mt-4 flex items-center gap-4 text-xs">
          <span className="flex items-center gap-1.5 text-violet-400"><FileText size={13} /> Description</span>
          <a href={question.url} target="_blank" rel="noreferrer" className={`ml-auto flex items-center gap-1.5 ${dark ? 'text-slate-500 hover:text-slate-200' : 'text-slate-400 hover:text-slate-700'}`}>
            Original <ExternalLink size={12} />
          </a>
        </div>
      </div>
      <div className="min-h-0 flex-1">
        {loading && <div className="flex h-full items-center justify-center gap-2 text-xs text-slate-500"><Loader2 size={15} className="animate-spin" /> Loading problem...</div>}
        {!loading && error && (
          <div className="flex h-full flex-col items-center justify-center gap-3 p-8 text-center text-sm text-slate-500">
            <FileText size={28} />
            <p>{error}</p>
            <p>{question.description}</p>
          </div>
        )}
        {!loading && html && (
          <iframe
            key={`${question.id}-${dark ? 'dark' : 'light'}`}
            title={`${question.name} statement`}
            srcDoc={themedHtml}
            sandbox=""
            className={`h-full w-full border-0 ${dark ? 'bg-[#111318]' : 'bg-white'}`}
          />
        )}
      </div>
    </section>
  );
}

function ResultsPanel({
  activeTab, setActiveTab, input, setInput, expected, setExpected,
  output, status, running, runtime, memory, dark,
}) {
  const tabs = [
    { id: 'tests', label: 'Test Results', icon: FlaskConical },
    { id: 'console', label: 'Console', icon: Terminal },
    { id: 'stats', label: 'Runtime Statistics', icon: Gauge },
  ];
  const statusInfo = statusConfig[status];
  const StatusIcon = statusInfo?.icon;

  return (
    <section className={`flex h-full min-h-0 flex-col ${dark ? 'bg-[#111318]' : 'bg-white'}`}>
      <div className={`flex h-10 shrink-0 items-center border-b px-2 ${dark ? 'border-white/5' : 'border-slate-200'}`}>
        {tabs.map(({ id, label, icon: Icon }) => (
          <button key={id} onClick={() => setActiveTab(id)}
            className={`relative flex h-full items-center gap-1.5 px-3 text-[11px] font-medium transition-colors ${activeTab === id ? 'text-violet-400' : 'text-slate-500 hover:text-slate-300'}`}>
            <Icon size={12} /> {label}
            {activeTab === id && <motion.span layoutId="result-tab" className="absolute inset-x-2 bottom-0 h-0.5 bg-violet-500" />}
          </button>
        ))}
        {statusInfo && !running && (
          <span className={`ml-auto mr-2 flex items-center gap-1.5 rounded-md border px-2 py-1 text-[10px] font-bold uppercase ${statusInfo.className}`}>
            <StatusIcon size={11} /> {statusInfo.label}
          </span>
        )}
        {running && <span className="ml-auto mr-3 flex items-center gap-1.5 text-[10px] font-bold uppercase text-amber-400"><Loader2 size={11} className="animate-spin" /> Running</span>}
      </div>
      <div className="min-h-0 flex-1 overflow-auto p-3">
        <AnimatePresence mode="wait">
          <motion.div key={activeTab} initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="h-full">
            {activeTab === 'tests' && (
              <div className="grid h-full grid-cols-2 gap-3 max-sm:grid-cols-1">
                <label className="flex min-h-0 flex-col gap-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-500">
                  Test input
                  <textarea value={input} onChange={(event) => setInput(event.target.value)} placeholder="Input passed to solve(input)"
                    className={`min-h-[70px] flex-1 resize-none rounded-md border p-2.5 font-mono text-xs outline-none focus:border-violet-500 ${dark ? 'border-white/10 bg-[#0c0e12] text-slate-200' : 'border-slate-200 bg-slate-50 text-slate-700'}`} />
                </label>
                <label className="flex min-h-0 flex-col gap-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-500">
                  Expected output
                  <textarea value={expected} onChange={(event) => setExpected(event.target.value)} placeholder="Required to validate Accepted"
                    className={`min-h-[70px] flex-1 resize-none rounded-md border p-2.5 font-mono text-xs outline-none focus:border-violet-500 ${dark ? 'border-white/10 bg-[#0c0e12] text-slate-200' : 'border-slate-200 bg-slate-50 text-slate-700'}`} />
                </label>
              </div>
            )}
            {activeTab === 'console' && (
              <pre className={`h-full whitespace-pre-wrap rounded-md border p-3 font-mono text-xs leading-relaxed ${dark ? 'border-white/5 bg-[#0c0e12] text-slate-300' : 'border-slate-200 bg-slate-50 text-slate-700'}`}>
                {running ? 'Executing solution...' : output || 'Run code to view compiler output.'}
              </pre>
            )}
            {activeTab === 'stats' && (
              <div className="grid grid-cols-2 gap-3">
                {[['Runtime', runtime ? `${runtime}s` : '--'], ['Memory', memory ? `${memory} KB` : '--']].map(([label, value]) => (
                  <div key={label} className={`rounded-lg border p-4 ${dark ? 'border-white/5 bg-white/[0.02]' : 'border-slate-200 bg-slate-50'}`}>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500">{label}</p>
                    <p className="mt-2 text-xl font-semibold">{value}</p>
                  </div>
                ))}
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}

export default function SolvePage() {
  const questionId = decodeURIComponent(window.location.pathname.match(/\/solve\/(.+)/)?.[1] || '');
  const questionIndex = QUESTIONS.findIndex((item) => item.id === questionId);
  const question = QUESTIONS[questionIndex];
  const [language, setLanguage] = useState(LANGUAGES[0]);
  const [code, setCode] = useState(LANGUAGES[0].stub);
  const [dark, setDark] = useState(true);
  const [problemWidth, setProblemWidth] = useState(38);
  const [resultsHeight, setResultsHeight] = useState(31);
  const [problemOpen, setProblemOpen] = useState(true);
  const [proMode, setProMode] = useState(false);
  const [activeTab, setActiveTab] = useState('tests');
  const [input, setInput] = useState('');
  const [expected, setExpected] = useState('');
  const [output, setOutput] = useState('');
  const [status, setStatus] = useState(null);
  const [runtime, setRuntime] = useState(null);
  const [memory, setMemory] = useState(null);
  const [running, setRunning] = useState(false);
  const dragRef = useRef(false);

  const goToQuestion = (index) => {
    if (QUESTIONS[index]) window.location.href = `/solve/${QUESTIONS[index].id}`;
  };

  const runCode = useCallback(async () => {
    if (running) return;
    setRunning(true);
    setStatus(null);
    setActiveTab('console');
    try {
      const response = await fetch(`${API_URL}execute`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ code, language: language.value, stdin: input, expectedOutput: expected, functionOnly: true }),
      });
      const data = await response.json();
      setRuntime(data.time || null);
      setMemory(data.memory || null);
      if (!data.success) {
        setStatus('error');
        setOutput(data.stderr || data.error || 'Execution failed.');
      } else if (data.accepted) {
        setStatus('accepted');
        setOutput(`Accepted\n\n${data.stdout || ''}`);
      } else if (data.checked) {
        setStatus('failed');
        setOutput(`Wrong Answer\n\nYour output:\n${data.stdout || '(empty)'}\n\nExpected:\n${data.expectedOutput}`);
      } else {
        setStatus('ran');
        setOutput(data.stdout || 'Program finished with no output.');
      }
    } catch (error) {
      setStatus('error');
      setOutput(`Network error: ${error.message}`);
    } finally {
      setRunning(false);
    }
  }, [code, expected, input, language.value, running]);

  useEffect(() => {
    const handler = (event) => {
      if ((event.ctrlKey || event.metaKey) && event.key === 'Enter') {
        event.preventDefault();
        runCode();
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [runCode]);

  const startHorizontalResize = (event) => {
    event.preventDefault();
    dragRef.current = true;
    const move = (moveEvent) => setProblemWidth(Math.min(65, Math.max(20, (moveEvent.clientX / window.innerWidth) * 100)));
    const stop = () => {
      dragRef.current = false;
      window.removeEventListener('mousemove', move);
      window.removeEventListener('mouseup', stop);
    };
    window.addEventListener('mousemove', move);
    window.addEventListener('mouseup', stop);
  };

  const startVerticalResize = (event) => {
    event.preventDefault();
    dragRef.current = true;
    const move = (moveEvent) => setResultsHeight(Math.min(65, Math.max(18, ((window.innerHeight - moveEvent.clientY) / window.innerHeight) * 100)));
    const stop = () => {
      dragRef.current = false;
      window.removeEventListener('mousemove', move);
      window.removeEventListener('mouseup', stop);
    };
    window.addEventListener('mousemove', move);
    window.addEventListener('mouseup', stop);
  };

  const shell = dark ? 'bg-[#090b0f] text-slate-200' : 'bg-slate-100 text-slate-900';
  const border = dark ? 'border-white/5' : 'border-slate-200';
  const button = dark ? 'border-white/10 bg-white/[0.03] hover:bg-white/[0.07]' : 'border-slate-200 bg-white hover:bg-slate-50';

  if (!question) return <div className={`flex h-screen items-center justify-center ${shell}`}>Problem not found.</div>;

  if (question.platform === 'codeforces') {
    return (
      <div className={`relative flex h-screen flex-col overflow-hidden ${shell}`}>
        <header className={`flex h-12 shrink-0 items-center gap-2 border-b px-2 ${border} ${dark ? 'bg-[#111318]' : 'bg-white'}`}>
          <button onClick={() => window.history.back()} className={`rounded-md border p-2 ${button}`} title="Back"><ArrowLeft size={14} /></button>
          <span className="min-w-0 flex-1 truncate px-2 text-xs font-semibold">{question.name}</span>
          <button onClick={() => setDark((value) => !value)} className={`rounded-md border p-2 ${button}`} title="Toggle theme">
            {dark ? <Sun size={14} /> : <Moon size={14} />}
          </button>
        </header>

        <div className={`flex min-h-0 flex-1 items-center justify-center p-6 ${dark ? 'bg-[#090b0f]' : 'bg-slate-100'}`}>
          <div className={`rounded-xl border px-6 py-5 text-center ${dark ? 'border-white/5 bg-white/[0.02] text-slate-500' : 'border-slate-200 bg-white text-slate-400'}`}>
            <LockKeyhole size={24} className="mx-auto mb-3" />
            <p className="text-sm font-medium">Codeforces workspace requires premium access</p>
          </div>
        </div>

        <div className="absolute inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm">
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            className={`w-full max-w-md rounded-2xl border p-6 text-center shadow-2xl ${dark ? 'border-white/10 bg-[#15181e]' : 'border-slate-200 bg-white'}`}
          >
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-violet-500/10 text-violet-400">
              <LockKeyhole size={22} />
            </div>
            <p className="mt-4 text-[10px] font-bold uppercase tracking-[0.2em] text-violet-400">Codeforces Premium Access</p>
            <h1 className="mt-2 text-xl font-semibold">{question.name}</h1>
            <p className={`mt-3 text-sm leading-6 ${dark ? 'text-slate-400' : 'text-slate-600'}`}>
              Running Codeforces problems and code evaluation on external servers creates significant infrastructure costs for CodeRizz Engineers.
            </p>

            <div className={`my-5 rounded-xl border px-4 py-4 ${dark ? 'border-white/5 bg-black/20' : 'border-slate-200 bg-slate-50'}`}>
              <div className="flex items-center justify-center gap-1 text-3xl font-bold">
                <IndianRupee size={24} />7,500
              </div>
              <p className="mt-1 text-[11px] text-slate-500">Pay once and enjoy the Codeforces rounds</p>
            </div>

            <button type="button" onClick={() => window.alert('Razorpay payment link will be added soon.')}
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-violet-500 px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-violet-400">
              <IndianRupee size={15} /> Pay ₹7,500
            </button>
            <a href={question.url} target="_blank" rel="noreferrer"
              className={`mt-3 flex w-full items-center justify-center gap-2 rounded-lg border px-4 py-3 text-sm font-semibold transition-colors ${dark ? 'border-white/10 hover:bg-white/5' : 'border-slate-200 bg-white hover:bg-slate-100'}`}>
              Solve directly on Codeforces <ExternalLink size={14} />
            </a>
            <button type="button" onClick={() => window.history.back()} className="mt-4 text-xs text-slate-500 hover:text-slate-300">
              Return to problem list
            </button>
          </motion.div>
        </div>
      </div>
    );
  }

  return (
    <div className={`flex h-screen flex-col overflow-hidden ${shell}`} style={{ userSelect: dragRef.current ? 'none' : 'auto' }}>
      <style>{`
        @media (max-width: 820px) {
          .solve-workspace { flex-direction: column; }
          .solve-problem-pane {
            width: 100% !important;
            height: 42% !important;
            border-right: 0 !important;
            border-bottom: 1px solid rgba(148, 163, 184, .18);
          }
          .solve-horizontal-splitter { display: none; }
        }
      `}</style>
      <header className={`flex h-12 shrink-0 items-center gap-2 border-b px-2 ${border} ${dark ? 'bg-[#111318]' : 'bg-white'}`}>
        <button onClick={() => window.history.back()} className={`rounded-md border p-2 ${button}`} title="Back"><ArrowLeft size={14} /></button>
        <div className="flex items-center">
          <button disabled={questionIndex <= 0} onClick={() => goToQuestion(questionIndex - 1)} className={`rounded-l-md border p-2 disabled:opacity-25 ${button}`} title="Previous problem"><ChevronLeft size={14} /></button>
          <button disabled={questionIndex >= QUESTIONS.length - 1} onClick={() => goToQuestion(questionIndex + 1)} className={`rounded-r-md border border-l-0 p-2 disabled:opacity-25 ${button}`} title="Next problem"><ChevronRight size={14} /></button>
        </div>
        <span className="min-w-0 flex-1 truncate px-2 text-xs font-semibold">{question.name}</span>
        <button onClick={() => setProblemOpen((value) => !value)} className={`rounded-md border p-2 ${button}`} title="Toggle problem panel">
          {problemOpen ? <PanelLeftClose size={14} /> : <PanelLeftOpen size={14} />}
        </button>
        <button onClick={() => setProMode((value) => !value)} className={`rounded-md border p-2 ${button}`} title="Toggle pro mode">
          {proMode ? <Minimize2 size={14} /> : <Maximize2 size={14} />}
        </button>
        <button onClick={() => setDark((value) => !value)} className={`rounded-md border p-2 ${button}`} title="Toggle theme">
          {dark ? <Sun size={14} /> : <Moon size={14} />}
        </button>
        <button onClick={runCode} disabled={running} className="flex items-center gap-1.5 rounded-md border border-violet-500/30 bg-violet-500/10 px-3 py-2 text-[11px] font-semibold text-violet-400 hover:bg-violet-500/20 disabled:opacity-50">
          {running ? <Loader2 size={12} className="animate-spin" /> : <Play size={12} fill="currentColor" />} Run Code
        </button>
        <button onClick={runCode} disabled={running || !expected.trim()} title={expected.trim() ? 'Submit against expected output (Ctrl+Enter)' : 'Add expected output before submitting'}
          className="flex items-center gap-1.5 rounded-md bg-emerald-500 px-3 py-2 text-[11px] font-semibold text-[#07120d] hover:bg-emerald-400 disabled:cursor-not-allowed disabled:opacity-35">
          <CheckCircle2 size={12} /> Submit
          <kbd className="ml-1 hidden text-[9px] opacity-60 sm:inline">Ctrl Enter</kbd>
        </button>
      </header>

      <main className="solve-workspace flex min-h-0 flex-1">
        <AnimatePresence initial={false}>
          {problemOpen && !proMode && (
            <motion.div initial={{ width: 0, opacity: 0 }} animate={{ width: `${problemWidth}%`, opacity: 1 }} exit={{ width: 0, opacity: 0 }}
              transition={{ duration: 0.18 }} className={`solve-problem-pane min-w-0 overflow-hidden border-r ${border}`}>
              <ProblemPanel question={question} dark={dark} />
            </motion.div>
          )}
        </AnimatePresence>
        {problemOpen && !proMode && <div onMouseDown={startHorizontalResize} className="solve-horizontal-splitter w-1 cursor-col-resize bg-transparent transition-colors hover:bg-violet-500" />}

        <div className="flex min-w-0 flex-1 flex-col">
          <section className={`flex min-h-0 flex-1 flex-col ${dark ? 'bg-[#111318]' : 'bg-white'}`}>
            <div className={`flex h-10 shrink-0 items-center gap-2 border-b px-3 ${border}`}>
              <Code2 size={13} className="text-violet-400" />
              <span className="text-[11px] font-semibold">Code</span>
              <select value={language.value} onChange={(event) => {
                const next = LANGUAGES.find((item) => item.value === event.target.value);
                setLanguage(next);
                setCode(next.stub);
              }} className={`ml-auto rounded border px-2 py-1 text-[11px] outline-none ${dark ? 'border-white/10 bg-[#181b21]' : 'border-slate-200 bg-white'}`}>
                {LANGUAGES.map((item) => <option key={item.value} value={item.value}>{item.label}</option>)}
              </select>
              <button onClick={() => setCode(language.stub)} className="p-1.5 text-slate-500 hover:text-violet-400" title="Reset code"><RotateCcw size={13} /></button>
            </div>
            <div className="min-h-0 flex-1">
              <Editor height="100%" language={language.monaco} value={code} onChange={(value) => setCode(value || '')} theme={dark ? 'vs-dark' : 'vs'}
                options={{ fontSize: 13, fontFamily: '"JetBrains Mono", Consolas, monospace', minimap: { enabled: false }, scrollBeyondLastLine: false, padding: { top: 14 }, smoothScrolling: true, automaticLayout: true, wordWrap: 'on' }} />
            </div>
          </section>
          {!proMode && <div onMouseDown={startVerticalResize} className="h-1 cursor-row-resize bg-transparent transition-colors hover:bg-violet-500" />}
          {!proMode && (
            <div className={`shrink-0 border-t ${border}`} style={{ height: `${resultsHeight}%` }}>
              <ResultsPanel activeTab={activeTab} setActiveTab={setActiveTab} input={input} setInput={setInput} expected={expected} setExpected={setExpected}
                output={output} status={status} running={running} runtime={runtime} memory={memory} dark={dark} />
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
