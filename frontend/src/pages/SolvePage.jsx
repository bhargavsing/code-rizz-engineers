import React, { useState, useEffect, useRef, useCallback } from 'react';
import Editor from '@monaco-editor/react';
import {
  ArrowLeft, Play, Send, Terminal, CheckCircle, XCircle,
  Loader2, ChevronDown, Shield, ExternalLink, RotateCcw,
  BookOpen, FlaskConical, FileText
} from 'lucide-react';
import leetcodeData from '../data/leetcode';
import codeforcesData from '../data/codeforces';

// ─── Constants ────────────────────────────────────────────────────────────────

const API_URL =
  window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1'
    ? 'http://localhost:5000/api/'
    : 'https://coderizzengineers12.onrender.com/api/';

const LANGUAGE_OPTIONS = [
  { label: 'Python',     value: 'python',     monacoLang: 'python',
    stub: '# Read from standard input and print your answer\nimport sys\n\ndef solve():\n    value = sys.stdin.read().strip()\n    print(value)\n\nif __name__ == "__main__":\n    solve()\n' },
  { label: 'JavaScript', value: 'javascript', monacoLang: 'javascript',
    stub: "const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8').trim();\n\n// Write your solution here\nconsole.log(input);\n" },
  { label: 'C++',        value: 'cpp',        monacoLang: 'cpp',
    stub: '#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    string input;\n    getline(cin, input);\n\n    // Write your solution here\n    cout << input << "\\n";\n    return 0;\n}\n' },
  { label: 'Java',       value: 'java',       monacoLang: 'java',
    stub: 'import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        String input = scanner.hasNextLine() ? scanner.nextLine() : "";\n\n        // Write your solution here\n        System.out.println(input);\n    }\n}\n' },
];

const DIFF = {
  easy:   { text: 'text-emerald-400', bg: 'bg-emerald-400/10', border: 'border-emerald-400/30' },
  medium: { text: 'text-amber-400',   bg: 'bg-amber-400/10',   border: 'border-amber-400/30'   },
  hard:   { text: 'text-rose-400',    bg: 'bg-rose-400/10',    border: 'border-rose-400/30'     },
};

// ─── Helpers ──────────────────────────────────────────────────────────────────

const findQuestion = (questionId) => {
  for (const topic of leetcodeData) {
    const q = topic.questions.find((q) => q.id === questionId);
    if (q) return { ...q, platform: 'leetcode', topicTitle: topic.title };
  }
  for (const topic of codeforcesData) {
    const q = topic.questions.find((q) => q.id === questionId);
    if (q) return { ...q, platform: 'codeforces', topicTitle: topic.title };
  }
  return null;
};

/**
 * Parse the `example` string from your data into structured {input, output, explanation} objects.
 *
 * Handles formats like:
 *   "Input: [1,2,1] → Output: [1,2,1,1,2,1]"
 *   "Input: nums=[3,2,2,3], val=3 → Output: 2"
 *   "Input: s="ADOBECODEBANC", t="ABC" → Output: "BANC""
 */
const parseExample = (exampleStr = '') => {
  if (!exampleStr) return [];

  // Split on semicolons or newlines if multiple examples are packed in
  const chunks = exampleStr.split(/;\s*(?=Input:)/i).filter(Boolean);

  return chunks.map(chunk => {
    // Try to match "Input: X → Output: Y" (with optional Explanation: Z)
    const inputMatch  = chunk.match(/Input:\s*(.+?)(?=→|Output:|$)/i);
    const outputMatch = chunk.match(/(?:→|Output:)\s*(.+?)(?=Explanation:|$)/i);
    const explainMatch = chunk.match(/Explanation:\s*(.+)/i);

    return {
      input:       inputMatch  ? inputMatch[1].trim()  : chunk.trim(),
      output:      outputMatch ? outputMatch[1].trim()  : '',
      explanation: explainMatch ? explainMatch[1].trim() : '',
    };
  });
};

const formatExecutionResult = (result) => {
  const details = [
    result.status,
    result.time ? `${result.time}s` : null,
    result.memory ? `${result.memory} KB` : null,
  ].filter(Boolean).join(' | ');
  const output = result.stdout || result.output || 'Program finished with no output.';

  return details ? `${output.trimEnd()}\n\n[${details}]` : output;
};

// ─── Sub-components ───────────────────────────────────────────────────────────

const DiffBadge = ({ difficulty }) => {
  const d = difficulty?.toLowerCase();
  const s = DIFF[d] || { text: 'text-gray-400', bg: 'bg-gray-400/10', border: 'border-gray-400/20' };
  return (
    <span className={`text-[10px] font-extrabold uppercase tracking-widest px-2.5 py-1 rounded-md border ${s.text} ${s.bg} ${s.border}`}>
      {difficulty || 'N/A'}
    </span>
  );
};

// ── ProblemPanel ──────────────────────────────────────────────────────────────
const ProblemPanel = ({ question }) => {
  const [activeTab, setActiveTab] = useState('problem');
  const [problemHtml, setProblemHtml] = useState('');
  const [problemSourceUrl, setProblemSourceUrl] = useState('');
  const [problemError, setProblemError] = useState('');
  const [isProblemLoading, setIsProblemLoading] = useState(true);

  useEffect(() => {
    if (!question?.url || activeTab !== 'problem') return undefined;
    if (problemHtml && problemSourceUrl === question.url) return undefined;

    const controller = new AbortController();
    setIsProblemLoading(true);
    setProblemError('');
    setProblemHtml('');

    fetch(`${API_URL}problems/details?url=${encodeURIComponent(question.url)}`, {
      signal: controller.signal,
    })
      .then(async (response) => {
        const data = await response.json();
        if (!response.ok || !data.success) throw new Error(data.message || 'Could not load problem');
        setProblemHtml(data.html);
        setProblemSourceUrl(question.url);
      })
      .catch((error) => {
        if (error.name !== 'AbortError') setProblemError(error.message);
      })
      .finally(() => {
        if (!controller.signal.aborted) setIsProblemLoading(false);
      });

    return () => controller.abort();
  }, [activeTab, problemHtml, problemSourceUrl, question?.url]);

  if (!question) return null;

  const examples = parseExample(question.example);

  const tabs = [
    {
      id: 'problem',
      icon: <FileText size={12} />,
      label: question.platform === 'leetcode' ? 'LeetCode Question' : 'Codeforces Question',
    },
    { id: 'description', icon: <BookOpen size={12} />,    label: 'Description' },
    { id: 'testcases',   icon: <FlaskConical size={12} />, label: `Test Cases${examples.length ? ` (${examples.length})` : ''}` },
  ];

  return (
    <div className="h-full flex flex-col" style={{ backgroundColor: '#0b1a14' }}>

      {/* ── Header ── */}
      <div className="px-5 pt-5 pb-3 border-b border-white/[0.06] shrink-0">
        <div className="flex items-start gap-3 flex-wrap mb-2">
          <h2 className="text-base font-black tracking-tight flex-1 min-w-0 leading-snug" style={{ color: '#f8faf9' }}>
            {question.name}
          </h2>
          <DiffBadge difficulty={question.difficulty} />
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-[10px] uppercase tracking-widest opacity-40 font-bold">{question.topicTitle}</span>
          <span className="opacity-20 text-xs">·</span>
          <span className={`text-[10px] uppercase tracking-widest font-bold ${question.platform === 'leetcode' ? 'text-amber-400/60' : 'text-blue-400/60'}`}>
            {question.platform}
          </span>
          <a
            href={question.url} target="_blank" rel="noopener noreferrer"
            className="ml-auto flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider opacity-40 hover:opacity-80 transition-opacity"
            style={{ color: '#10b981' }}
          >
            <ExternalLink size={10} /> Original
          </a>
        </div>
      </div>

      {/* ── Tabs ── */}
      <div className="flex overflow-x-auto border-b border-white/[0.06] shrink-0 bg-black/20">
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center gap-1.5 px-4 py-2.5 text-[10px] font-extrabold uppercase tracking-widest transition-all border-b-2 ${
              activeTab === tab.id
                ? 'border-emerald-400 text-emerald-400'
                : 'border-transparent opacity-40 hover:opacity-70'
            }`}
          >
            {tab.icon} {tab.label}
          </button>
        ))}
      </div>

      {/* ── Tab Content ── */}
      <div className={`flex-1 min-h-0 ${activeTab === 'problem' ? 'overflow-hidden' : 'overflow-y-auto px-5 py-5 space-y-4'}`}>

        {activeTab === 'problem' && (
          <div className="h-full">
            {isProblemLoading ? (
              <div className="h-full flex flex-col items-center justify-center gap-3 opacity-40">
                <Loader2 size={24} className="animate-spin text-emerald-400" />
                <p className="text-[10px] uppercase tracking-widest font-bold">Loading full problem</p>
              </div>
            ) : problemHtml ? (
              <iframe
                title={`${question.name} full problem statement`}
                srcDoc={problemHtml}
                sandbox=""
                loading="lazy"
                className="w-full h-full border-0"
              />
            ) : (
              <div className="h-full flex flex-col items-center justify-center gap-4 px-6 text-center">
                <FileText size={28} className="opacity-25" />
                <p className="text-xs opacity-50">{problemError || 'The full statement could not be loaded here.'}</p>
                <a
                  href={question.url} target="_blank" rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider px-3 py-2 rounded-lg border border-emerald-400/20 text-emerald-400"
                >
                  <ExternalLink size={11} /> Open full problem
                </a>
              </div>
            )}
          </div>
        )}

        {/* ── DESCRIPTION TAB ── */}
        {activeTab === 'description' && (
          <>
            {question.description ? (
              <>
                {/* Main description */}
                <p className="text-[13.5px] leading-relaxed" style={{ color: 'rgba(248,250,249,0.82)' }}>
                  {question.description}
                </p>

                {/* Inline example preview inside description */}
                {examples.length > 0 && (
                  <div className="space-y-3 pt-1">
                    {examples.map((ex, i) => (
                      <div
                        key={i}
                        className="rounded-xl border overflow-hidden"
                        style={{ borderColor: 'rgba(255,255,255,0.07)', backgroundColor: 'rgba(0,0,0,0.25)' }}
                      >
                        <div className="px-3 py-1.5 border-b border-white/[0.05]" style={{ backgroundColor: 'rgba(255,255,255,0.02)' }}>
                          <span className="text-[10px] font-extrabold uppercase tracking-widest opacity-40">
                            Example {examples.length > 1 ? i + 1 : ''}
                          </span>
                        </div>
                        <div className="p-3 font-mono text-xs space-y-2">
                          {ex.input && (
                            <div className="flex gap-2 items-start">
                              <span className="shrink-0 text-[10px] uppercase tracking-widest font-extrabold opacity-40 mt-0.5 w-14">Input</span>
                              <span className="text-emerald-300/90 break-all">{ex.input}</span>
                            </div>
                          )}
                          {ex.output && (
                            <div className="flex gap-2 items-start">
                              <span className="shrink-0 text-[10px] uppercase tracking-widest font-extrabold opacity-40 mt-0.5 w-14">Output</span>
                              <span className="text-amber-300/90 break-all">{ex.output}</span>
                            </div>
                          )}
                          {ex.explanation && (
                            <div className="flex gap-2 items-start pt-1 border-t border-white/[0.04]">
                              <span className="shrink-0 text-[10px] uppercase tracking-widest font-extrabold opacity-40 mt-0.5 w-14">Why</span>
                              <span className="opacity-60 font-sans text-[12px] leading-relaxed">{ex.explanation}</span>
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {/* Link to full problem */}
                <div className="pt-2">
                  <a
                    href={question.url} target="_blank" rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider px-3 py-1.5 rounded-lg border transition-opacity opacity-50 hover:opacity-90"
                    style={{ borderColor: 'rgba(16,185,129,0.25)', color: '#10b981', backgroundColor: 'rgba(16,185,129,0.05)' }}
                  >
                    <ExternalLink size={11} /> Full problem on {question.platform === 'leetcode' ? 'LeetCode' : 'Codeforces'}
                  </a>
                </div>
              </>
            ) : (
              <div className="text-[13px] opacity-50 space-y-3">
                <p>No local description available.</p>
                <a href={question.url} target="_blank" rel="noopener noreferrer"
                   className="inline-flex items-center gap-1.5 text-xs font-bold underline" style={{ color: '#10b981' }}>
                  <ExternalLink size={12} /> Open on {question.platform === 'leetcode' ? 'LeetCode' : 'Codeforces'}
                </a>
              </div>
            )}
          </>
        )}

        {/* ── TEST CASES TAB ── */}
        {activeTab === 'testcases' && (
          <div className="space-y-3">
            {examples.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-16 gap-3 opacity-30">
                <FlaskConical size={28} />
                <p className="text-[11px] uppercase tracking-widest font-bold">No test cases available</p>
              </div>
            ) : (
              examples.map((ex, i) => (
                <div
                  key={i}
                  className="rounded-xl border overflow-hidden"
                  style={{ borderColor: 'rgba(255,255,255,0.08)', backgroundColor: 'rgba(0,0,0,0.3)' }}
                >
                  {/* Case header */}
                  <div
                    className="flex items-center justify-between px-4 py-2 border-b border-white/[0.05]"
                    style={{ backgroundColor: 'rgba(255,255,255,0.02)' }}
                  >
                    <span className="text-[10px] font-extrabold uppercase tracking-widest opacity-40">
                      Case {i + 1}
                    </span>
                    <span className="text-[9px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-full"
                      style={{ backgroundColor: 'rgba(16,185,129,0.08)', color: 'rgba(16,185,129,0.6)' }}>
                      sample
                    </span>
                  </div>

                  <div className="p-4 space-y-3 font-mono text-[12px]">
                    {/* Input block */}
                    {ex.input && (
                      <div>
                        <span className="block text-[9px] font-extrabold uppercase tracking-widest opacity-40 mb-1.5">
                          Input
                        </span>
                        <pre
                          className="rounded-lg px-3 py-2.5 text-emerald-300 whitespace-pre-wrap break-all leading-relaxed"
                          style={{ backgroundColor: 'rgba(16,185,129,0.06)', border: '1px solid rgba(16,185,129,0.12)' }}
                        >
                          {ex.input}
                        </pre>
                      </div>
                    )}

                    {/* Expected output block */}
                    {ex.output && (
                      <div>
                        <span className="block text-[9px] font-extrabold uppercase tracking-widest opacity-40 mb-1.5">
                          Expected Output
                        </span>
                        <pre
                          className="rounded-lg px-3 py-2.5 text-amber-300 whitespace-pre-wrap break-all leading-relaxed"
                          style={{ backgroundColor: 'rgba(251,191,36,0.06)', border: '1px solid rgba(251,191,36,0.12)' }}
                        >
                          {ex.output}
                        </pre>
                      </div>
                    )}

                    {/* Explanation */}
                    {ex.explanation && (
                      <div className="pt-1 border-t border-white/[0.05]">
                        <span className="block text-[9px] font-extrabold uppercase tracking-widest opacity-40 mb-1.5">
                          Explanation
                        </span>
                        <p className="font-sans text-[12px] leading-relaxed opacity-60">{ex.explanation}</p>
                      </div>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
};

// ── ConsolePanel ──────────────────────────────────────────────────────────────
const ConsolePanel = ({ output, isRunning, executionStatus }) => {
  const endRef = useRef(null);
  useEffect(() => { endRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [output]);

  return (
    <div className="h-full flex flex-col" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
      <div className="flex items-center gap-2.5 px-4 py-2 border-b border-white/[0.05] shrink-0">
        {isRunning
          ? <Loader2 size={13} className="animate-spin text-amber-400" />
          : executionStatus === 'success'
            ? <CheckCircle size={13} className="text-emerald-400" />
            : executionStatus === 'error'
              ? <XCircle size={13} className="text-rose-400" />
              : <Terminal size={13} className="opacity-30" />
        }
        <span className="text-[10px] font-extrabold uppercase tracking-widest opacity-40">Console</span>
        {executionStatus && !isRunning && (
          <span className={`ml-auto text-[10px] font-bold uppercase tracking-wider ${executionStatus === 'success' ? 'text-emerald-400' : 'text-rose-400'}`}>
            {executionStatus === 'success' ? '✓ Passed' : '✗ Error'}
          </span>
        )}
      </div>
      <div className="flex-1 overflow-y-auto px-4 py-3 font-mono text-xs leading-relaxed">
        {!output && !isRunning && <p className="opacity-20 italic select-none">Run your code to see output here…</p>}
        {isRunning && <p className="opacity-50 animate-pulse">Executing…</p>}
        {output && (
          <pre className={`whitespace-pre-wrap break-words ${executionStatus === 'error' ? 'text-rose-300' : 'text-emerald-300'}`}>
            {output}
          </pre>
        )}
        <div ref={endRef} />
      </div>
    </div>
  );
};

// ─── Main SolvePage ───────────────────────────────────────────────────────────

function SolvePage() {
  const questionId = (() => {
    const m = window.location.pathname.match(/\/solve\/(.+)/);
    return m ? decodeURIComponent(m[1]) : null;
  })();

  const question = questionId ? findQuestion(questionId) : null;

  const [selectedLang, setSelectedLang]       = useState(LANGUAGE_OPTIONS[0]);
  const [code, setCode]                       = useState(LANGUAGE_OPTIONS[0].stub);
  const [consoleOutput, setConsoleOutput]     = useState('');
  const [customInput, setCustomInput]         = useState('');
  const [isRunning, setIsRunning]             = useState(false);
  const [isSubmitting, setIsSubmitting]       = useState(false);
  const [executionStatus, setExecutionStatus] = useState(null);
  const [isCompleted, setIsCompleted]         = useState(false);
  const [langMenuOpen, setLangMenuOpen]       = useState(false);
  const [consoleHeight, setConsoleHeight]     = useState(200);
  const [panelWidth, setPanelWidth]           = useState(42);
  const [isDragging, setIsDragging]           = useState(false);

  const editorRef = useRef(null);

  // ── Fetch completion status ──────────────────────────────────────────────────
  useEffect(() => {
    if (!questionId) return;
    (async () => {
      try {
        const res  = await fetch(`${API_URL}progress`, { credentials: 'include' });
        const data = await res.json();
        if (data.success && data.data)
          setIsCompleted(data.data.some(r => r.questionId === questionId));
      } catch {}
    })();
  }, [questionId]);

  // ── Language change: swap stub ───────────────────────────────────────────────
  const handleLangChange = (lang) => {
    setSelectedLang(lang);
    setLangMenuOpen(false);
    setCode(lang.stub);
  };

  // ── Run ──────────────────────────────────────────────────────────────────────
  const handleRunCode = useCallback(async () => {
    if (isRunning) return;
    setIsRunning(true);
    setConsoleOutput('');
    setExecutionStatus(null);
    try {
      const res  = await fetch(`${API_URL}execute`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ code, language: selectedLang.value, questionId, stdin: customInput }),
      });
      const contentType = res.headers.get('content-type') || '';
      if (!contentType.includes('application/json')) throw new Error('Compiler API is not available');
      const data = await res.json();
      if (data.success) {
        setConsoleOutput(formatExecutionResult(data));
        setExecutionStatus('success');
      } else {
        setConsoleOutput(formatExecutionResult({
          ...data,
          stdout: data.stderr || data.error || 'Execution failed.',
        }));
        setExecutionStatus('error');
      }
    } catch (err) {
      setConsoleOutput(`Network error: ${err.message}`);
      setExecutionStatus('error');
    } finally {
      setIsRunning(false);
    }
  }, [code, selectedLang, questionId, customInput, isRunning]);

  // ── Submit ───────────────────────────────────────────────────────────────────
  const handleSubmit = useCallback(async () => {
    if (isSubmitting) return;
    setIsSubmitting(true);
    setConsoleOutput('');
    setExecutionStatus(null);
    try {
      const res  = await fetch(`${API_URL}execute`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ code, language: selectedLang.value, questionId, submit: true }),
      });
      const data = await res.json();
      const ok   = data.success && data.allTestsPassed;
      setConsoleOutput(ok
        ? `✓ All test cases passed!\n\n${data.stdout || ''}`
        : `✗ ${data.stderr || data.error || 'Some test cases failed.'}`
      );
      setExecutionStatus(ok ? 'success' : 'error');
      if (ok) {
        setIsCompleted(true);
        await fetch(`${API_URL}progress/toggle`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          credentials: 'include',
          body: JSON.stringify({ questionId, platform: question?.platform }),
        });
      }
    } catch (err) {
      setConsoleOutput(`Network error: ${err.message}`);
      setExecutionStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  }, [code, selectedLang, questionId, isSubmitting, question]);

  const handleMarkComplete = useCallback(async () => {
    if (!questionId || !question?.platform || isSubmitting) return;
    setIsSubmitting(true);
    try {
      const response = await fetch(`${API_URL}progress/toggle`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ questionId, platform: question.platform }),
      });
      const data = await response.json();
      if (!data.success) throw new Error(data.message || 'Unable to save progress');
      setIsCompleted(data.isCompleted);
      setConsoleOutput(data.isCompleted ? 'Question marked complete.' : 'Question marked incomplete.');
      setExecutionStatus('success');
    } catch (error) {
      setConsoleOutput(`Could not update progress: ${error.message}`);
      setExecutionStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  }, [questionId, question, isSubmitting]);

  // ── Ctrl+Enter ───────────────────────────────────────────────────────────────
  useEffect(() => {
    const h = (e) => { if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') { e.preventDefault(); handleRunCode(); } };
    window.addEventListener('keydown', h);
    return () => window.removeEventListener('keydown', h);
  }, [handleRunCode]);

  // ── Horizontal resize ────────────────────────────────────────────────────────
  const startHResize = (e) => {
    e.preventDefault();
    const startX = e.clientX, startW = panelWidth;
    const onMove = (ev) => setPanelWidth(Math.min(65, Math.max(25, startW + ((ev.clientX - startX) / window.innerWidth) * 100)));
    const onUp   = () => { window.removeEventListener('mousemove', onMove); window.removeEventListener('mouseup', onUp); setIsDragging(false); };
    setIsDragging(true);
    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseup', onUp);
  };

  // ── Vertical console resize ──────────────────────────────────────────────────
  const startVResize = (e) => {
    e.preventDefault();
    const startY = e.clientY, startH = consoleHeight;
    const onMove = (ev) => setConsoleHeight(Math.min(500, Math.max(60, startH + (startY - ev.clientY))));
    const onUp   = () => { window.removeEventListener('mousemove', onMove); window.removeEventListener('mouseup', onUp); };
    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseup', onUp);
  };

  const handleBack = () => { const a = new Audio('/sword.mp3'); a.volume = 0.3; a.play().catch(() => {}); window.history.back(); };

  // ── Not found ────────────────────────────────────────────────────────────────
  if (!question) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-5" style={{ backgroundColor: '#0b1a14', color: '#f8faf9' }}>
        <Shield size={40} className="opacity-20" />
        <p className="text-base font-black uppercase tracking-widest opacity-40">Question not found</p>
        <button onClick={handleBack} className="flex items-center gap-2 px-5 py-2.5 rounded-xl border border-white/10 text-xs font-bold uppercase tracking-wider hover:bg-white/5 transition-all" style={{ color: '#10b981' }}>
          <ArrowLeft size={13} /> Back to Arena
        </button>
      </div>
    );
  }

  return (
    <div
      className="flex flex-col h-screen overflow-hidden"
      style={{ backgroundColor: '#0b1a14', color: '#f8faf9', userSelect: isDragging ? 'none' : 'auto' }}
    >
      {/* ── Top Nav ──────────────────────────────────────────────────────────── */}
      <header
        className="flex items-center gap-3 px-4 py-2 shrink-0 border-b"
        style={{ borderColor: 'rgba(255,255,255,0.07)', backgroundColor: 'rgba(5,13,10,0.95)', zIndex: 50 }}
      >
        <button onClick={handleBack}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[11px] font-extrabold uppercase tracking-widest border border-white/10 hover:bg-white/5 transition-all active:scale-95 shrink-0"
          style={{ color: '#10b981' }}>
          <ArrowLeft size={12} />
          <span className="hidden sm:inline">Arena</span>
        </button>

        <div className="flex items-center gap-2 flex-1 min-w-0">
          <span className="text-sm font-black tracking-wide truncate" title={question.name}>{question.name}</span>
          <DiffBadge difficulty={question.difficulty} />
          {isCompleted && <CheckCircle size={14} className="text-emerald-400 shrink-0" fill="rgba(16,185,129,0.2)" />}
        </div>

        {/* Language selector — high z-index so it floats above Monaco */}
        <div className="relative shrink-0" style={{ zIndex: 9999 }}>
          <button
            onClick={() => setLangMenuOpen(v => !v)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-[11px] font-extrabold uppercase tracking-widest hover:bg-white/5 transition-all"
            style={{ borderColor: 'rgba(255,255,255,0.15)', color: '#10b981', backgroundColor: 'rgba(16,185,129,0.06)' }}
          >
            {selectedLang.label}
            <ChevronDown size={11} className={`transition-transform duration-200 ${langMenuOpen ? 'rotate-180' : ''}`} />
          </button>

          {langMenuOpen && (
            <>
              <div className="fixed inset-0" style={{ zIndex: 9998 }} onClick={() => setLangMenuOpen(false)} />
              <div
                className="absolute right-0 top-full mt-1.5 rounded-xl border overflow-hidden shadow-2xl"
                style={{ backgroundColor: '#0a1f16', borderColor: 'rgba(255,255,255,0.12)', zIndex: 9999, minWidth: '145px' }}
              >
                {LANGUAGE_OPTIONS.map(lang => (
                  <button
                    key={lang.value}
                    onClick={() => handleLangChange(lang)}
                    className={`w-full px-4 py-2.5 text-[11px] font-bold uppercase tracking-wider text-left transition-all hover:bg-white/5 flex items-center justify-between ${
                      selectedLang.value === lang.value ? 'text-emerald-400 bg-emerald-400/5' : 'opacity-50 hover:opacity-90'
                    }`}
                  >
                    {lang.label}
                    {selectedLang.value === lang.value && <CheckCircle size={11} className="text-emerald-400" />}
                  </button>
                ))}
              </div>
            </>
          )}
        </div>

        <button
          onClick={() => setCode(selectedLang.stub)}
          title="Reset to starter code"
          className="p-1.5 rounded-lg border border-white/10 opacity-40 hover:opacity-80 hover:bg-white/5 transition-all active:scale-95 shrink-0"
        >
          <RotateCcw size={12} />
        </button>

        <button
          onClick={handleRunCode}
          disabled={isRunning || isSubmitting}
          title="Run free in the browser workspace (Ctrl+Enter)"
          className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-[11px] font-extrabold uppercase tracking-widest transition-all active:scale-95 disabled:opacity-40 border border-emerald-500/30 shrink-0"
          style={{ backgroundColor: 'rgba(16,185,129,0.1)', color: '#10b981' }}
        >
          {isRunning ? <Loader2 size={12} className="animate-spin" /> : <Play size={12} fill="currentColor" />}
          Run Free
        </button>

        <button
          onClick={handleMarkComplete}
          disabled={isRunning || isSubmitting}
          className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-[11px] font-extrabold uppercase tracking-widest transition-all active:scale-95 disabled:opacity-40 shrink-0"
          style={{ backgroundColor: '#10b981', color: '#051a10' }}
        >
          {isSubmitting ? <Loader2 size={12} className="animate-spin" /> : <Send size={12} />}
          {isCompleted ? 'Completed' : 'Mark Done'}
        </button>
      </header>

      {/* ── Split body ───────────────────────────────────────────────────────── */}
      <div className="flex flex-1 overflow-hidden">

        {/* Left: problem panel */}
        <div
          className="flex-none overflow-hidden border-r"
          style={{ width: `${panelWidth}%`, borderColor: 'rgba(255,255,255,0.06)' }}
        >
          <ProblemPanel question={question} />
        </div>

        {/* H-resize handle */}
        <div
          onMouseDown={startHResize}
          className="w-1 shrink-0 cursor-col-resize transition-colors hover:bg-emerald-500/50"
          style={{ backgroundColor: 'rgba(255,255,255,0.04)' }}
        />

        {/* Right: editor + console */}
        <div className="flex-1 flex flex-col overflow-hidden min-w-0">
          <div className="flex-1 overflow-hidden">
            <Editor
              height="100%"
              language={selectedLang.monacoLang}
              value={code}
              onChange={val => setCode(val || '')}
              onMount={editor => { editorRef.current = editor; }}
              theme="vs-dark"
              options={{
                fontSize: 13,
                fontFamily: '"JetBrains Mono", "Fira Code", monospace',
                fontLigatures: true,
                minimap: { enabled: false },
                scrollBeyondLastLine: false,
                padding: { top: 14, bottom: 14 },
                lineNumbers: 'on',
                renderLineHighlight: 'gutter',
                bracketPairColorization: { enabled: true },
                smoothScrolling: true,
                cursorSmoothCaretAnimation: 'on',
                tabSize: 4,
                wordWrap: 'on',
                scrollbar: { verticalScrollbarSize: 5, horizontalScrollbarSize: 5 },
              }}
            />
          </div>

          <div
            onMouseDown={startVResize}
            className="h-1 shrink-0 cursor-row-resize transition-colors hover:bg-emerald-500/50"
            style={{ backgroundColor: 'rgba(255,255,255,0.04)' }}
          />

          <div style={{ height: consoleHeight }} className="shrink-0 overflow-hidden flex">
            <div className="w-2/5 min-w-[150px] border-r border-white/[0.05] bg-black/40 p-3">
              <label htmlFor="custom-input" className="block text-[10px] font-extrabold uppercase tracking-widest opacity-40">
                Custom Input
              </label>
              <textarea
                id="custom-input"
                value={customInput}
                onChange={(event) => setCustomInput(event.target.value)}
                placeholder={'Optional stdin\nExample:\n5\n1 2 3 4 5'}
                className="mt-2 h-[calc(100%-24px)] w-full resize-none rounded-lg border border-white/[0.06] bg-black/30 p-2 font-mono text-xs text-emerald-200 outline-none focus:border-emerald-500/40"
              />
            </div>
            <div className="min-w-0 flex-1">
              <ConsolePanel output={consoleOutput} isRunning={isRunning || isSubmitting} executionStatus={executionStatus} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default SolvePage;
