// ========================================
// Searching Algorithms Visualizer
// ========================================
import { useState, useRef, useEffect, useCallback } from 'react';
import { searchingAlgorithms } from '../utils/algorithms';
import { generateSortedArray, generateRandomArray, delay, getSpeedMs, playTone, valueToFrequency } from '../utils/helpers';
import AlgorithmInfoPanel from './AlgorithmInfoPanel';
import { useToast } from './Toast';

type SearchAlgo = 'linear' | 'binary';
type CellState = 'default' | 'checking' | 'found' | 'eliminated' | 'not-found';

interface CellData {
  value: number;
  state: CellState;
}

export default function SearchingVisualizer({ soundEnabled }: { soundEnabled: boolean }) {
  const [algorithm, setAlgorithm] = useState<SearchAlgo>('linear');
  const [arraySize, setArraySize] = useState(16);
  const [speed, setSpeed] = useState(50);
  const [cells, setCells] = useState<CellData[]>([]);
  const [target, setTarget] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [result, setResult] = useState<string>('');
  const [currentStep, setCurrentStep] = useState('');
  const { showToast } = useToast();

  const stopRef = useRef(false);
  const speedRef = useRef(speed);
  const soundRef = useRef(soundEnabled);

  useEffect(() => { speedRef.current = speed; }, [speed]);
  useEffect(() => { soundRef.current = soundEnabled; }, [soundEnabled]);

  const generateArray = useCallback(() => {
    if (isRunning) return;
    let arr: number[];
    if (algorithm === 'binary') {
      arr = generateSortedArray(arraySize, 5, arraySize * 6);
      // Ensure unique sorted
      arr = [...new Set(arr)].sort((a, b) => a - b);
      while (arr.length < arraySize) {
        arr.push(arr[arr.length - 1] + Math.floor(Math.random() * 5) + 1);
      }
    } else {
      arr = generateRandomArray(arraySize, 5, arraySize * 6);
    }
    setCells(arr.map(v => ({ value: v, state: 'default' as CellState })));
    setTarget(arr[Math.floor(Math.random() * arr.length)]);
    setResult('');
    setCurrentStep('');
  }, [arraySize, algorithm, isRunning]);

  useEffect(() => { generateArray(); }, [arraySize, algorithm]);

  const animStep = async () => {
    await delay(getSpeedMs(speedRef.current));
    if (stopRef.current) throw new Error('STOPPED');
  };

  // ---- LINEAR SEARCH ----
  const linearSearch = async (arr: CellData[], t: number) => {
    for (let i = 0; i < arr.length; i++) {
      arr[i].state = 'checking';
      setCurrentStep(`Comparing index [${i}] value ${arr[i].value} with target ${t}`);
      setCells([...arr]);
      if (soundRef.current) playTone(valueToFrequency(arr[i].value, 5, arraySize * 6));
      await animStep();

      if (arr[i].value === t) {
        arr[i].state = 'found';
        setCells([...arr]);
        return i;
      }
      arr[i].state = 'eliminated';
      setCells([...arr]);
    }
    return -1;
  };

  // ---- BINARY SEARCH ----
  const binarySearch = async (arr: CellData[], t: number) => {
    let low = 0, high = arr.length - 1;
    
    while (low <= high) {
      const mid = Math.floor((low + high) / 2);
      
      // Mark current range
      for (let i = 0; i < arr.length; i++) {
        if (i < low || i > high) arr[i].state = 'eliminated';
        else arr[i].state = 'default';
      }
      arr[mid].state = 'checking';
      setCurrentStep(`Search Interval: [${low} .. ${high}] → Checking midpoint [${mid}] value ${arr[mid].value}`);
      setCells([...arr]);
      if (soundRef.current) playTone(valueToFrequency(arr[mid].value, 5, arraySize * 6));
      await animStep();

      if (arr[mid].value === t) {
        arr[mid].state = 'found';
        setCells([...arr]);
        return mid;
      } else if (arr[mid].value < t) {
        setCurrentStep(`Value ${arr[mid].value} < ${t} → Eliminating left half [${low} .. ${mid}]`);
        for (let i = low; i <= mid; i++) arr[i].state = 'eliminated';
        low = mid + 1;
      } else {
        setCurrentStep(`Value ${arr[mid].value} > ${t} → Eliminating right half [${mid} .. ${high}]`);
        for (let i = mid; i <= high; i++) arr[i].state = 'eliminated';
        high = mid - 1;
      }
      setCells([...arr]);
      await animStep();
    }
    return -1;
  };

  const startSearch = async () => {
    if (isRunning) return;
    setIsRunning(true);
    stopRef.current = false;
    setResult('');

    const arr = cells.map(c => ({ ...c, state: 'default' as CellState }));
    setCells([...arr]);

    try {
      let idx: number;
      if (algorithm === 'linear') {
        idx = await linearSearch(arr, target);
      } else {
        idx = await binarySearch(arr, target);
      }

      if (idx !== -1) {
        setResult(`✅ Target ${target} successfully located at Array Index [${idx}]!`);
        showToast(`Target found at index ${idx}!`, 'success');
      } else {
        arr.forEach(c => {
          if (c.state !== 'eliminated') c.state = 'not-found';
        });
        setCells([...arr]);
        setResult(`❌ Target ${target} does not exist inside the active dataset.`);
        showToast('Target not found', 'error');
      }
    } catch {
      showToast('Search execution stopped', 'warning');
    }
    setIsRunning(false);
  };

  const stopSearch = () => { stopRef.current = true; };

  const info = searchingAlgorithms[algorithm];

  return (
    <div className="animate-fade-in flex flex-col gap-5">
      {/* Premium Integrated Controller Dashboard */}
      <div className="glass rounded-xl p-5 border border-[var(--border-light)] shadow-2xl relative overflow-hidden">
        {/* Subtle decorative edge lighting */}
        <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[var(--accent-secondary)] to-transparent opacity-60"></div>
        
        <div className="flex flex-wrap items-center justify-between gap-4">
          {/* Configs */}
          <div className="flex flex-wrap items-center gap-4.5">
            {/* Algorithm Selector */}
            <div className="flex flex-col gap-1.5">
              <label className="text-[11px] font-bold uppercase tracking-wider text-[var(--text-muted)] flex items-center gap-1">
                <span>🔍</span> Algorithm
              </label>
              <select
                value={algorithm}
                onChange={e => setAlgorithm(e.target.value as SearchAlgo)}
                disabled={isRunning}
                className="shadow-sm"
              >
                <option value="linear">Linear Search</option>
                <option value="binary">Binary Search</option>
              </select>
            </div>

            {/* Array Size */}
            <div className="flex flex-col gap-1.5">
              <div className="flex justify-between items-center">
                <label className="text-[11px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
                  Array Size
                </label>
                <span className="text-xs font-mono font-bold text-[var(--accent-secondary)]">
                  {arraySize}
                </span>
              </div>
              <input 
                type="range" 
                min="6" 
                max="32" 
                value={arraySize}
                onChange={e => setArraySize(Number(e.target.value))} 
                disabled={isRunning} 
                className="w-32 mt-1" 
              />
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

            {/* Target Input */}
            <div className="flex flex-col gap-1.5">
              <label className="text-[11px] font-bold uppercase tracking-wider text-[var(--text-muted)] flex items-center gap-1">
                <span>🎯</span> Target Value
              </label>
              <input 
                type="number" 
                value={target} 
                onChange={e => setTarget(Number(e.target.value))}
                disabled={isRunning} 
                className="shadow-sm font-mono font-bold text-[var(--accent-secondary)]"
              />
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2.5 flex-wrap">
            <button 
              onClick={generateArray} 
              disabled={isRunning} 
              className="btn-secondary"
            >
              <span>🔀</span> Randomize
            </button>
            
            {!isRunning ? (
              <button 
                onClick={startSearch} 
                className="btn-primary"
              >
                <span>🔍</span> Execute Search
              </button>
            ) : (
              <button 
                onClick={stopSearch} 
                className="btn-secondary border-red-500/30 hover:border-red-500 hover:bg-red-500/10 hover:text-red-400"
              >
                ⏹ Stop
              </button>
            )}
          </div>
        </div>

        {/* Dynamic Execution Bar */}
        {(currentStep || result) && (
          <div className="mt-5 pt-3 border-t border-[var(--border-light)] flex flex-col gap-2 animate-fade-in">
            {currentStep && (
              <div className="flex items-center gap-2 text-xs">
                <span className="inline-block w-2 h-2 rounded-full bg-[var(--accent-secondary)] animate-ping"></span>
                <span className="font-mono text-[var(--text-primary)] font-medium bg-[var(--bg-secondary)] px-3 py-1 rounded-md border border-[var(--border-light)]">
                  {currentStep}
                </span>
              </div>
            )}
            
            {result && (
              <div className={`text-sm font-bold tracking-wide ${result.includes('✅') ? 'text-green-400' : 'text-red-400'}`}>
                {result}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Workspace Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Visualization Area */}
        <div className="lg:col-span-2 glass rounded-xl p-5 flex flex-col justify-between border border-[var(--border-light)] shadow-xl relative">
          <div>
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[var(--text-secondary)] flex items-center gap-1.5">
                <span>📦</span> Array Data Modules
              </h3>
              <div className="text-xs text-[var(--text-muted)]">
                Target: <span className="font-mono font-bold text-[var(--accent-primary)] bg-[var(--bg-secondary)] px-2 py-0.5 rounded border border-[var(--border-light)]">{target}</span>
              </div>
            </div>
            <p className="text-xs text-[var(--text-muted)] mb-6">
              Array values are mapped into modular storage cells. Watch live inspection states.
            </p>
          </div>

          {/* Premium Modular Array Layout */}
          <div className="flex-1 flex items-center justify-center py-6">
            <div className="grid grid-cols-4 sm:grid-cols-8 gap-3 w-full max-w-2xl">
              {cells.map((cell, i) => (
                <div 
                  key={i} 
                  className={`search-module ${cell.state} aspect-square bg-[var(--bg-secondary)] shadow-md`}
                >
                  {/* Subtle Top Index Strip */}
                  <div className="absolute top-0 left-0 right-0 bg-black/20 text-[9px] font-mono text-[var(--text-muted)] text-center py-0.5 border-b border-[var(--border-light)]">
                    [{i}]
                  </div>

                  {/* Core Value Display */}
                  <div className="font-mono font-bold text-base text-[var(--text-primary)] mt-3">
                    {cell.value}
                  </div>

                  {/* Indicator Glow */}
                  {cell.state === 'checking' && (
                    <div className="absolute inset-0 border-2 border-amber-400 rounded-lg animate-pulse"></div>
                  )}
                  {cell.state === 'found' && (
                    <div className="absolute inset-0 border-2 border-emerald-400 rounded-lg animate-pulse"></div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Premium State Legend Strip */}
          <div className="mt-6 pt-4 border-t border-[var(--border-light)] flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
            <span className="flex items-center gap-1.5 text-xs text-[var(--text-secondary)]">
              <span className="w-2.5 h-2.5 rounded bg-[var(--bg-secondary)] border border-[var(--border-light)]"></span> Unvisited
            </span>
            <span className="flex items-center gap-1.5 text-xs text-[var(--text-secondary)]">
              <span className="w-2.5 h-2.5 rounded bg-amber-500 shadow-sm"></span> Active Inspection
            </span>
            <span className="flex items-center gap-1.5 text-xs text-[var(--text-secondary)]">
              <span className="w-2.5 h-2.5 rounded bg-emerald-500 shadow-sm"></span> Target Matched
            </span>
            <span className="flex items-center gap-1.5 text-xs text-[var(--text-secondary)]">
              <span className="w-2.5 h-2.5 rounded bg-gray-600 opacity-40"></span> Search Space Eliminated
            </span>
          </div>
        </div>

        {/* Sidebar Info */}
        <div className="lg:col-span-1">
          <AlgorithmInfoPanel info={info} />
        </div>
      </div>
    </div>
  );
}
