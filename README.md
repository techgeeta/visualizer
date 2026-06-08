# ⚡ Algorithm Visualizer

> An interactive, animated web application that helps students understand how different algorithms work through step-by-step visualization.

![React](https://img.shields.io/badge/React-19-blue)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9-blue)
![Tailwind CSS](https://img.shields.io/badge/TailwindCSS-4-blue)
![License](https://img.shields.io/badge/License-MIT-green)

---

## 📋 Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Algorithms Included](#algorithms-included)
- [Technical Stack](#technical-stack)
- [Project Structure](#project-structure)
- [Installation & Setup](#installation--setup)
- [Usage Guide](#usage-guide)
- [Screenshots](#screenshots)
- [Future Enhancements](#future-enhancements)
- [Viva Questions & Answers](#viva-questions--answers)
- [Contributing](#contributing)
- [License](#license)

---

## 🎯 Overview

**Algorithm Visualizer** is a comprehensive educational web application designed to help students and developers understand how various algorithms work through beautiful, animated, step-by-step visualizations. The application covers **12+ algorithms** across **4 major categories**: Sorting, Searching, Pathfinding, and Recursion.

### Why This Project?

- Students often struggle to understand algorithm behavior from textbooks alone
- Visual learning dramatically improves comprehension and retention
- Interactive controls allow experimentation with different inputs and speeds
- Code snippets in multiple languages bridge theory to implementation

---

## ✨ Features

### Core Features
| Feature | Description |
|---------|-------------|
| 📊 **Sorting Visualizer** | Animated bar charts for Bubble, Selection, Insertion, Merge, Quick Sort |
| 🔍 **Searching Visualizer** | Linear and Binary search with step-by-step animation |
| 🗺️ **Pathfinding Visualizer** | Interactive grid for BFS, DFS, Dijkstra's Algorithm |
| 🔄 **Recursion Visualizer** | Call stack visualization for Factorial, Fibonacci, Tower of Hanoi |

### UI/UX Features
| Feature | Description |
|---------|-------------|
| 🌗 **Dark/Light Theme** | Toggle between themes with glassmorphism effects |
| 🔊 **Sound Effects** | Audio feedback mapped to data values during sorting |
| ⚡ **Speed Control** | Adjustable animation speed from slow to fast |
| 📱 **Responsive Design** | Works on desktop, tablet, and mobile |
| 🔔 **Toast Notifications** | Animated status messages |
| ⬛ **Fullscreen Mode** | Immersive visualization experience |
| ▶⏸ **Play/Pause/Stop** | Complete visualization controls |

### Educational Features
| Feature | Description |
|---------|-------------|
| 📚 **Algorithm Info** | Definition, working principle, advantages, disadvantages |
| 📊 **Complexity Analysis** | Best, average, worst time + space complexity |
| 📝 **Pseudocode** | Readable pseudocode for each algorithm |
| 💻 **Code Snippets** | Implementations in C++, Java, and JavaScript |
| 🌍 **Real-World Apps** | Practical applications of each algorithm |
| 📈 **Comparison Table** | Side-by-side complexity comparison |

---

## 🧮 Algorithms Included

### 1. Sorting Algorithms (5)
| Algorithm | Best | Average | Worst | Space | Stable |
|-----------|------|---------|-------|-------|--------|
| Bubble Sort | O(n) | O(n²) | O(n²) | O(1) | ✅ |
| Selection Sort | O(n²) | O(n²) | O(n²) | O(1) | ❌ |
| Insertion Sort | O(n) | O(n²) | O(n²) | O(1) | ✅ |
| Merge Sort | O(n log n) | O(n log n) | O(n log n) | O(n) | ✅ |
| Quick Sort | O(n log n) | O(n log n) | O(n²) | O(log n) | ❌ |

### 2. Searching Algorithms (2)
| Algorithm | Best | Average | Worst | Prerequisite |
|-----------|------|---------|-------|-------------|
| Linear Search | O(1) | O(n) | O(n) | None |
| Binary Search | O(1) | O(log n) | O(log n) | Sorted array |

### 3. Pathfinding Algorithms (3)
| Algorithm | Time | Space | Shortest Path | Weighted |
|-----------|------|-------|---------------|----------|
| BFS | O(V+E) | O(V) | ✅ (unweighted) | ❌ |
| DFS | O(V+E) | O(V) | ❌ | ❌ |
| Dijkstra's | O((V+E)logV) | O(V) | ✅ | ✅ |

### 4. Recursion Algorithms (3)
| Algorithm | Time | Space | Type |
|-----------|------|-------|------|
| Factorial | O(n) | O(n) | Linear recursion |
| Fibonacci | O(2ⁿ) | O(n) | Tree recursion |
| Tower of Hanoi | O(2ⁿ) | O(n) | Multi-recursion |

---

## 🛠 Technical Stack

| Technology | Version | Purpose |
|------------|---------|---------|
| React | 19.x | UI framework |
| TypeScript | 5.9.x | Type safety |
| Vite | 7.x | Build tool |
| Tailwind CSS | 4.x | Styling |
| Web Audio API | — | Sound effects |

---

## 📁 Project Structure

```
algorithm-visualizer/
├── index.html                 # Entry HTML file
├── README.md                  # Project documentation
├── DOCUMENTATION.md           # Detailed documentation
├── package.json               # Dependencies
├── vite.config.ts             # Build configuration
├── tsconfig.json              # TypeScript configuration
└── src/
    ├── main.tsx               # Application entry point
    ├── App.tsx                # Main app component + Home page
    ├── index.css              # Global styles + animations
    ├── components/
    │   ├── Toast.tsx           # Toast notification system
    │   ├── AlgorithmInfoPanel.tsx  # Info/Code/Pseudocode panel
    │   ├── SortingVisualizer.tsx   # Sorting algorithms
    │   ├── SearchingVisualizer.tsx # Searching algorithms
    │   ├── PathfindingVisualizer.tsx # Pathfinding algorithms
    │   └── RecursionVisualizer.tsx # Recursion algorithms
    └── utils/
        ├── algorithms.ts      # Algorithm data & metadata
        ├── helpers.ts         # Utility functions
        └── cn.ts              # Class name utilities
```

---

## 🚀 Installation & Setup

### Prerequisites
- Node.js 18+ installed
- npm or yarn package manager

### Steps

```bash
# 1. Clone the repository
git clone <repository-url>
cd algorithm-visualizer

# 2. Install dependencies
npm install

# 3. Start development server
npm run dev

# 4. Build for production
npm run build

# 5. Preview production build
npm run preview
```

### Deployment

The built application is a single HTML file (`dist/index.html`) that can be:
- Served by any static file server
- Deployed to GitHub Pages, Netlify, or Vercel
- Opened directly in a browser (with some limitations)

---

## 📖 Usage Guide

### Sorting Visualizer
1. Select a sorting algorithm from the dropdown
2. Adjust array size (5-100 elements)
3. Set animation speed
4. Click "Randomize" for a new array
5. Click "Start" to begin visualization
6. Use Pause/Stop controls as needed
7. View code, pseudocode, and info in the side panel

### Searching Visualizer
1. Choose Linear or Binary search
2. Adjust array size and speed
3. Set the target value to search for
4. Click "Search" to start
5. Watch the step-by-step search process

### Pathfinding Visualizer
1. Select BFS, DFS, or Dijkstra's
2. Use draw mode to place walls, start, or end nodes
3. Click "Maze" for random obstacle generation
4. Click "Visualize" to see the algorithm find a path
5. Observe visited nodes and shortest path

### Recursion Visualizer
1. Choose Factorial, Fibonacci, or Tower of Hanoi
2. Adjust the input value (n)
3. Click "Visualize" to see the recursive call stack
4. Watch calls unfold and results propagate back

---

## 🔮 Future Enhancements

1. **More Algorithms**: Heap Sort, Radix Sort, Counting Sort, A* pathfinding
2. **Data Structures**: BST, AVL Tree, Hash Table, Linked List visualization
3. **Graph Algorithms**: Kruskal's, Prim's, Bellman-Ford, Floyd-Warshall
4. **Competitions Mode**: Timed algorithm challenges
5. **Collaborative Mode**: Share visualizations with others
6. **Step-by-Step Mode**: Forward/backward stepping through execution
7. **Custom Input**: Allow users to enter their own arrays
8. **Performance Metrics**: Real-time comparison of algorithm performance
9. **Export**: Save visualization as GIF or video
10. **Accessibility**: Screen reader support, keyboard navigation

---

## 📝 Viva Questions & Answers

### Q1: What is the purpose of this project?
**A:** To provide an interactive visual learning tool that helps students understand how algorithms work through animated step-by-step execution, making abstract concepts tangible and easier to comprehend.

### Q2: Which algorithms are implemented?
**A:** 12+ algorithms across 4 categories: Sorting (Bubble, Selection, Insertion, Merge, Quick), Searching (Linear, Binary), Pathfinding (BFS, DFS, Dijkstra's), and Recursion (Factorial, Fibonacci, Tower of Hanoi).

### Q3: What is the time complexity of Merge Sort and why?
**A:** O(n log n) in all cases. The array is divided in half recursively (log n levels), and at each level, all n elements are merged, giving O(n × log n).

### Q4: How does Binary Search work?
**A:** Binary Search works on sorted arrays by comparing the target with the middle element. If they match, we're done. If target < middle, search left half; if target > middle, search right half. This halves the search space each step, giving O(log n).

### Q5: What is BFS and how is it different from DFS?
**A:** BFS (Breadth-First Search) explores all neighbors at the current depth before moving deeper, using a queue. DFS (Depth-First Search) goes as deep as possible before backtracking, using a stack. BFS guarantees shortest path in unweighted graphs; DFS does not.

### Q6: Explain Dijkstra's Algorithm.
**A:** Dijkstra's finds the shortest path in weighted graphs with non-negative edges. It maintains a distance table, uses a priority queue to always process the closest unvisited node, and relaxes edges to update shorter distances.

### Q7: What is recursion?
**A:** Recursion is a technique where a function calls itself to solve smaller sub-problems. It requires a base case (stopping condition) and a recursive case. Each call adds a frame to the call stack.

### Q8: Why is naive Fibonacci O(2^n)?
**A:** Each call branches into two sub-calls (fib(n-1) and fib(n-2)), creating a binary tree of calls. Many sub-problems are computed repeatedly, leading to exponential growth. This can be optimized with memoization to O(n).

### Q9: What is glassmorphism?
**A:** Glassmorphism is a UI design trend using frosted-glass effects with backdrop blur, transparency, and subtle borders to create depth and visual hierarchy in the interface.

### Q10: What technologies did you use?
**A:** React 19 for UI components, TypeScript for type safety, Vite for fast builds, Tailwind CSS 4 for styling, and the Web Audio API for sound effects. No backend is required.

### Q11: How does the sorting animation work?
**A:** Each sorting algorithm is implemented with async/await and delay functions. The array state (comparing, swapping, sorted) is tracked for each element, and React re-renders the bar chart on each state update, creating smooth animations.

### Q12: What is the space complexity of Quick Sort?
**A:** O(log n) average for the recursion stack depth. In the worst case (already sorted with bad pivot), it becomes O(n). The sorting is done in-place.

### Q13: How is the pathfinding grid implemented?
**A:** It's a 2D array of cells with types (empty, wall, start, end, visited, path). Mouse events handle drawing. Each pathfinding algorithm modifies cell states with delays to animate the traversal.

### Q14: What makes this project suitable for production?
**A:** Modular component architecture, TypeScript type safety, responsive design, error handling, clean code with comments, proper state management, and optimized build output.

### Q15: How would you improve performance for large datasets?
**A:** Use Web Workers for algorithm execution, virtual rendering for large arrays, requestAnimationFrame for smoother animations, Canvas API instead of DOM elements, and memoization for recursive algorithms.

---

## 📄 License

MIT License — Free to use, modify, and distribute.

---

## 👨‍💻 Authors

Algorithm Visualizer — College Major Project 2025

---

*Built with ❤️ for learning*
