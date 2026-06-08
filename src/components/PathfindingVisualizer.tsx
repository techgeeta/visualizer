// ========================================
// Pathfinding Algorithms Visualizer
// ========================================
import { useState, useRef, useCallback, useEffect } from 'react';
import { pathfindingAlgorithms } from '../utils/algorithms';
import { delay, getSpeedMs } from '../utils/helpers';
import AlgorithmInfoPanel from './AlgorithmInfoPanel';
import { useToast } from './Toast';

type PathAlgo = 'bfs' | 'dfs' | 'dijkstra';
type CellType = 'empty' | 'wall' | 'start' | 'end' | 'visited' | 'path' | 'checking';

const ROWS = 20;
const COLS = 35;

interface Cell {
  row: number;
  col: number;
  type: CellType;
  distance: number;
  parent: [number, number] | null;
}

export default function PathfindingVisualizer({ soundEnabled }: { soundEnabled: boolean }) {
  const [algorithm, setAlgorithm] = useState<PathAlgo>('bfs');
  const [speed, setSpeed] = useState(70);
  const [isRunning, setIsRunning] = useState(false);
  const [grid, setGrid] = useState<Cell[][]>([]);
  const [startPos, setStartPos] = useState<[number, number]>([Math.floor(ROWS/2), 3]);
  const [endPos, setEndPos] = useState<[number, number]>([Math.floor(ROWS/2), COLS - 4]);
  const [drawMode, setDrawMode] = useState<'wall' | 'start' | 'end'>('wall');
  const [isDrawing, setIsDrawing] = useState(false);
  const [nodesVisited, setNodesVisited] = useState(0);
  const [pathLength, setPathLength] = useState(0);
  const { showToast } = useToast();

  const stopRef = useRef(false);
  const speedRef = useRef(speed);
  const soundRef = useRef(soundEnabled);

  useEffect(() => { speedRef.current = speed; }, [speed]);
  useEffect(() => { soundRef.current = soundEnabled; }, [soundEnabled]);

  // Initialize grid
  const initGrid = useCallback(() => {
    const g: Cell[][] = [];
    for (let r = 0; r < ROWS; r++) {
      const row: Cell[] = [];
      for (let c = 0; c < COLS; c++) {
        let type: CellType = 'empty';
        if (r === startPos[0] && c === startPos[1]) type = 'start';
        if (r === endPos[0] && c === endPos[1]) type = 'end';
        row.push({ row: r, col: c, type, distance: Infinity, parent: null });
      }
      g.push(row);
    }
    setGrid(g);
    setNodesVisited(0);
    setPathLength(0);
  }, [startPos, endPos]);

  useEffect(() => { initGrid(); }, []);

  const clearPath = () => {
    setGrid(prev => {
      const g = prev.map(row => row.map(cell => ({
        ...cell,
        type: (cell.type === 'visited' || cell.type === 'path' || cell.type === 'checking') ? 'empty' as CellType : cell.type,
        distance: Infinity,
        parent: null
      })));
      return g;
    });
    setNodesVisited(0);
    setPathLength(0);
  };

  const clearAll = () => {
    if (isRunning) return;
    initGrid();
  };

  // Generate random maze
  const generateMaze = () => {
    if (isRunning) return;
    const g: Cell[][] = [];
    for (let r = 0; r < ROWS; r++) {
      const row: Cell[] = [];
      for (let c = 0; c < COLS; c++) {
        let type: CellType = Math.random() < 0.28 ? 'wall' : 'empty';
        if (r === startPos[0] && c === startPos[1]) type = 'start';
        if (r === endPos[0] && c === endPos[1]) type = 'end';
        row.push({ row: r, col: c, type, distance: Infinity, parent: null });
      }
      g.push(row);
    }
    setGrid(g);
    setNodesVisited(0);
    setPathLength(0);
    showToast('Random maze generated!', 'info');
  };

  // Mouse handlers for drawing
  const handleCellDown = (r: number, c: number) => {
    if (isRunning) return;
    clearPath();
    setIsDrawing(true);
    toggleCell(r, c);
  };

  const handleCellEnter = (r: number, c: number) => {
    if (!isDrawing || isRunning) return;
    toggleCell(r, c);
  };

  const handleMouseUp = () => { setIsDrawing(false); };

  useEffect(() => {
    window.addEventListener('mouseup', handleMouseUp);
    return () => window.removeEventListener('mouseup', handleMouseUp);
  }, []);

  const toggleCell = (r: number, c: number) => {
    setGrid(prev => {
      const g = prev.map(row => row.map(cell => ({ ...cell })));
      if (drawMode === 'wall') {
        if (g[r][c].type === 'start' || g[r][c].type === 'end') return g;
        g[r][c].type = g[r][c].type === 'wall' ? 'empty' : 'wall';
      } else if (drawMode === 'start') {
        // Remove old start
        for (const row of g) for (const cell of row) if (cell.type === 'start') cell.type = 'empty';
        g[r][c].type = 'start';
        setStartPos([r, c]);
      } else if (drawMode === 'end') {
        // Remove old end
        for (const row of g) for (const cell of row) if (cell.type === 'end') cell.type = 'empty';
        g[r][c].type = 'end';
        setEndPos([r, c]);
      }
      return g;
    });
  };

  // Directions: up, down, left, right
  const dirs = [[-1, 0], [1, 0], [0, -1], [0, 1]];

  const getNeighbors = (g: Cell[][], r: number, c: number): [number, number][] => {
    const neighbors: [number, number][] = [];
    for (const [dr, dc] of dirs) {
      const nr = r + dr, nc = c + dc;
      if (nr >= 0 && nr < ROWS && nc >= 0 && nc < COLS && g[nr][nc].type !== 'wall') {
        neighbors.push([nr, nc]);
      }
    }
    return neighbors;
  };

  const animStep = async () => {
    await delay(getSpeedMs(speedRef.current));
    if (stopRef.current) throw new Error('STOPPED');
  };

  const reconstructPath = async (g: Cell[][], endR: number, endC: number) => {
    const path: [number, number][] = [];
    let current: [number, number] | null = [endR, endC];
    while (current) {
      path.push(current);
      const parentRef: [number, number] | null = g[current[0]][current[1]].parent;
      current = parentRef;
    }
    path.reverse();
    
    for (const [r, c] of path) {
      if (g[r][c].type !== 'start' && g[r][c].type !== 'end') {
        g[r][c].type = 'path';
      }
      setGrid(g.map(row => row.map(ce => ({ ...ce }))));
      await delay(Math.max(10, getSpeedMs(speedRef.current) / 3));
      if (stopRef.current) throw new Error('STOPPED');
    }
    setPathLength(path.length);
    return path.length;
  };

  // ---- BFS ----
  const bfs = async (g: Cell[][]) => {
    const queue: [number, number][] = [startPos];
    const visited = new Set<string>();
    visited.add(`${startPos[0]},${startPos[1]}`);
    g[startPos[0]][startPos[1]].distance = 0;
    let count = 0;

    while (queue.length > 0) {
      const [r, c] = queue.shift()!;
      if (r === endPos[0] && c === endPos[1]) {
        await reconstructPath(g, r, c);
        return true;
      }

      for (const [nr, nc] of getNeighbors(g, r, c)) {
        const key = `${nr},${nc}`;
        if (!visited.has(key)) {
          visited.add(key);
          g[nr][nc].parent = [r, c];
          g[nr][nc].distance = g[r][c].distance + 1;
          queue.push([nr, nc]);
          
          if (g[nr][nc].type !== 'end') {
            g[nr][nc].type = 'visited';
          }
          count++;
          setNodesVisited(count);
          setGrid(g.map(row => row.map(cell => ({ ...cell }))));
          await animStep();
        }
      }
    }
    return false;
  };

  // ---- DFS ----
  const dfs = async (g: Cell[][]) => {
    const stack: [number, number][] = [startPos];
    const visited = new Set<string>();
    let count = 0;

    while (stack.length > 0) {
      const [r, c] = stack.pop()!;
      const key = `${r},${c}`;
      if (visited.has(key)) continue;
      visited.add(key);

      if (g[r][c].type !== 'start' && g[r][c].type !== 'end') {
        g[r][c].type = 'visited';
      }
      count++;
      setNodesVisited(count);
      setGrid(g.map(row => row.map(cell => ({ ...cell }))));
      await animStep();

      if (r === endPos[0] && c === endPos[1]) {
        await reconstructPath(g, r, c);
        return true;
      }

      for (const [nr, nc] of getNeighbors(g, r, c)) {
        const nk = `${nr},${nc}`;
        if (!visited.has(nk)) {
          g[nr][nc].parent = [r, c];
          stack.push([nr, nc]);
        }
      }
    }
    return false;
  };

  // ---- DIJKSTRA ----
  const dijkstra = async (g: Cell[][]) => {
    g[startPos[0]][startPos[1]].distance = 0;
    const unvisited: [number, number][] = [];
    for (let r = 0; r < ROWS; r++)
      for (let c = 0; c < COLS; c++)
        if (g[r][c].type !== 'wall') unvisited.push([r, c]);

    let count = 0;

    while (unvisited.length > 0) {
      // Find min distance
      unvisited.sort((a, b) => g[a[0]][a[1]].distance - g[b[0]][b[1]].distance);
      const [r, c] = unvisited.shift()!;

      if (g[r][c].distance === Infinity) break;

      if (r === endPos[0] && c === endPos[1]) {
        await reconstructPath(g, r, c);
        return true;
      }

      if (g[r][c].type !== 'start' && g[r][c].type !== 'end') {
        g[r][c].type = 'visited';
      }
      count++;
      setNodesVisited(count);
      setGrid(g.map(row => row.map(cell => ({ ...cell }))));
      await animStep();

      for (const [nr, nc] of getNeighbors(g, r, c)) {
        const alt = g[r][c].distance + 1;
        if (alt < g[nr][nc].distance) {
          g[nr][nc].distance = alt;
          g[nr][nc].parent = [r, c];
        }
      }
    }
    return false;
  };

  const startPathfinding = async () => {
    if (isRunning) return;
    setIsRunning(true);
    stopRef.current = false;
    clearPath();

    // Small delay to let clearPath take effect
    await delay(50);

    const g: Cell[][] = grid.map(row => row.map(cell => ({ 
      ...cell, 
      type: (cell.type === 'visited' || cell.type === 'path' || cell.type === 'checking') ? 'empty' as CellType : cell.type,
      distance: Infinity,
      parent: null as [number, number] | null
    })));

    try {
      let found = false;
      switch (algorithm) {
        case 'bfs': found = await bfs(g); break;
        case 'dfs': found = await dfs(g); break;
        case 'dijkstra': found = await dijkstra(g); break;
      }

      if (found) {
        showToast('Path found!', 'success');
      } else {
        showToast('No path exists!', 'error');
      }
    } catch {
      showToast('Pathfinding stopped', 'warning');
    }
    setIsRunning(false);
  };

  const stopPathfinding = () => { stopRef.current = true; };

  const info = pathfindingAlgorithms[algorithm];

  return (
    <div className="animate-fade-in flex flex-col gap-5">
      {/* Premium Integrated Controller Dashboard */}
      <div className="glass rounded-xl p-5 border border-[var(--border-light)] shadow-2xl relative overflow-hidden">
        {/* Subtle decorative edge lighting */}
        <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[var(--success)] to-transparent opacity-60"></div>
        
        <div className="flex flex-wrap items-center justify-between gap-4">
          {/* Configs */}
          <div className="flex flex-wrap items-center gap-4.5">
            {/* Algorithm Selector */}
            <div className="flex flex-col gap-1.5">
              <label className="text-[11px] font-bold uppercase tracking-wider text-[var(--text-muted)] flex items-center gap-1">
                <span>🗺️</span> Algorithm
              </label>
              <select 
                value={algorithm} 
                onChange={e => setAlgorithm(e.target.value as PathAlgo)} 
                disabled={isRunning}
                className="shadow-sm"
              >
                <option value="bfs">Breadth-First Search</option>
                <option value="dfs">Depth-First Search</option>
                <option value="dijkstra">Dijkstra's Algorithm</option>
              </select>
            </div>

            {/* Animation Speed */}
            <div className="flex flex-col gap-1.5">
              <div className="flex justify-between items-center">
                <label className="text-[11px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
                  Speed
                </label>
                <span className="text-xs font-mono font-bold text-[var(--accent-secondary)]">
                  {speed}%
                </span>
              </div>
              <input 
                type="range" 
                min="1" 
                max="100" 
                value={speed} 
                onChange={e => setSpeed(Number(e.target.value))} 
                className="w-32 mt-1" 
              />
            </div>

            {/* Interactive Draw Mode */}
            <div className="flex flex-col gap-1.5">
              <label className="text-[11px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
                Interactive Palette
              </label>
              <div className="flex gap-1 bg-[var(--bg-secondary)] p-1 rounded-lg border border-[var(--border-light)]">
                <button 
                  onClick={() => setDrawMode('wall')} 
                  className={`px-3 py-1 rounded-md text-xs font-medium transition-all flex items-center gap-1 ${
                    drawMode === 'wall' 
                      ? 'bg-[var(--accent-primary)] text-white shadow-sm' 
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                  title="Draw barrier obstacles"
                >
                  <span>🧱</span> Walls
                </button>
                <button 
                  onClick={() => setDrawMode('start')} 
                  className={`px-3 py-1 rounded-md text-xs font-medium transition-all flex items-center gap-1 ${
                    drawMode === 'start' 
                      ? 'bg-emerald-600 text-white shadow-sm' 
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                  title="Reposition start node"
                >
                  <span>🟢</span> Start
                </button>
                <button 
                  onClick={() => setDrawMode('end')} 
                  className={`px-3 py-1 rounded-md text-xs font-medium transition-all flex items-center gap-1 ${
                    drawMode === 'end' 
                      ? 'bg-rose-600 text-white shadow-sm' 
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                  title="Reposition target end node"
                >
                  <span>🔴</span> End
                </button>
              </div>
            </div>
          </div>

          {/* Actions Button palette */}
          <div className="flex items-center gap-2.5 flex-wrap">
            <button 
              onClick={generateMaze} 
              disabled={isRunning} 
              className="btn-secondary"
              title="Generate a random dynamic obstacle maze"
            >
              <span>🎲</span> Random Maze
            </button>
            <button 
              onClick={clearPath} 
              disabled={isRunning} 
              className="btn-secondary"
              title="Clear visited inspection cells without destroying wall layout"
            >
              <span>🧹</span> Clear Path
            </button>
            <button 
              onClick={clearAll} 
              disabled={isRunning} 
              className="btn-secondary"
              title="Reset the entire workspace grid"
            >
              <span>🗑️</span> Reset
            </button>

            {!isRunning ? (
              <button 
                onClick={startPathfinding} 
                className="btn-primary"
              >
                <span>▶</span> Execute Pathfinding
              </button>
            ) : (
              <button 
                onClick={stopPathfinding} 
                className="btn-secondary border-red-500/30 hover:border-red-500 hover:bg-red-500/10 hover:text-red-400"
              >
                ⏹ Stop
              </button>
            )}
          </div>
        </div>

        {/* Live Metrics Strip */}
        <div className="mt-5 pt-3 border-t border-[var(--border-light)] flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-6">
            <div className="flex items-center gap-2">
              <span className="text-xs font-medium text-[var(--text-muted)] uppercase tracking-wider">Nodes Inspected:</span>
              <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-[var(--bg-secondary)] border border-[var(--border-light)] text-[var(--accent-secondary)]">
                {nodesVisited}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-medium text-[var(--text-muted)] uppercase tracking-wider">Shortest Path Length:</span>
              <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-[var(--bg-secondary)] border border-[var(--border-light)] text-[var(--warning)]">
                {pathLength || '—'}
              </span>
            </div>
          </div>

          <div className="text-xs text-[var(--text-muted)] italic">
            Click & drag onto the grid matrix to paint barrier nodes directly.
          </div>
        </div>
      </div>

      {/* Main Pathfinding Stage Grid Workspace */}
      <div className="grid grid-cols-1 xl:grid-cols-4 gap-5">
        {/* Visual Matrix Map Container */}
        <div className="xl:col-span-3 glass rounded-xl p-5 flex flex-col justify-between border border-[var(--border-light)] shadow-xl overflow-x-auto">
          <div>
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[var(--text-secondary)] flex items-center gap-1.5">
                <span>🗺️</span> 2D Grid Visual Matrix
              </h3>
              {isRunning && (
                <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-[var(--accent-glow)] text-[var(--accent-primary)] text-[10px] font-bold animate-pulse">
                  <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-primary)]"></span> Searching
                </span>
              )}
            </div>
          </div>

          {/* Scalable Matrix Box Layout */}
          <div className="flex-1 flex items-center justify-center py-2">
            <div 
              className="inline-grid gap-[2px] bg-[var(--bg-secondary)] p-2 rounded-lg border border-[var(--border-light)] shadow-inner" 
              style={{ 
                gridTemplateColumns: `repeat(${COLS}, minmax(14px, 1fr))`,
                width: '100%',
                minWidth: `${COLS * 16}px`
              }}
            >
              {grid.flat().map((cell, i) => (
                <div
                  key={i}
                  className={`grid-cell ${cell.type}`}
                  onMouseDown={() => handleCellDown(cell.row, cell.col)}
                  onMouseEnter={() => handleCellEnter(cell.row, cell.col)}
                  style={{
                    background: cell.type === 'empty' ? 'var(--bg-glass-light)' : undefined,
                  }}
                >
                  {/* Premium Subtle node icons */}
                  {cell.type === 'start' && (
                    <span className="w-full h-full flex items-center justify-center text-[10px] drop-shadow">🟢</span>
                  )}
                  {cell.type === 'end' && (
                    <span className="w-full h-full flex items-center justify-center text-[10px] drop-shadow">🔴</span>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Premium State Legend Strip */}
          <div className="mt-4 pt-4 border-t border-[var(--border-light)] flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
            <span className="flex items-center gap-1.5 text-xs text-[var(--text-secondary)]">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 shadow-sm"></span> Start Node
            </span>
            <span className="flex items-center gap-1.5 text-xs text-[var(--text-secondary)]">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-500 shadow-sm"></span> Target End
            </span>
            <span className="flex items-center gap-1.5 text-xs text-[var(--text-secondary)]">
              <span className="w-2.5 h-2.5 rounded bg-[var(--text-muted)] shadow-sm"></span> Wall / Obstacle
            </span>
            <span className="flex items-center gap-1.5 text-xs text-[var(--text-secondary)]">
              <span className="w-2.5 h-2.5 rounded bg-[var(--accent-glow)] border border-[var(--border-color)]"></span> Inspected Space
            </span>
            <span className="flex items-center gap-1.5 text-xs text-[var(--text-secondary)]">
              <span className="w-2.5 h-2.5 rounded bg-gradient-to-tr from-amber-500 to-amber-300 shadow-sm"></span> Optimal Route
            </span>
          </div>
        </div>

        {/* Sidebar Info */}
        <div className="xl:col-span-1">
          <AlgorithmInfoPanel info={info} />
        </div>
      </div>
    </div>
  );
}
