import React, {
  useEffect,
  useMemo,
  useState,
} from "react";

import {
  ArrowLeft,
  BookOpen,
  Brain,
  CheckCircle,
  ChevronDown,
  ChevronRight,
  Code2,
  ExternalLink,
  Focus,
  Layers,
  Minimize2,
  Network,
  PenTool,
  PlayCircle,
  Shield,
  Trophy,
} from "lucide-react";

import {
  AnimatePresence,
  motion,
} from "framer-motion";

import { useNavigate } from "react-router-dom";

import { Excalidraw } from "@excalidraw/excalidraw";

import "@excalidraw/excalidraw/index.css";

/*
======================================================
GRAPH PAGE — PRACTICE PAGE STYLE
======================================================

✔ Same layout style as Practice page
✔ Focus mode
✔ Dynamic theme support
✔ Expandable graph topics
✔ Progress tracker
✔ Excalidraw whiteboard
✔ Java / CPP / Python tabs
✔ GFG style learning page
✔ Responsive
✔ Modern UI

======================================================
*/

const graphTopics = [
  {
    id: "bfs",

    title: "Breadth First Search (BFS)",

    difficulty: "Easy",

    article:
      "https://leetcode.com/problems/number-of-islands/",

    theory: `
Breadth First Search (BFS) is one of the most important graph traversal algorithms.
BFS explores nodes level by level.
It first visits all neighbouring nodes before moving deeper.
BFS uses Queue data structure because Queue follows FIFO.

------------------------------------------------
WHY BFS IMPORTANT?

• Shortest Path in Unweighted Graph
• GPS Navigation
• Social Media Suggestions
• Web Crawlers
• Network Routing

------------------------------------------------
HOW BFS WORKS

1. Start from source node
2. Push source into queue
3. Mark source visited
4. Pop from queue
5. Visit neighbours
6. Repeat until queue empty

------------------------------------------------
TIME COMPLEXITY
Time Complexity  : O(V + E)
Space Complexity : O(V)
`,

    java: `
import java.util.*;

class BFS {

  static void bfs(
    int start,
    ArrayList<ArrayList<Integer>> adj,
    boolean[] visited
  ){

    Queue<Integer> q =
      new LinkedList<>();

    q.add(start);

    visited[start] = true;

    while(!q.isEmpty()){
      int node = q.poll();
      System.out.print(node + " ");
      for(int neigh : adj.get(node)){
        if(!visited[neigh]){
          visited[neigh] = true;
          q.add(neigh);
        }
      }
    }
  }
}
`,

    cpp: `
#include<bits/stdc++.h>
using namespace std;

void bfs(
  int start,
  vector<int> adj[],
  vector<int>& visited
){

  queue<int> q;

  q.push(start);

  visited[start] = 1;

  while(!q.empty()){

    int node = q.front();

    q.pop();

    cout<<node<<" ";

    for(auto neigh : adj[node]){

      if(!visited[neigh]){

        visited[neigh] = 1;

        q.push(neigh);
      }
    }
  }
}
`,

    python: `
from collections import deque

def bfs(start, adj):

  visited = set()

  q = deque([start])

  visited.add(start)

  while q:

    node = q.popleft()

    print(node)

    for neigh in adj[node]:

      if neigh not in visited:

        visited.add(neigh)

        q.append(neigh)
`,
  },

  {
    id: "dfs",

    title: "Depth First Search (DFS)",

    difficulty: "Easy",

    article:
      "https://leetcode.com/problems/max-area-of-island/",

    theory: `
Depth First Search (DFS) explores deeply before backtracking.
DFS uses Recursion or Stack data structure.
It completely explores one branch before moving to another.
------------------------------------------------
APPLICATIONS

• Cycle Detection
• Topological Sort
• Maze Problems
• Backtracking
• Graph Traversal

------------------------------------------------
HOW DFS WORKS

1. Start from source
2. Mark node visited
3. Visit neighbours
4. Continue recursively
5. Backtrack when needed

------------------------------------------------
TIME COMPLEXITY
Time Complexity  : O(V + E)
Space Complexity : O(V)
`,

    java: `
import java.util.*;

class DFS {

  static void dfs(
    int node,
    ArrayList<ArrayList<Integer>> adj,
    boolean[] visited
  ){

    visited[node] = true;

    System.out.print(node + " ");

    for(int neigh : adj.get(node)){

      if(!visited[neigh]){

        dfs(
          neigh,
          adj,
          visited
        );
      }
    }
  }
}
`,

    cpp: `
#include<bits/stdc++.h>
using namespace std;

void dfs(
  int node,
  vector<int> adj[],
  vector<int>& visited
){

  visited[node] = 1;

  cout<<node<<" ";

  for(auto neigh : adj[node]){

    if(!visited[neigh]){

      dfs(neigh, adj, visited);
    }
  }
}
`,

    python: `
def dfs(node, adj, visited):

  visited.add(node)

  print(node)

  for neigh in adj[node]:

    if neigh not in visited:

      dfs(neigh, adj, visited)
`,
  },

  {
    id: "cycle",

    title: "Cycle Detection",

    difficulty: "Medium",

    article:
      "https://leetcode.com/problems/course-schedule/",

    theory: `
Cycle Detection helps identify whether a graph contains a cycle.

For Undirected Graph:
• BFS
• DFS
• Disjoint Set

For Directed Graph:
• DFS Visited Path
• Kahn's Algorithm

------------------------------------------------

APPLICATIONS

• Deadlock Detection
• Dependency Resolution
• Course Scheduling
• Network Analysis

------------------------------------------------

TIME COMPLEXITY

Time Complexity  : O(V + E)

Space Complexity : O(V)
`,

    java: `
class DetectCycle {

  boolean dfs(
    int node,
    int parent,
    boolean[] visited,
    ArrayList<ArrayList<Integer>> adj
  ){

    visited[node] = true;

    for(int neigh : adj.get(node)){

      if(!visited[neigh]){

        if(
          dfs(
            neigh,
            node,
            visited,
            adj
          )
        ){
          return true;
        }

      } else if(neigh != parent){
        return true;
      }
    }

    return false;
  }
}
`,

    cpp: `
bool dfs(
  int node,
  int parent,
  vector<int> adj[],
  vector<int>& visited
){

  visited[node] = 1;

  for(auto neigh : adj[node]){

    if(!visited[neigh]){

      if(dfs(
        neigh,
        node,
        adj,
        visited
      )) return true;

    } else if(neigh != parent){
      return true;
    }
  }

  return false;
}
`,

    python: `
def dfs(node, parent, adj, visited):

  visited.add(node)

  for neigh in adj[node]:

    if neigh not in visited:

      if dfs(
        neigh,
        node,
        adj,
        visited
      ):
        return True

    elif neigh != parent:
      return True

  return False
`,
  },
];

function Graph() {

  const navigate = useNavigate();

  const [expandedTopics, setExpandedTopics] =
    useState({
      bfs: true,
    });

  const [activeLanguage, setActiveLanguage] =
    useState("java");

  const [focusMode, setFocusMode] =
    useState(false);

  const [completedTopics, setCompletedTopics] =
    useState({});

  const [showIntro, setShowIntro] =
    useState(true);

  // =========================
  // THEME DETECTION
  // =========================

  const [isDark, setIsDark] =
    useState(() => {

      const theme =
        document.documentElement.getAttribute(
          "data-theme"
        ) || "dark";

      return theme === "dark";
    });

  useEffect(() => {

    const observer =
      new MutationObserver(() => {

        const theme =
          document.documentElement.getAttribute(
            "data-theme"
          );

        setIsDark(theme === "dark");
      });

    observer.observe(
      document.documentElement,
      {
        attributes: true,
        attributeFilter: ["data-theme"],
      }
    );

    return () => observer.disconnect();

  }, []);

  // =========================
  // INTRO
  // =========================

  useEffect(() => {

    const timer = setTimeout(() => {
      setShowIntro(false);
    }, 1200);

    return () => clearTimeout(timer);

  }, []);

  // =========================
  // FULLSCREEN
  // =========================

  useEffect(() => {

    const handleFullscreenChange = () => {
      setFocusMode(
        !!document.fullscreenElement
      );
    };

    document.addEventListener(
      "fullscreenchange",
      handleFullscreenChange
    );

    return () => {
      document.removeEventListener(
        "fullscreenchange",
        handleFullscreenChange
      );
    };

  }, []);

  const toggleFocusMode = async () => {

    try {

      if (!document.fullscreenElement) {

        await document.documentElement
          .requestFullscreen();

        setFocusMode(true);

      } else {

        await document.exitFullscreen();

        setFocusMode(false);
      }

    } catch (err) {
      console.error(err);
    }
  };

  // =========================
  // COLORS
  // =========================

  const pageBg = isDark
    ? "#050c08"
    : "#fff1f2";

  const cardBg = isDark
    ? "rgba(10, 18, 14, 0.4)"
    : "#ffffff";

  const borderPalette = isDark
    ? "rgba(255,255,255,0.05)"
    : "#ffe4e6";

  const textPrimary = isDark
    ? "#ffffff"
    : "#0f172a";

  const textSecondary = isDark
    ? "rgba(255,255,255,0.65)"
    : "#475569";

  const accentColor = isDark
    ? "#10b981"
    : "#db2777";

  // =========================
  // HELPERS
  // =========================

  const totalTopics =
    graphTopics.length;

  const completedCount =
    Object.keys(completedTopics)
      .filter((key) => completedTopics[key])
      .length;

  const progress = useMemo(() => {

    return (
      (completedCount / totalTopics) * 100
    );

  }, [
    completedCount,
    totalTopics,
  ]);

  const toggleTopic = (id) => {

    setExpandedTopics((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const toggleCompleted = (
    e,
    id
  ) => {

    e.stopPropagation();

    setCompletedTopics((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const getDifficultyColor = (
    difficulty
  ) => {

    switch (
      difficulty?.toLowerCase()
    ) {

      case "easy":
        return "text-emerald-500 bg-emerald-500/10";

      case "medium":
        return "text-amber-500 bg-amber-500/10";

      case "hard":
        return "text-rose-500 bg-rose-500/10";

      default:
        return "text-gray-400 bg-gray-500/10";
    }
  };

  return (
    <>
      {/* INTRO */}

      <AnimatePresence>

        {showIntro && (

          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="
            fixed inset-0
            z-[999]
            flex items-center justify-center
            bg-[#050d0a]
            overflow-hidden
            pointer-events-none
            "
          >

            <motion.div
              initial={{
                x: "-100%",
                y: "-100%",
              }}
              animate={{
                x: "100%",
                y: "100%",
              }}
              transition={{
                duration: 0.6,
                ease: "easeInOut",
              }}
              className="
              absolute
              w-[200%]
              h-2
              bg-gradient-to-r
              from-transparent
              via-white
              to-transparent
              rotate-45
              opacity-80
              "
            />

            <motion.h1
              initial={{
                scale: 0.8,
                opacity: 0,
              }}
              animate={{
                scale: 1,
                opacity: 1,
              }}
              transition={{
                delay: 0.2,
                duration: 0.4,
              }}
              className="
              text-3xl
              font-black
              uppercase
              tracking-[0.3em]
              text-white
              flex items-center gap-3
              "
            >

              <Shield
                size={30}
                style={{
                  color: accentColor,
                }}
              />

              GRAPH ARENA

            </motion.h1>

          </motion.div>
        )}

      </AnimatePresence>

      {/* MAIN */}

      <div
        className={`
        relative min-h-screen w-full
        transition-all duration-300
        ${
          focusMode
            ? "fixed inset-0 z-[100] overflow-y-auto p-8"
            : "pt-28 pb-24 px-6 sm:px-12 lg:px-16"
        }
        `}
        style={{
          backgroundColor: pageBg,
          color: textPrimary,
        }}
      >

        {/* GLOW */}

        <div
          className="
          absolute inset-0
          pointer-events-none
          overflow-hidden
          z-0
          "
          style={{
            background: isDark
              ? "radial-gradient(circle at top left, rgba(16,185,129,0.08), transparent 50%)"
              : "radial-gradient(circle at top left, rgba(244,63,94,0.12), transparent 50%)",
          }}
        />

        <div
          className="
          relative z-10
          w-full max-w-7xl mx-auto
          flex flex-col gap-10
          "
        >

          {/* BACK */}

          {!focusMode && (

            <div className="flex justify-start">

              <button
                onClick={() =>
                  window.history.back()
                }
                className="
                flex items-center gap-2.5
                px-5 py-3
                text-sm font-bold
                uppercase tracking-wider
                rounded-xl border
                backdrop-blur-sm
                "
                style={{
                  backgroundColor: isDark
                    ? "rgba(255,255,255,0.03)"
                    : "#ffffff",

                  borderColor:
                    borderPalette,

                  color: textPrimary,
                }}
              >

                <ArrowLeft
                  size={16}
                  style={{
                    color: accentColor,
                  }}
                />

                Back

              </button>

            </div>
          )}

          {/* HERO */}

          <div
            className="
            grid grid-cols-1 md:grid-cols-3
            gap-8 items-center
            "
          >

            {/* LEFT */}

            <div
              className="
              md:col-span-1
              flex flex-col gap-5
              "
            >

              <div>

                <h1
                  className="
                  text-4xl sm:text-5xl
                  font-black
                  tracking-tight
                  uppercase
                  "
                >
                  Graph Theory
                </h1>

                <p
                  className="
                  text-sm mt-3
                  uppercase tracking-wider
                  "
                  style={{
                    color: textSecondary,
                  }}
                >
                  Learn Visually Like GFG
                </p>

              </div>

              <button
                onClick={toggleFocusMode}
                className="
                w-max
                flex items-center gap-2
                px-5 py-3
                rounded-full border
                text-xs font-extrabold
                uppercase tracking-wider
                "
                style={{
                  borderColor:
                    borderPalette,

                  backgroundColor:
                    focusMode
                      ? accentColor
                      : isDark
                      ? "rgba(255,255,255,0.02)"
                      : "#ffffff",

                  color: focusMode
                    ? "#fff"
                    : accentColor,
                }}
              >

                {
                  focusMode
                  ?
                  <Minimize2 size={16}/>
                  :
                  <Focus size={16}/>
                }

                {
                  focusMode
                  ?
                  "Exit Focus"
                  :
                  "Focus Mode"
                }

              </button>

            </div>

            {/* RIGHT */}

            <div
              className="
              md:col-span-2
              flex justify-start md:justify-end
              "
            >

              <div
                className="
                flex items-center gap-5
                border p-5 rounded-2xl
                backdrop-blur-sm
                "
                style={{
                  backgroundColor:
                    cardBg,

                  borderColor:
                    borderPalette,
                }}
              >

                {/* CIRCLE */}

                <div
                  className="
                  relative w-24 h-24
                  flex items-center justify-center
                  "
                >

                  <svg
                    className="
                    w-full h-full
                    -rotate-90
                    "
                  >

                    <circle
                      cx="48"
                      cy="48"
                      r="38"
                      stroke="rgba(255,255,255,0.05)"
                      strokeWidth="7"
                      fill="transparent"
                    />

                    <circle
                      cx="48"
                      cy="48"
                      r="38"
                      stroke={accentColor}
                      strokeWidth="7"
                      fill="transparent"
                      strokeDasharray={239}
                      strokeDashoffset={
                        239 -
                        (239 * progress) / 100
                      }
                      strokeLinecap="round"
                    />

                  </svg>

                  <span
                    className="
                    absolute text-sm
                    font-extrabold
                    "
                  >
                    {completedCount}/{totalTopics}
                  </span>

                </div>

                <div>

                  <p
                    className="
                    text-[10px]
                    font-bold
                    uppercase
                    tracking-widest
                    "
                    style={{
                      color: textSecondary,
                    }}
                  >
                    Graph Progress
                  </p>

                  <h4
                    className="
                    text-xl
                    font-black
                    "
                  >
                    DSA Graph Sheet
                  </h4>

                </div>

              </div>

            </div>

          </div>

          {/* TOP NAVBAR */}

          <div
            className="
            flex gap-4
            overflow-x-auto
            pb-2
            "
          >

            {
              graphTopics.map((topic) => (

                <button
                  key={topic.id}
                  onClick={() =>
                    document
                      .getElementById(topic.id)
                      ?.scrollIntoView({
                        behavior: "smooth",
                        block: "start",
                      })
                  }
                  className="
                  shrink-0
                  flex items-center gap-2
                  px-5 py-3
                  rounded-2xl border
                  text-sm font-black
                  uppercase tracking-wide
                  transition-all
                  "
                  style={{
                    backgroundColor:
                      cardBg,

                    borderColor:
                      borderPalette,

                    color: textPrimary,
                  }}
                >

                  <PlayCircle
                    size={16}
                    style={{
                      color: accentColor,
                    }}
                  />

                  {topic.title}

                </button>
              ))
            }

          </div>

          {/* TOPICS */}

          <div className="flex flex-col gap-6">

            {
              graphTopics.map((topic) => {

                const isOpen =
                  expandedTopics[topic.id];

                return (

                  <div
                    key={topic.id}
                    id={topic.id}
                    className="
                    rounded-2xl border
                    overflow-hidden
                    backdrop-blur-sm
                    "
                    style={{
                      borderColor:
                        borderPalette,

                      backgroundColor:
                        cardBg,
                    }}
                  >

                    {/* HEADER */}

                    <button
                      onClick={() =>
                        toggleTopic(topic.id)
                      }
                      className="
                      w-full
                      flex items-center justify-between
                      p-6 text-left
                      "
                    >

                      <div
                        className="
                        flex items-center gap-5
                        "
                      >

                        <button
                          onClick={(e) =>
                            toggleCompleted(
                              e,
                              topic.id
                            )
                          }
                          className="
                          shrink-0
                          "
                          style={{
                            color:
                              completedTopics[
                                topic.id
                              ]
                                ? accentColor
                                : textPrimary,
                          }}
                        >

                          <CheckCircle
                            size={24}
                            fill={
                              completedTopics[
                                topic.id
                              ]
                                ? `${accentColor}30`
                                : "transparent"
                            }
                          />

                        </button>

                        <div>

                          <h2
                            className="
                            text-xl sm:text-2xl
                            font-black
                            "
                          >
                            {topic.title}
                          </h2>

                          <p
                            className="
                            text-xs uppercase
                            tracking-widest
                            mt-2
                            "
                            style={{
                              color:
                                textSecondary,
                            }}
                          >
                            Theory + Whiteboard + Code
                          </p>

                        </div>

                      </div>

                      <div
                        className="
                        flex items-center gap-4
                        "
                      >

                        <span
                          className={`
                          text-[10px]
                          uppercase
                          tracking-widest
                          font-bold
                          px-2.5 py-1
                          rounded-md
                          ${getDifficultyColor(
                            topic.difficulty
                          )}
                          `}
                        >
                          {topic.difficulty}
                        </span>

                        {
                          isOpen
                          ?
                          <ChevronDown
                            size={22}
                            style={{
                              color:
                                accentColor,
                            }}
                          />
                          :
                          <ChevronRight
                            size={22}
                            style={{
                              color:
                                accentColor,
                            }}
                          />
                        }

                      </div>

                    </button>

                    {/* BODY */}

                    {isOpen && (

                      <div
                        className="
                        border-t
                        p-6
                        flex flex-col gap-8
                        "
                        style={{
                          borderColor:
                            borderPalette,
                        }}
                      >

                        {/* THEORY */}

                        <div>

                          <div
                            className="
                            flex items-center gap-2
                            mb-4
                            "
                          >

                            <BookOpen
                              size={22}
                              style={{
                                color:
                                  accentColor,
                              }}
                            />

                            <h3
                              className="
                              text-xl font-black
                              "
                            >
                              Theory
                            </h3>

                          </div>

                          <div
                            className="
                            rounded-2xl
                            p-5
                            whitespace-pre-wrap
                            leading-7
                            text-[14px]
                            "
                            style={{
                              backgroundColor:
                                isDark
                                  ? "#0d1117"
                                  : "#f8fafc",

                              color:
                                textPrimary,
                            }}
                          >
                            {topic.theory}
                          </div>

                        </div>

                        {/* WHITEBOARD */}

                        <div>

                          <div
                            className="
                            flex items-center gap-2
                            mb-4
                            "
                          >

                            <PenTool
                              size={22}
                              style={{
                                color:
                                  accentColor,
                              }}
                            />

                            <h3
                              className="
                              text-xl font-black
                              "
                            >
                              Visual Whiteboard
                            </h3>

                          </div>

                          <div
                            className="
                            h-[650px]
                            rounded-2xl
                            overflow-hidden border
                            "
                            style={{
                              borderColor:
                                borderPalette,
                            }}
                          >

                            <Excalidraw
                              theme={
                                isDark
                                  ? "dark"
                                  : "light"
                              }
                            />

                          </div>

                        </div>

                        {/* CODE */}

                        <div>

                          {/* TABS */}

                          <div
                            className="
                            flex flex-wrap gap-3
                            mb-5
                            "
                          >

                            {
                              [
                                "java",
                                "cpp",
                                "python",
                              ].map((lang) => (

                                <button
                                  key={lang}
                                  onClick={() =>
                                    setActiveLanguage(
                                      lang
                                    )
                                  }
                                  className={`
                                  px-4 py-2
                                  rounded-xl
                                  text-sm font-bold
                                  uppercase
                                  transition-all
                                  ${
                                    activeLanguage ===
                                    lang
                                      ? "bg-emerald-500 text-black"
                                      : isDark
                                      ? "bg-white/5"
                                      : "bg-gray-100"
                                  }
                                  `}
                                >
                                  {lang}
                                </button>
                              ))
                            }

                          </div>

                          {/* CODE BLOCK */}

                          <div
                            className="
                            rounded-2xl
                            overflow-hidden
                            border
                            "
                            style={{
                              borderColor:
                                borderPalette,
                            }}
                          >

                            {/* HEADER */}

                            <div
                              className="
                              px-5 py-4
                              border-b
                              flex items-center justify-between
                              "
                              style={{
                                borderColor:
                                  borderPalette,

                                backgroundColor:
                                  isDark
                                    ? "rgba(0,0,0,0.3)"
                                    : "#f8fafc",
                              }}
                            >

                              <div
                                className="
                                flex items-center gap-2
                                "
                              >

                                <Code2
                                  size={20}
                                  style={{
                                    color:
                                      accentColor,
                                  }}
                                />

                                <span
                                  className="
                                  text-sm font-bold
                                  uppercase
                                  "
                                >
                                  {
                                    activeLanguage
                                  }{" "}
                                  Code
                                </span>

                              </div>

                              <button
                                onClick={(e) => {
                                  e.stopPropagation();

                                  window.open(
                                    topic.article,
                                    "_blank"
                                  );
                                }}
                                className="
                                flex items-center gap-2
                                text-xs uppercase
                                "
                                style={{
                                  color:
                                    accentColor,
                                }}
                              >

                                Open Problem

                                <ExternalLink
                                  size={14}
                                />

                              </button>

                            </div>

                            {/* BODY */}

                            <pre
                              className={`
                              overflow-x-auto
                              p-5
                              text-[13px]
                              leading-6
                              font-mono
                              ${
                                isDark
                                  ? "bg-black text-emerald-300"
                                  : "bg-white text-black"
                              }
                              `}
                            >

                              <code>

                                {
                                  activeLanguage ===
                                  "java"
                                    ? topic.java
                                    : activeLanguage ===
                                      "cpp"
                                    ? topic.cpp
                                    : topic.python
                                }

                              </code>

                            </pre>

                          </div>

                        </div>

                        {/* FOOTER */}

                        <div
                          className="
                          rounded-2xl
                          p-5
                          flex items-center gap-4
                          "
                          style={{
                            backgroundColor:
                              isDark
                                ? "rgba(16,185,129,0.08)"
                                : "#fce7f3",
                          }}
                        >

                          <Trophy
                            size={22}
                            style={{
                              color:
                                accentColor,
                            }}
                          />

                          <div>

                            <h3
                              className="
                              font-bold
                              "
                            >
                              Practice Daily
                            </h3>

                            <p
                              className="
                              mt-1 text-sm
                              "
                              style={{
                                color:
                                  textSecondary,
                              }}
                            >
                              Master graph algorithms
                              visually and crack coding
                              interviews faster.
                            </p>

                          </div>

                        </div>

                      </div>
                    )}

                  </div>
                );
              })
            }

          </div>

        </div>

      </div>
    </>
  );
}

export default Graph;