// ========================================
// Algorithm Visualizer - Main Application
// ========================================
import { useState, useEffect } from "react";
import { ToastProvider } from "./components/Toast";
import SortingVisualizer from "./components/SortingVisualizer";
import SearchingVisualizer from "./components/SearchingVisualizer";
import PathfindingVisualizer from "./components/PathfindingVisualizer";
import RecursionVisualizer from "./components/RecursionVisualizer";

type Section = "home" | "sorting" | "searching" | "pathfinding" | "recursion";

function AppContent() {
  const [activeSection, setActiveSection] = useState<Section>("home");
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  // Apply theme
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  const toggleTheme = () => setTheme((t) => (t === "dark" ? "light" : "dark"));

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen();
      setIsFullscreen(true);
    } else {
      document.exitFullscreen();
      setIsFullscreen(false);
    }
  };

  const sections: { id: Section; label: string; icon: string; desc: string }[] =
    [
      {
        id: "sorting",
        label: "Sorting",
        icon: "📊",
        desc: "Bubble, Selection, Insertion, Merge, Quick Sort",
      },
      {
        id: "searching",
        label: "Searching",
        icon: "🔍",
        desc: "Linear Search, Binary Search",
      },
      {
        id: "pathfinding",
        label: "Pathfinding",
        icon: "🗺️",
        desc: "BFS, DFS, Dijkstra's Algorithm",
      },
      {
        id: "recursion",
        label: "Recursion",
        icon: "🔄",
        desc: "Factorial, Fibonacci, Tower of Hanoi",
      },
    ];

  return (
    <div className="min-h-screen flex flex-col">
      {/* ========== NAVBAR ========== */}
      <nav
        className="glass sticky top-0 z-50 border-b"
        style={{ borderColor: "var(--border-light)" }}
      >
        <div className="max-w-7xl mx-auto px-5 h-16 flex items-center justify-between">
          {/* Logo & hamburger */}
          <div className="flex items-center gap-3">
            <button
              className="lg:hidden p-1 rounded"
              onClick={() => setSidebarOpen(!sidebarOpen)}
              style={{ color: "var(--text-primary)" }}
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </svg>
            </button>
            <button
              onClick={() => setActiveSection("home")}
              className="flex items-center gap-2 group cursor-pointer"
            >
              <div
                className="w-9 h-9 rounded-lg flex items-center justify-center text-lg"
                style={{
                  background: "linear-gradient(135deg, #6366f1, #818cf8)",
                }}
              >
                ⚡
              </div>
              <div className="hidden sm:block">
                <h1
                  className="text-base font-bold leading-tight"
                  style={{ color: "var(--text-primary)" }}
                >
                  Algorithm Visualizer
                </h1>
                <p
                  className="text-[10px] leading-tight"
                  style={{ color: "var(--text-muted)" }}
                >
                  Interactive Learning Tool
                </p>
              </div>
            </button>
          </div>

          {/* Desktop Nav Links */}
          <div className="hidden lg:flex items-center gap-10">
            {sections.map((s) => (
              <button
                key={s.id}
                onClick={() => setActiveSection(s.id)}
                className={`nav-link px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                  activeSection === s.id ? "active" : ""
                }`}
                style={{
                  color:
                    activeSection === s.id
                      ? "var(--accent-secondary)"
                      : "var(--text-secondary)",
                  background:
                    activeSection === s.id ? "var(--accent-glow)" : undefined,
                }}
              >
                {s.icon} {s.label}
              </button>
            ))}
          </div>

          {/* Controls */}
          <div className="flex items-center gap-4">
            <button
              onClick={() => setSoundEnabled(!soundEnabled)}
              className="p-2 rounded-lg transition-all cursor-pointer hover:bg-white/5"
              title={soundEnabled ? "Mute" : "Unmute"}
              style={{ color: "var(--text-secondary)" }}
            >
              {soundEnabled ? "🔊" : "🔇"}
            </button>
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg transition-all cursor-pointer hover:bg-white/5"
              title="Toggle theme"
              style={{ color: "var(--text-secondary)" }}
            >
              {theme === "dark" ? "☀️" : "🌙"}
            </button>
            <button
              onClick={toggleFullscreen}
              className="p-2 rounded-lg transition-all cursor-pointer hover:bg-white/5 hidden sm:block"
              title="Toggle fullscreen"
              style={{ color: "var(--text-secondary)" }}
            >
              {isFullscreen ? "⬜" : "⬛"}
            </button>
          </div>
        </div>
      </nav>

      {/* ========== MOBILE SIDEBAR ========== */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-40 lg:hidden ">
          <div
            className="absolute inset-0 bg-black/50"
            onClick={() => setSidebarOpen(false)}
          />
          <div className="absolute left-0 top-10 bottom-0 w-72 glass animate-slide-in-left p-4 pt-16">
            <h2
              className="text-lg font-bold mb-4"
              style={{ color: "var(--text-primary)" }}
            >
              Navigation
            </h2>
            <div className="space-y-2">
              <button
                onClick={() => {
                  setActiveSection("home");
                  setSidebarOpen(false);
                }}
                className="w-full text-left px-4 py-3 rounded-lg text-sm font-medium"
                style={{
                  color: "var(--text-secondary)",
                  background:
                    activeSection === "home" ? "var(--accent-glow)" : undefined,
                }}
              >
                🏠 Home
              </button>
              {sections.map((s) => (
                <button
                  key={s.id}
                  onClick={() => {
                    setActiveSection(s.id);
                    setSidebarOpen(false);
                  }}
                  className="w-full text-left px-4 py-3 rounded-lg text-sm font-medium"
                  style={{
                    color:
                      activeSection === s.id
                        ? "var(--accent-secondary)"
                        : "var(--text-secondary)",
                    background:
                      activeSection === s.id ? "var(--accent-glow)" : undefined,
                  }}
                >
                  {s.icon} {s.label}
                  <p
                    className="text-xs mt-0.5"
                    style={{ color: "var(--text-muted)" }}
                  >
                    {s.desc}
                  </p>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ========== MAIN CONTENT ========== */}
      <main className="">
        {activeSection === "home" && (
          <HomePage onNavigate={setActiveSection} sections={sections} />
        )}
        {activeSection === "sorting" && (
          <SortingVisualizer soundEnabled={soundEnabled} />
        )}
        {activeSection === "searching" && (
          <SearchingVisualizer soundEnabled={soundEnabled} />
        )}
        {activeSection === "pathfinding" && (
          <PathfindingVisualizer soundEnabled={soundEnabled} />
        )}
        {activeSection === "recursion" && (
          <RecursionVisualizer soundEnabled={soundEnabled} />
        )}
      </main>

      {/* ========== FOOTER ========== */}
      <footer
        className="glass border-t py-4 mt-auto"
        style={{ borderColor: "var(--border-light)" }}
      >
        <div className="max-w-[1600px] mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-xs" style={{ color: "var(--text-muted)" }}>
            © 2026 Algorithm Visualizer — Interactive Learning Tool
          </p>
          <div
            className="flex items-center gap-4 text-xs"
            style={{ color: "var(--text-muted)" }}
          >
            <span>Developed by Rohit | Dipesh | Saurabh | Devendra</span>
            <span>•</span>
            <span>College Project</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

// ========================================
// HOME PAGE
// ========================================
function HomePage({
  onNavigate,
  sections,
}: {
  onNavigate: (s: Section) => void;
  sections: { id: Section; label: string; icon: string; desc: string }[];
}) {
  const features = [
    {
      icon: "🎯",
      title: "Step-by-Step Tracing",
      desc: "Pause, advance, and inspect memory allocation exactly when comparisons execute",
    },
    {
      icon: "⚡",
      title: "Precision Animation Speed",
      desc: "Real-time timeline controller enabling microsecond-level smooth transitions",
    },
    {
      icon: "🔊",
      title: "Auditory Data Sonification",
      desc: "Live array inspection mapped to customizable high-fidelity audio frequencies",
    },
    {
      icon: "📱",
      title: "Responsive Workspace",
      desc: "Flawlessly optimized desktop dashboard + tactile touch matrices for mobile screens",
    },
    {
      icon: "🌗",
      title: "Dynamic Ambient Palette",
      desc: "Toggle high-contrast premium dark neon themes with custom multi-layer glass blurs",
    },
    {
      icon: "💻",
      title: "Multi-Language Implementation",
      desc: "Compare abstract pseudocode directly alongside raw C++, Java, and modern ES6+",
    },
  ];

  const stats = [
    { value: "12+", label: "Algorithms" },
    { value: "3", label: "Languages" },
    { value: "4", label: "Categories" },
    { value: "∞", label: "Learning Paths" },
  ];

  return (
    <div className="">
      {/* Stunning Hero Section */}
      <div className="flex flex-col items-center gap-10 text-center">
        {/* Subtle decorative glow */}
        <div className=" mt-5 rounded-full text-sm font-bold bg-[var(--bg-glass)] border border-[var(--border-color)] text-[var(--accent-secondary)] shadow-md">
          ✨ Interactive Algorithm Visualization Tool
        </div>
        <h1
          className="text-4xl sm:text-5xl lg:text-7xl font-black leading-[1.1]"
          style={{ color: "var(--text-primary)" }}
        >
          Visualize
          <span
            className="block"
            style={{
              background:
                "linear-gradient(135deg, #6366f1 0%, #a855f7 50%, #ec4899 100%)",
              backgroundSize: "200% 200%",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              animation: "gradient-shift 4s ease infinite",
            }}
          >
            Algorithms
          </span>
          <span className=" text-3xl sm:text-4xl lg:text-6xl font-extrabold text-[var(--text-secondary)]">
            in Real-Time
          </span>
        </h1>

        <p className="text-base max-w-[800px] sm:text-lg lg:text-xl text-[var(--text-muted)] leading-relaxed">
          Understand sorting, searching, pathfinding, and recursion algorithms
          through beautiful animated visualizations with interactive controls.
        </p>

        {/* Core Stats Bar */}
        <div className="p-2 text-sm flex gap-6 sm:grid-cols-4 rounded-2xl bg-[var(--bg-glass)] border border-[var(--border-light)] shadow-xl">
          {stats.map((stat, i) => (
            <div key={i} className="relative">
              {i > 0 && (
                <div className="hidden sm:block bg-[var(--border-light)]"></div>
              )}
              <div className="text-xl font-black text-[var(--accent-primary)] tracking-tight">
                {stat.value}
              </div>
              <div className=" font-medium text-[var(--text-muted)] uppercase tracking-wider">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* Hero CTA Block */}
        <div className="flex flex-wrap items-center justify-center gap-4 ">
          <button
            onClick={() => onNavigate("sorting")}
            className="btn-primary text-base px-8 py-4 rounded-xl shadow-lg shadow-indigo-500/25 hover:scale-[1.02] transition-all"
          >
            <span>🚀</span> Launch Interactive Visualizer
          </button>
          <a href="#categories" className="btn-secondary text-base rounded-xl">
            <span>Explore Modules</span> ↓
          </a>
        </div>
      </div>

      {/* Algorithm Categories Container */}
      <div
        id="categories"
        className="my-40 pb-10 relative rounded-2xl flex flex-col items-center border border-[var(--border-light)] bg-[radial-gradient(circle_at_top,rgba(99,102,241,0.15),transparent_45%)]"
      >
        {/* Background Glow */}
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute top-0 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-[var(--accent-glow)] blur-3xl opacity-70" />
          <div className="absolute bottom-0 right-0 h-56 w-56 rounded-full bg-purple-500/10 blur-3xl" />
        </div>

        {/* Heading */}
        <div className="p-20 text-center relative z-10 max-w-2xl">
          <div className="">
            <h2 className="text-[var(--text-primary)] text-4xl font-bold tracking-tight mb-4">
              Select an
              <span className="bg-gradient-to-r from-[var(--accent-primary)] via-[var(--accent-secondary)] to-[var(--accent-tertiary)] bg-clip-text text-transparent">
                {" "}
                Algorithm
              </span>
            </h2>

            <p className=" text-[var(--text-secondary)]">
              Explore immersive visual sandboxes designed for mastering data
              structures and algorithmic thinking through smooth animations and
              interactive controls.
            </p>
          </div>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 relative z-10 w-full max-w-6xl px-5">
          {sections.map((s, i) => (
            <button
              key={s.id}
              onClick={() => onNavigate(s.id)}
              className="group rounded-2xl p-4 border border-[var(--border-light)] bg-[var(--bg-glass)] backdrop-blur-2xl transition-all duration-500 hover:-translate-y-2 hover:border-[var(--border-glow)] hover:shadow-[0_0_40px_rgba(99,102,241,0.25)]"
              style={{
                animationDelay: `${i * 0.08}s`,
              }}
            >
              {/* Hover Gradient */}
              <div className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/10 via-violet-500/5 to-fuchsia-500/10" />
              </div>

              {/* Glow Orb */}
              <div className="absolute -top-10 -right-10 h-28 w-28 rounded-full bg-[var(--accent-glow)] blur-3xl opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

              <div className="flex flex-col items-start">
                {/* Icon */}
                <div className="w-10 h-10 absolute -top-4 -left-4  p-2 rounded-2xl border border-[var(--border-light)] bg-gradient-to-br from-[var(--bg-secondary)] to-[var(--bg-tertiary)] shadow-inner transition-all duration-500 group-hover:scale-110 group-hover:rotate-3">
                  {s.icon}
                </div>

                {/* Title */}
                <h3 className="text-xl font-extrabold tracking-tight text-[var(--text-primary)] transition-colors duration-300 group-hover:text-[var(--accent-secondary)]">
                  {s.label}
                </h3>

                {/* Description */}
                <p className="text-sm text-[var(--text-secondary)]">{s.desc}</p>
              </div>

              {/* Footer */}
              <div className="mt-8 flex items-center justify-between border-t border-[var(--border-light)] pt-4">
                <span className="text-sm font-semibold text-[var(--accent-primary)]">
                  Launch Studio
                </span>

                <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-light)] bg-[var(--bg-glass-light)] transition-all duration-300 group-hover:translate-x-1 group-hover:bg-[var(--accent-primary)] group-hover:text-white">
                  →
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Advanced Features */}
      <div className="my-20">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-black tracking-tight text-[var(--text-primary)]">
            Engineered for Precision
          </h2>
          <p className="text-sm text-[var(--text-muted)] mt-2">
            A production-ready UI built to turn high-level theory into highly
            legible components
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 max-w-4xl mx-auto">
          {features.map((f, i) => (
            <div
              key={i}
              className="glass rounded-xl p-5 border border-[var(--border-light)] hover:border-[var(--border-color)] transition-all"
            >
              <div className="text-xl mb-3">{f.icon}</div>
              <h4 className="text-sm font-bold text-[var(--text-primary)]">
                {f.title}
              </h4>
              <p className="text-xs text-[var(--text-muted)] mt-1.5 leading-relaxed">
                {f.desc}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Simulation Execution Walkthrough */}
      <div className="mb-20">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-black tracking-tight text-[var(--text-primary)]">
            How the Simulation Works
          </h2>
          <p className="text-sm text-[var(--text-muted)] mt-2">
            From mathematical logic directly down into beautifully rendered web
            components
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          {[
            {
              step: "01",
              title: "State Initialization",
              desc: "Randomized generators prepare clean input structures to reflect target search parameters.",
            },
            {
              step: "02",
              title: "Asynchronous Await Loops",
              desc: "Custom timing wrappers pause the execution stack to let the UI track every iterative swap cleanly.",
            },
            {
              step: "03",
              title: "Contextual Propagation",
              desc: "Live output updates variables, audio nodes, and code block highlight intervals instantly.",
            },
          ].map((item, i) => (
            <div key={i} className="text-center relative">
              <div className="text-xs font-mono font-black text-[var(--accent-secondary)] bg-[var(--accent-glow)] px-2 py-1 rounded-md inline-block mb-3 border border-[var(--border-color)]">
                {item.step}
              </div>
              <h4 className="text-sm font-bold text-[var(--text-primary)]">
                {item.title}
              </h4>
              <p className="text-xs text-[var(--text-muted)] mt-2 leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Premium Big O Cheat Sheet */}
      <div className="mb-16">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-black tracking-tight text-[var(--text-primary)]">
            Algorithmic Complexity Matrix
          </h2>
          <p className="text-sm text-[var(--text-muted)] mt-2">
            Theoretical constraints summarized across all integrated visualizer
            suites
          </p>
        </div>

        <div className="glass rounded-2xl overflow-hidden border border-[var(--border-light)] shadow-2xl">
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr className="bg-[var(--bg-secondary)] border-b border-[var(--border-light)]">
                  <th className="text-left px-5 py-4 font-bold text-[var(--text-secondary)] uppercase tracking-wider">
                    Algorithm
                  </th>
                  <th className="text-center px-5 py-4 font-bold text-[var(--text-secondary)] uppercase tracking-wider">
                    Best Case
                  </th>
                  <th className="text-center px-5 py-4 font-bold text-[var(--text-secondary)] uppercase tracking-wider">
                    Average Case
                  </th>
                  <th className="text-center px-5 py-4 font-bold text-[var(--text-secondary)] uppercase tracking-wider">
                    Worst Case
                  </th>
                  <th className="text-center px-5 py-4 font-bold text-[var(--text-secondary)] uppercase tracking-wider">
                    Space Allocation
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border-light)]">
                {[
                  ["Bubble Sort", "O(n)", "O(n²)", "O(n²)", "O(1)"],
                  ["Selection Sort", "O(n²)", "O(n²)", "O(n²)", "O(1)"],
                  ["Insertion Sort", "O(n)", "O(n²)", "O(n²)", "O(1)"],
                  [
                    "Merge Sort",
                    "O(n log n)",
                    "O(n log n)",
                    "O(n log n)",
                    "O(n)",
                  ],
                  [
                    "Quick Sort",
                    "O(n log n)",
                    "O(n log n)",
                    "O(n²)",
                    "O(log n)",
                  ],
                  ["Linear Search", "O(1)", "O(n)", "O(n)", "O(1)"],
                  ["Binary Search", "O(1)", "O(log n)", "O(log n)", "O(1)"],
                  [
                    "Breadth-First Search",
                    "O(1)",
                    "O(V + E)",
                    "O(V + E)",
                    "O(V)",
                  ],
                  [
                    "Depth-First Search",
                    "O(1)",
                    "O(V + E)",
                    "O(V + E)",
                    "O(V)",
                  ],
                  [
                    "Dijkstra's Algorithm",
                    "O(V + E)",
                    "O((V+E) log V)",
                    "O(V²)",
                    "O(V)",
                  ],
                ].map((row, i) => (
                  <tr
                    key={i}
                    className="hover:bg-[var(--bg-glass-hover)] transition-colors"
                  >
                    <td className="px-5 py-3.5 font-bold text-[var(--text-primary)]">
                      {row[0]}
                    </td>
                    <td className="px-5 py-3.5 text-center">
                      <span className="complexity-badge bg-green-500/10 text-green-400 border-green-500/20">
                        {row[1]}
                      </span>
                    </td>
                    <td className="px-5 py-3.5 text-center">
                      <span className="complexity-badge bg-yellow-500/10 text-yellow-400 border-yellow-500/20">
                        {row[2]}
                      </span>
                    </td>
                    <td className="px-5 py-3.5 text-center">
                      <span className="complexity-badge bg-red-500/10 text-red-400 border-red-500/20">
                        {row[3]}
                      </span>
                    </td>
                    <td className="px-5 py-3.5 text-center">
                      <span className="complexity-badge bg-blue-500/10 text-blue-400 border-blue-500/20">
                        {row[4]}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
    // <div className="animate-fade-in">
    //   {/* Stunning Hero Section */}
    //   <div className="text-center py-12 lg:py-24 relative">
    //     {/* Subtle decorative glow */}
    //     <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold mb-6 bg-[var(--bg-glass)] border border-[var(--border-color)] text-[var(--accent-secondary)] shadow-md">
    //       ✨ Interactive Algorithm Visualization Tool
    //     </div>

    //     <h1
    //       className="text-4xl sm:text-5xl lg:text-7xl font-black mb-6 leading-[1.1]"
    //       style={{ color: "var(--text-primary)" }}
    //     >
    //       Visualize
    //       <span
    //         className="block mt-2"
    //         style={{
    //           background:
    //             "linear-gradient(135deg, #6366f1 0%, #a855f7 50%, #ec4899 100%)",
    //           backgroundSize: "200% 200%",
    //           WebkitBackgroundClip: "text",
    //           WebkitTextFillColor: "transparent",
    //           animation: "gradient-shift 4s ease infinite",
    //         }}
    //       >
    //         Algorithms
    //       </span>
    //       <span className="block text-3xl sm:text-4xl lg:text-6xl font-extrabold mt-2 text-[var(--text-secondary)]">
    //         in Real-Time
    //       </span>
    //     </h1>

    //     <p className="text-base sm:text-lg lg:text-xl max-w-3xl mx-auto text-[var(--text-muted)] leading-relaxed flex justify-center">
    //       Understand sorting, searching, pathfinding, and recursion algorithms
    //       through beautiful animated visualizations with interactive controls.
    //     </p>

    //     {/* Core Stats Bar */}
    //     <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 max-w-4xl mx-auto mb-12 p-4 rounded-2xl bg-[var(--bg-glass)] border border-[var(--border-light)] shadow-xl">
    //       {stats.map((stat, i) => (
    //         <div key={i} className="text-center relative">
    //           {i > 0 && (
    //             <div className="hidden sm:block absolute left-0 top-1/4 bottom-1/4 w-[1px] bg-[var(--border-light)]"></div>
    //           )}
    //           <div className="text-3xl lg:text-4xl font-black text-[var(--accent-primary)] tracking-tight">
    //             {stat.value}
    //           </div>
    //           <div className="text-xs font-medium text-[var(--text-muted)] uppercase tracking-wider mt-1">
    //             {stat.label}
    //           </div>
    //         </div>
    //       ))}
    //     </div>

    //     {/* Hero CTA Block */}
    //     <div className="flex flex-wrap items-center justify-center gap-4">
    //       <button
    //         onClick={() => onNavigate("sorting")}
    //         className="btn-primary text-base px-8 py-4 rounded-xl shadow-lg shadow-indigo-500/25 hover:scale-[1.02] transition-all"
    //       >
    //         <span>🚀</span> Launch Interactive Visualizer
    //       </button>
    //       <a
    //         href="#categories"
    //         className="btn-secondary text-base px-6 py-4 rounded-xl"
    //       >
    //         <span>Explore Modules</span> ↓
    //       </a>
    //     </div>
    //   </div>

    //   {/* Algorithm Categories Container */}
    //   <div id="categories" className="mb-20 scroll-mt-24">
    //     <div className="text-center mb-10">
    //       <h2 className="text-3xl font-black tracking-tight text-[var(--text-primary)]">
    //         Select an Algorithm Studio
    //       </h2>
    //       <p className="text-sm text-[var(--text-muted)] mt-2">
    //         Fully self-contained interactive sandboxes tailored to distinct
    //         structural patterns
    //       </p>
    //     </div>

    //     <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
    //       {sections.map((s, i) => (
    //         <button
    //           key={s.id}
    //           onClick={() => onNavigate(s.id)}
    //           className="glass-card rounded-2xl p-6 text-left group flex flex-col justify-between h-full"
    //           style={{ animationDelay: `${i * 0.08}s` }}
    //         >
    //           <div>
    //             <div className="w-12 h-12 rounded-xl bg-[var(--bg-secondary)] border border-[var(--border-light)] flex items-center justify-center text-2xl mb-4 group-hover:scale-110 transition-transform">
    //               {s.icon}
    //             </div>
    //             <h3 className="text-lg font-bold text-[var(--text-primary)] group-hover:text-[var(--accent-secondary)] transition-colors">
    //               {s.label}
    //             </h3>
    //             <p className="text-xs leading-relaxed text-[var(--text-muted)] mt-2">
    //               {s.desc}
    //             </p>
    //           </div>

    //           <div className="mt-6 pt-3 border-t border-[var(--border-light)] flex items-center justify-between">
    //             <span className="text-xs font-bold text-[var(--accent-primary)] group-hover:underline">
    //               Launch Studio
    //             </span>
    //             <span className="text-[var(--accent-primary)] group-hover:translate-x-1 transition-transform">
    //               →
    //             </span>
    //           </div>
    //         </button>
    //       ))}
    //     </div>
    //   </div>

    //   {/* Advanced Features */}
    //   <div className="mb-20">
    //     <div className="text-center mb-10">
    //       <h2 className="text-3xl font-black tracking-tight text-[var(--text-primary)]">
    //         Engineered for Precision
    //       </h2>
    //       <p className="text-sm text-[var(--text-muted)] mt-2">
    //         A production-ready UI built to turn high-level theory into highly
    //         legible components
    //       </p>
    //     </div>

    //     <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
    //       {features.map((f, i) => (
    //         <div
    //           key={i}
    //           className="glass rounded-xl p-5 border border-[var(--border-light)] hover:border-[var(--border-color)] transition-all"
    //         >
    //           <div className="text-xl mb-3">{f.icon}</div>
    //           <h4 className="text-sm font-bold text-[var(--text-primary)]">
    //             {f.title}
    //           </h4>
    //           <p className="text-xs text-[var(--text-muted)] mt-1.5 leading-relaxed">
    //             {f.desc}
    //           </p>
    //         </div>
    //       ))}
    //     </div>
    //   </div>

    //   {/* Simulation Execution Walkthrough */}
    //   <div className="mb-20">
    //     <div className="text-center mb-10">
    //       <h2 className="text-3xl font-black tracking-tight text-[var(--text-primary)]">
    //         How the Simulation Works
    //       </h2>
    //       <p className="text-sm text-[var(--text-muted)] mt-2">
    //         From mathematical logic directly down into beautifully rendered web
    //         components
    //       </p>
    //     </div>

    //     <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
    //       {[
    //         {
    //           step: "01",
    //           title: "State Initialization",
    //           desc: "Randomized generators prepare clean input structures to reflect target search parameters.",
    //         },
    //         {
    //           step: "02",
    //           title: "Asynchronous Await Loops",
    //           desc: "Custom timing wrappers pause the execution stack to let the UI track every iterative swap cleanly.",
    //         },
    //         {
    //           step: "03",
    //           title: "Contextual Propagation",
    //           desc: "Live output updates variables, audio nodes, and code block highlight intervals instantly.",
    //         },
    //       ].map((item, i) => (
    //         <div key={i} className="text-center relative">
    //           <div className="text-xs font-mono font-black text-[var(--accent-secondary)] bg-[var(--accent-glow)] px-2 py-1 rounded-md inline-block mb-3 border border-[var(--border-color)]">
    //             {item.step}
    //           </div>
    //           <h4 className="text-sm font-bold text-[var(--text-primary)]">
    //             {item.title}
    //           </h4>
    //           <p className="text-xs text-[var(--text-muted)] mt-2 leading-relaxed">
    //             {item.desc}
    //           </p>
    //         </div>
    //       ))}
    //     </div>
    //   </div>

    //   {/* Premium Big O Cheat Sheet */}
    //   <div className="mb-16">
    //     <div className="text-center mb-10">
    //       <h2 className="text-3xl font-black tracking-tight text-[var(--text-primary)]">
    //         Algorithmic Complexity Matrix
    //       </h2>
    //       <p className="text-sm text-[var(--text-muted)] mt-2">
    //         Theoretical constraints summarized across all integrated visualizer
    //         suites
    //       </p>
    //     </div>

    //     <div className="glass rounded-2xl overflow-hidden border border-[var(--border-light)] shadow-2xl">
    //       <div className="overflow-x-auto">
    //         <table className="w-full text-xs">
    //           <thead>
    //             <tr className="bg-[var(--bg-secondary)] border-b border-[var(--border-light)]">
    //               <th className="text-left px-5 py-4 font-bold text-[var(--text-secondary)] uppercase tracking-wider">
    //                 Algorithm
    //               </th>
    //               <th className="text-center px-5 py-4 font-bold text-[var(--text-secondary)] uppercase tracking-wider">
    //                 Best Case
    //               </th>
    //               <th className="text-center px-5 py-4 font-bold text-[var(--text-secondary)] uppercase tracking-wider">
    //                 Average Case
    //               </th>
    //               <th className="text-center px-5 py-4 font-bold text-[var(--text-secondary)] uppercase tracking-wider">
    //                 Worst Case
    //               </th>
    //               <th className="text-center px-5 py-4 font-bold text-[var(--text-secondary)] uppercase tracking-wider">
    //                 Space Allocation
    //               </th>
    //             </tr>
    //           </thead>
    //           <tbody className="divide-y divide-[var(--border-light)]">
    //             {[
    //               ["Bubble Sort", "O(n)", "O(n²)", "O(n²)", "O(1)"],
    //               ["Selection Sort", "O(n²)", "O(n²)", "O(n²)", "O(1)"],
    //               ["Insertion Sort", "O(n)", "O(n²)", "O(n²)", "O(1)"],
    //               [
    //                 "Merge Sort",
    //                 "O(n log n)",
    //                 "O(n log n)",
    //                 "O(n log n)",
    //                 "O(n)",
    //               ],
    //               [
    //                 "Quick Sort",
    //                 "O(n log n)",
    //                 "O(n log n)",
    //                 "O(n²)",
    //                 "O(log n)",
    //               ],
    //               ["Linear Search", "O(1)", "O(n)", "O(n)", "O(1)"],
    //               ["Binary Search", "O(1)", "O(log n)", "O(log n)", "O(1)"],
    //               [
    //                 "Breadth-First Search",
    //                 "O(1)",
    //                 "O(V + E)",
    //                 "O(V + E)",
    //                 "O(V)",
    //               ],
    //               [
    //                 "Depth-First Search",
    //                 "O(1)",
    //                 "O(V + E)",
    //                 "O(V + E)",
    //                 "O(V)",
    //               ],
    //               [
    //                 "Dijkstra's Algorithm",
    //                 "O(V + E)",
    //                 "O((V+E) log V)",
    //                 "O(V²)",
    //                 "O(V)",
    //               ],
    //             ].map((row, i) => (
    //               <tr
    //                 key={i}
    //                 className="hover:bg-[var(--bg-glass-hover)] transition-colors"
    //               >
    //                 <td className="px-5 py-3.5 font-bold text-[var(--text-primary)]">
    //                   {row[0]}
    //                 </td>
    //                 <td className="px-5 py-3.5 text-center">
    //                   <span className="complexity-badge bg-green-500/10 text-green-400 border-green-500/20">
    //                     {row[1]}
    //                   </span>
    //                 </td>
    //                 <td className="px-5 py-3.5 text-center">
    //                   <span className="complexity-badge bg-yellow-500/10 text-yellow-400 border-yellow-500/20">
    //                     {row[2]}
    //                   </span>
    //                 </td>
    //                 <td className="px-5 py-3.5 text-center">
    //                   <span className="complexity-badge bg-red-500/10 text-red-400 border-red-500/20">
    //                     {row[3]}
    //                   </span>
    //                 </td>
    //                 <td className="px-5 py-3.5 text-center">
    //                   <span className="complexity-badge bg-blue-500/10 text-blue-400 border-blue-500/20">
    //                     {row[4]}
    //                   </span>
    //                 </td>
    //               </tr>
    //             ))}
    //           </tbody>
    //         </table>
    //       </div>
    //     </div>
    //   </div>
    // </div>
  );
}

// ========================================
// APP WRAPPER WITH TOAST PROVIDER
// ========================================
export default function App() {
  return (
    <ToastProvider>
      <AppContent />
    </ToastProvider>
  );
}
