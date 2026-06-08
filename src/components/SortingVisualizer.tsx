// ========================================
// Sorting Algorithms Visualizer
// ========================================
import { useState, useRef, useCallback, useEffect } from 'react';
import { sortingAlgorithms } from '../utils/algorithms';
import { generateRandomArray, delay, getSpeedMs, playTone, valueToFrequency } from '../utils/helpers';
import AlgorithmInfoPanel from './AlgorithmInfoPanel';
import { useToast } from './Toast';

type SortAlgo = 'bubble' | 'selection' | 'insertion' | 'merge' | 'quick';
type BarState = 'default' | 'comparing' | 'swapping' | 'sorted' | 'active' | 'pivot';

interface BarData {
  value: number;
  state: BarState;
}

export default function SortingVisualizer({ soundEnabled }: { soundEnabled: boolean }) {
  const [algorithm, setAlgorithm] = useState<SortAlgo>('bubble');
  const [arraySize, setArraySize] = useState(30);
  const [speed, setSpeed] = useState(50);
  const [bars, setBars] = useState<BarData[]>([]);
  const [isRunning, setIsRunning] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [comparisons, setComparisons] = useState(0);
  const [swaps, setSwaps] = useState(0);
  const { showToast } = useToast();

  const stopRef = useRef(false);
  const pauseRef = useRef(false);
  const speedRef = useRef(speed);
  const soundRef = useRef(soundEnabled);

  useEffect(() => { speedRef.current = speed; }, [speed]);
  useEffect(() => { soundRef.current = soundEnabled; }, [soundEnabled]);

  // Generate random array
  const generateArray = useCallback(() => {
    if (isRunning) return;
    const arr = generateRandomArray(arraySize, 5, 100);
    setBars(arr.map(v => ({ value: v, state: 'default' as BarState })));
    setComparisons(0);
    setSwaps(0);
  }, [arraySize, isRunning]);

  useEffect(() => { generateArray(); }, [arraySize]);

  // Wait for pause
  const waitIfPaused = async () => {
    while (pauseRef.current && !stopRef.current) {
      await delay(50);
    }
  };

  // Animation step helper
  const animStep = async () => {
    await waitIfPaused();
    await delay(getSpeedMs(speedRef.current));
    if (stopRef.current) throw new Error('STOPPED');
  };

  // ---- BUBBLE SORT ----
  const bubbleSort = async (arr: BarData[]) => {
    const n = arr.length;
    let comps = 0, swp = 0;
    for (let i = 0; i < n - 1; i++) {
      let swapped = false;
      for (let j = 0; j < n - i - 1; j++) {
        arr[j].state = 'comparing';
        arr[j + 1].state = 'comparing';
        comps++;
        setComparisons(comps);
        setBars([...arr]);
        if (soundRef.current) playTone(valueToFrequency(arr[j].value));
        await animStep();

        if (arr[j].value > arr[j + 1].value) {
          arr[j].state = 'swapping';
          arr[j + 1].state = 'swapping';
          setBars([...arr]);
          await animStep();

          const temp = arr[j].value;
          arr[j].value = arr[j + 1].value;
          arr[j + 1].value = temp;
          swp++;
          setSwaps(swp);
          swapped = true;
        }
        arr[j].state = 'default';
        arr[j + 1].state = 'default';
      }
      arr[n - 1 - i].state = 'sorted';
      setBars([...arr]);
      if (!swapped) break;
    }
    arr[0].state = 'sorted';
    setBars([...arr]);
  };

  // ---- SELECTION SORT ----
  const selectionSort = async (arr: BarData[]) => {
    const n = arr.length;
    let comps = 0, swp = 0;
    for (let i = 0; i < n - 1; i++) {
      let minIdx = i;
      arr[i].state = 'active';
      setBars([...arr]);

      for (let j = i + 1; j < n; j++) {
        arr[j].state = 'comparing';
        comps++;
        setComparisons(comps);
        setBars([...arr]);
        if (soundRef.current) playTone(valueToFrequency(arr[j].value));
        await animStep();

        if (arr[j].value < arr[minIdx].value) {
          if (minIdx !== i) arr[minIdx].state = 'default';
          minIdx = j;
          arr[minIdx].state = 'pivot';
        } else {
          arr[j].state = 'default';
        }
        setBars([...arr]);
      }

      if (minIdx !== i) {
        arr[i].state = 'swapping';
        arr[minIdx].state = 'swapping';
        setBars([...arr]);
        await animStep();
        const temp = arr[i].value;
        arr[i].value = arr[minIdx].value;
        arr[minIdx].value = temp;
        swp++;
        setSwaps(swp);
        arr[minIdx].state = 'default';
      }
      arr[i].state = 'sorted';
      setBars([...arr]);
    }
    arr[arr.length - 1].state = 'sorted';
    setBars([...arr]);
  };

  // ---- INSERTION SORT ----
  const insertionSort = async (arr: BarData[]) => {
    const n = arr.length;
    let comps = 0, swp = 0;
    arr[0].state = 'sorted';
    setBars([...arr]);

    for (let i = 1; i < n; i++) {
      const key = arr[i].value;
      arr[i].state = 'active';
      setBars([...arr]);
      await animStep();

      let j = i - 1;
      while (j >= 0 && arr[j].value > key) {
        comps++;
        setComparisons(comps);
        arr[j].state = 'comparing';
        arr[j + 1].state = 'swapping';
        setBars([...arr]);
        if (soundRef.current) playTone(valueToFrequency(arr[j].value));
        await animStep();

        arr[j + 1].value = arr[j].value;
        swp++;
        setSwaps(swp);
        arr[j].state = 'sorted';
        j--;
      }
      comps++;
      setComparisons(comps);
      arr[j + 1].value = key;
      arr[j + 1].state = 'sorted';
      setBars([...arr]);
    }
  };

  // ---- MERGE SORT ----
  const mergeSort = async (arr: BarData[], left: number, right: number, stats: { comps: number; swps: number }) => {
    if (left >= right) return;
    const mid = Math.floor((left + right) / 2);
    await mergeSort(arr, left, mid, stats);
    await mergeSort(arr, mid + 1, right, stats);
    await mergeParts(arr, left, mid, right, stats);
  };

  const mergeParts = async (arr: BarData[], left: number, mid: number, right: number, stats: { comps: number; swps: number }) => {
    const temp: number[] = [];
    let i = left, j = mid + 1;

    while (i <= mid && j <= right) {
      arr[i].state = 'comparing';
      arr[j].state = 'comparing';
      stats.comps++;
      setComparisons(stats.comps);
      setBars([...arr]);
      if (soundRef.current) playTone(valueToFrequency(arr[i].value));
      await animStep();

      if (arr[i].value <= arr[j].value) {
        temp.push(arr[i].value);
        arr[i].state = 'default';
        i++;
      } else {
        temp.push(arr[j].value);
        arr[j].state = 'default';
        j++;
      }
    }
    while (i <= mid) { temp.push(arr[i].value); arr[i].state = 'default'; i++; }
    while (j <= right) { temp.push(arr[j].value); arr[j].state = 'default'; j++; }

    for (let k = left; k <= right; k++) {
      arr[k].value = temp[k - left];
      arr[k].state = 'swapping';
      stats.swps++;
      setSwaps(stats.swps);
      setBars([...arr]);
      await animStep();
      arr[k].state = left === 0 && right === arr.length - 1 ? 'sorted' : 'default';
    }
    setBars([...arr]);
  };

  // ---- QUICK SORT ----
  const quickSort = async (arr: BarData[], low: number, high: number, stats: { comps: number; swps: number }) => {
    if (low >= high) {
      if (low >= 0 && low < arr.length) arr[low].state = 'sorted';
      setBars([...arr]);
      return;
    }
    const pi = await partition(arr, low, high, stats);
    arr[pi].state = 'sorted';
    setBars([...arr]);
    await quickSort(arr, low, pi - 1, stats);
    await quickSort(arr, pi + 1, high, stats);
  };

  const partition = async (arr: BarData[], low: number, high: number, stats: { comps: number; swps: number }) => {
    const pivot = arr[high].value;
    arr[high].state = 'pivot';
    setBars([...arr]);
    let i = low - 1;

    for (let j = low; j < high; j++) {
      arr[j].state = 'comparing';
      stats.comps++;
      setComparisons(stats.comps);
      setBars([...arr]);
      if (soundRef.current) playTone(valueToFrequency(arr[j].value));
      await animStep();

      if (arr[j].value < pivot) {
        i++;
        if (i !== j) {
          arr[i].state = 'swapping';
          arr[j].state = 'swapping';
          setBars([...arr]);
          await animStep();
          const temp = arr[i].value;
          arr[i].value = arr[j].value;
          arr[j].value = temp;
          stats.swps++;
          setSwaps(stats.swps);
        }
      }
      if (j !== high) arr[j].state = 'default';
      if (i >= low && i !== high) arr[i].state = 'default';
    }

    arr[i + 1].state = 'swapping';
    arr[high].state = 'swapping';
    setBars([...arr]);
    await animStep();
    const temp = arr[i + 1].value;
    arr[i + 1].value = arr[high].value;
    arr[high].value = temp;
    stats.swps++;
    setSwaps(stats.swps);

    for (let k = low; k <= high; k++) {
      if (arr[k].state !== 'sorted') arr[k].state = 'default';
    }
    setBars([...arr]);
    return i + 1;
  };

  // Start sorting
  const startSort = async () => {
    if (isRunning) return;
    setIsRunning(true);
    setIsPaused(false);
    stopRef.current = false;
    pauseRef.current = false;
    setComparisons(0);
    setSwaps(0);

    const arr = bars.map(b => ({ ...b, state: 'default' as BarState }));
    setBars([...arr]);

    try {
      switch (algorithm) {
        case 'bubble': await bubbleSort(arr); break;
        case 'selection': await selectionSort(arr); break;
        case 'insertion': await insertionSort(arr); break;
        case 'merge': {
          const stats = { comps: 0, swps: 0 };
          await mergeSort(arr, 0, arr.length - 1, stats);
          arr.forEach(b => b.state = 'sorted');
          setBars([...arr]);
          break;
        }
        case 'quick': {
          const stats = { comps: 0, swps: 0 };
          await quickSort(arr, 0, arr.length - 1, stats);
          arr.forEach(b => b.state = 'sorted');
          setBars([...arr]);
          break;
        }
      }
      showToast(`${sortingAlgorithms[algorithm].name} completed!`, 'success');
    } catch {
      showToast('Sorting stopped', 'warning');
    }
    setIsRunning(false);
    setIsPaused(false);
  };

  const togglePause = () => {
    pauseRef.current = !pauseRef.current;
    setIsPaused(!isPaused);
  };

  const stopSort = () => {
    stopRef.current = true;
    pauseRef.current = false;
    setIsPaused(false);
  };

  const info = sortingAlgorithms[algorithm];
  const maxVal = Math.max(...bars.map(b => b.value), 1);

  return (
    <div className="animate-fade-in flex flex-col gap-5">
      {/* Premium Integrated Controller Dashboard */}
      <div className="glass rounded-xl p-5 border border-[var(--border-light)] shadow-2xl relative overflow-hidden">
        {/* Subtle decorative edge lighting */}
        <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[var(--accent-primary)] to-transparent opacity-60"></div>
        
        <div className="flex flex-wrap items-center justify-between gap-4">
          {/* Left Block: Configs */}
          <div className="flex flex-wrap items-center gap-4.5">
            {/* Algorithm Selector */}
            <div className="flex flex-col gap-1.5">
              <label className="text-[11px] font-bold uppercase tracking-wider text-[var(--text-muted)] flex items-center gap-1">
                <span>⚙️</span> Algorithm
              </label>
              <select
                value={algorithm}
                onChange={e => setAlgorithm(e.target.value as SortAlgo)}
                disabled={isRunning}
                className="shadow-sm"
              >
                <option value="bubble">Bubble Sort</option>
                <option value="selection">Selection Sort</option>
                <option value="insertion">Insertion Sort</option>
                <option value="merge">Merge Sort</option>
                <option value="quick">Quick Sort</option>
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
                min="5"
                max="100"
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
          </div>

          {/* Right Block: Actions */}
          <div className="flex items-center gap-2.5 flex-wrap">
            <button 
              onClick={generateArray} 
              disabled={isRunning} 
              className="btn-secondary"
              title="Generate a new randomized dataset"
            >
              <span>🔀</span> Randomize
            </button>
            
            {!isRunning ? (
              <button 
                onClick={startSort} 
                className="btn-primary"
                title="Begin algorithm visualization"
              >
                <span>▶</span> Start Visualizer
              </button>
            ) : (
              <div className="flex gap-2 animate-fade-in">
                <button onClick={togglePause} className="btn-secondary">
                  {isPaused ? '▶ Resume' : '⏸ Pause'}
                </button>
                <button 
                  onClick={stopSort} 
                  className="btn-secondary border-red-500/30 hover:border-red-500 hover:bg-red-500/10 hover:text-red-400"
                >
                  ⏹ Stop
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Real-Time Live Statistics Strip */}
        <div className="mt-5 pt-3 border-t border-[var(--border-light)] flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-6">
            <div className="flex items-center gap-2">
              <span className="text-xs font-medium text-[var(--text-muted)] uppercase tracking-wider">Comparisons:</span>
              <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-[var(--bg-secondary)] border border-[var(--border-light)] text-[var(--accent-secondary)]">
                {comparisons}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-medium text-[var(--text-muted)] uppercase tracking-wider">Array Swaps:</span>
              <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-[var(--bg-secondary)] border border-[var(--border-light)] text-[var(--warning)]">
                {swaps}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5">
              <span className="text-xs font-medium text-[var(--text-muted)]">Time:</span>
              <span className="complexity-badge bg-[var(--accent-glow)] text-[var(--accent-secondary)] border-[var(--border-color)]">
                {info.timeComplexity.average}
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="text-xs font-medium text-[var(--text-muted)]">Space:</span>
              <span className="complexity-badge bg-blue-500/10 text-blue-400 border-blue-500/20">
                {info.spaceComplexity}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Primary Visualization Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Sorting Engine Display */}
        <div className="lg:col-span-2 glass rounded-xl p-5 flex flex-col justify-between border border-[var(--border-light)] shadow-xl relative">
          <div>
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[var(--text-secondary)] flex items-center gap-1.5">
                <span>📊</span> Live Array Execution
              </h3>
              {isRunning && (
                <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-[var(--accent-glow)] text-[var(--accent-primary)] text-[10px] font-bold animate-pulse">
                  <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-primary)]"></span> Active
                </span>
              )}
            </div>
            <p className="text-xs text-[var(--text-muted)] mb-4">
              Bars are scaled dynamically. Colors reveal live element state comparisons.
            </p>
          </div>

          {/* Bar Core Visual Stage */}
          <div className="flex-1 flex flex-col justify-end">
            <div className="flex items-end justify-center gap-[1px] sm:gap-[2px] relative pt-6" style={{ height: '320px' }}>
              {bars.map((bar, i) => (
                <div
                  key={i}
                  className={`sort-bar ${bar.state}`}
                  style={{
                    height: `${(bar.value / maxVal) * 100}%`,
                    width: `${Math.max(2, Math.min(40, (100 / bars.length) - 0.4))}%`,
                    background: bar.state === 'default' 
                      ? `linear-gradient(to top, rgba(79, 70, 229, 0.4), rgba(124, 58, 237, 0.8))` 
                      : undefined,
                  }}
                >
                  {bars.length <= 25 && (
                    <span className="absolute bottom-[-22px] left-1/2 -translate-x-1/2 text-[9px] font-mono font-bold text-[var(--text-secondary)]">
                      {bar.value}
                    </span>
                  )}
                </div>
              ))}

              {/* Clean Ground Line Base */}
              <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-[var(--border-light)] rounded-full"></div>
            </div>

            {/* Index Guide for Small Datasets */}
            {bars.length <= 25 && (
              <div className="h-6"></div>
            )}
          </div>

          {/* Premium State Legend Strip */}
          <div className="mt-6 pt-4 border-t border-[var(--border-light)] flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
            <span className="flex items-center gap-1.5 text-xs text-[var(--text-secondary)]">
              <span className="w-2.5 h-2.5 rounded bg-gradient-to-t from-indigo-600 to-purple-500 shadow-sm"></span> Default
            </span>
            <span className="flex items-center gap-1.5 text-xs text-[var(--text-secondary)]">
              <span className="w-2.5 h-2.5 rounded bg-gradient-to-t from-amber-500 to-amber-300 shadow-sm"></span> Comparing
            </span>
            <span className="flex items-center gap-1.5 text-xs text-[var(--text-secondary)]">
              <span className="w-2.5 h-2.5 rounded bg-gradient-to-t from-rose-600 to-rose-400 shadow-sm"></span> Swapping
            </span>
            <span className="flex items-center gap-1.5 text-xs text-[var(--text-secondary)]">
              <span className="w-2.5 h-2.5 rounded bg-gradient-to-t from-emerald-600 to-emerald-400 shadow-sm"></span> Sorted
            </span>
            <span className="flex items-center gap-1.5 text-xs text-[var(--text-secondary)]">
              <span className="w-2.5 h-2.5 rounded bg-gradient-to-t from-fuchsia-600 to-fuchsia-400 shadow-sm"></span> Pivot
            </span>
          </div>
        </div>

        {/* Dynamic Contextual Content Reference */}
        <div className="lg:col-span-1">
          <AlgorithmInfoPanel info={info} />
        </div>
      </div>
    </div>
  );
}
