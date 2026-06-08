// ========================================
// Recursion Visualizer Component
// ========================================
import { useState, useRef, useEffect } from 'react';
import { recursionAlgorithms } from '../utils/algorithms';
import { delay, getSpeedMs } from '../utils/helpers';
import AlgorithmInfoPanel from './AlgorithmInfoPanel';
import { useToast } from './Toast';

type RecAlgo = 'factorial' | 'fibonacci' | 'hanoi';

interface CallStackItem {
  id: number;
  label: string;
  args: string;
  result?: string;
  depth: number;
  active: boolean;
  completed: boolean;
}

interface HanoiState {
  pegs: number[][]; // 3 pegs with disc sizes
  moves: { from: number; to: number; disc: number }[];
  currentMove: number;
}

export default function RecursionVisualizer({ soundEnabled: _soundEnabled }: { soundEnabled: boolean }) {
  const [algorithm, setAlgorithm] = useState<RecAlgo>('factorial');
  const [inputValue, setInputValue] = useState(5);
  const [speed, setSpeed] = useState(50);
  const [isRunning, setIsRunning] = useState(false);
  const [callStack, setCallStack] = useState<CallStackItem[]>([]);
  const [finalResult, setFinalResult] = useState<string>('');
  const [hanoiState, setHanoiState] = useState<HanoiState | null>(null);
  const { showToast } = useToast();

  const stopRef = useRef(false);
  const speedRef = useRef(speed);
  const idCounter = useRef(0);

  useEffect(() => { speedRef.current = speed; }, [speed]);

  const animStep = async () => {
    await delay(getSpeedMs(speedRef.current));
    if (stopRef.current) throw new Error('STOPPED');
  };

  // ---- FACTORIAL ----
  const visualizeFactorial = async (n: number, depth: number = 0): Promise<number> => {
    const id = ++idCounter.current;
    const item: CallStackItem = {
      id, label: `factorial(${n})`, args: `n = ${n}`, depth, active: true, completed: false
    };

    setCallStack(prev => [...prev, item]);
    await animStep();

    let result: number;
    if (n <= 1) {
      result = 1;
    } else {
      const sub = await visualizeFactorial(n - 1, depth + 1);
      result = n * sub;
    }

    setCallStack(prev => prev.map(i =>
      i.id === id ? { ...i, active: false, completed: true, result: `= ${result}` } : i
    ));
    await animStep();
    return result;
  };

  // ---- FIBONACCI ----
  const visualizeFibonacci = async (n: number, depth: number = 0): Promise<number> => {
    const id = ++idCounter.current;
    const item: CallStackItem = {
      id, label: `fib(${n})`, args: `n = ${n}`, depth, active: true, completed: false
    };

    setCallStack(prev => [...prev, item]);
    await animStep();

    let result: number;
    if (n <= 0) {
      result = 0;
    } else if (n === 1) {
      result = 1;
    } else {
      const a = await visualizeFibonacci(n - 1, depth + 1);
      const b = await visualizeFibonacci(n - 2, depth + 1);
      result = a + b;
    }

    setCallStack(prev => prev.map(i =>
      i.id === id ? { ...i, active: false, completed: true, result: `= ${result}` } : i
    ));
    await animStep();
    return result;
  };

  // ---- TOWER OF HANOI ----
  const generateHanoiMoves = (n: number, from: number, to: number, aux: number, moves: { from: number; to: number; disc: number }[]) => {
    if (n === 0) return;
    generateHanoiMoves(n - 1, from, aux, to, moves);
    moves.push({ from, to, disc: n });
    generateHanoiMoves(n - 1, aux, to, from, moves);
  };

  const visualizeHanoi = async (n: number) => {
    const moves: { from: number; to: number; disc: number }[] = [];
    generateHanoiMoves(n, 0, 2, 1, moves);

    // Initialize pegs
    const pegs: number[][] = [[], [], []];
    for (let i = n; i >= 1; i--) pegs[0].push(i);

    setHanoiState({ pegs: pegs.map(p => [...p]), moves, currentMove: -1 });

    for (let i = 0; i < moves.length; i++) {
      const move = moves[i];
      // Execute move
      const disc = pegs[move.from].pop()!;
      pegs[move.to].push(disc);

      // Add to call stack
      const id = ++idCounter.current;
      setCallStack(prev => [...prev, {
        id,
        label: `Move disc ${move.disc}`,
        args: `Peg ${move.from + 1} → Peg ${move.to + 1}`,
        depth: 0,
        active: true,
        completed: false
      }]);

      setHanoiState({ pegs: pegs.map(p => [...p]), moves, currentMove: i });
      await animStep();

      setCallStack(prev => prev.map(item =>
        item.id === id ? { ...item, active: false, completed: true, result: '✓' } : item
      ));
    }

    return moves.length;
  };

  const start = async () => {
    if (isRunning) return;
    setIsRunning(true);
    stopRef.current = false;
    idCounter.current = 0;
    setCallStack([]);
    setFinalResult('');
    setHanoiState(null);

    try {
      let result: number;
      if (algorithm === 'factorial') {
        result = await visualizeFactorial(inputValue);
        setFinalResult(`${inputValue}! = ${result}`);
      } else if (algorithm === 'fibonacci') {
        const maxN = Math.min(inputValue, 8); // Limit fibonacci to prevent excessive calls
        result = await visualizeFibonacci(maxN);
        setFinalResult(`F(${maxN}) = ${result}`);
      } else {
        result = await visualizeHanoi(inputValue);
        setFinalResult(`Completed in ${result} moves`);
      }
      showToast('Visualization complete!', 'success');
    } catch {
      showToast('Visualization stopped', 'warning');
    }
    setIsRunning(false);
  };

  const stop = () => { stopRef.current = true; };

  const info = recursionAlgorithms[algorithm];
  const maxInput = algorithm === 'fibonacci' ? 8 : algorithm === 'hanoi' ? 7 : 12;

  const pegNames = ['A', 'B', 'C'];
  const discColors = [
    'bg-red-500', 'bg-orange-500', 'bg-yellow-500', 'bg-green-500',
    'bg-blue-500', 'bg-indigo-500', 'bg-purple-500'
  ];

  return (
    <div className="animate-fade-in flex flex-col gap-5">
      {/* Premium Integrated Controller Dashboard */}
      <div className="glass rounded-xl p-5 border border-[var(--border-light)] shadow-2xl relative overflow-hidden">
        {/* Subtle decorative edge lighting */}
        <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[var(--accent-tertiary)] to-transparent opacity-60"></div>
        
        <div className="flex flex-wrap items-center justify-between gap-4">
          {/* Configs */}
          <div className="flex flex-wrap items-center gap-4.5">
            {/* Algorithm Selector */}
            <div className="flex flex-col gap-1.5">
              <label className="text-[11px] font-bold uppercase tracking-wider text-[var(--text-muted)] flex items-center gap-1">
                <span>🔄</span> Algorithm
              </label>
              <select 
                value={algorithm} 
                onChange={e => { 
                  setAlgorithm(e.target.value as RecAlgo); 
                  setCallStack([]); 
                  setFinalResult(''); 
                  setHanoiState(null); 
                }} 
                disabled={isRunning}
                className="shadow-sm"
              >
                <option value="factorial">Factorial</option>
                <option value="fibonacci">Fibonacci Sequence</option>
                <option value="hanoi">Tower of Hanoi</option>
              </select>
            </div>

            {/* Input Value */}
            <div className="flex flex-col gap-1.5">
              <div className="flex justify-between items-center">
                <label className="text-[11px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
                  Input (n)
                </label>
                <span className="text-xs font-mono font-bold text-[var(--accent-secondary)]">
                  {inputValue}
                </span>
              </div>
              <input 
                type="range" 
                min="1" 
                max={maxInput} 
                value={inputValue}
                onChange={e => setInputValue(Number(e.target.value))} 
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

          {/* Actions */}
          <div className="flex items-center gap-2.5">
            {!isRunning ? (
              <button 
                onClick={start} 
                className="btn-primary"
              >
                <span>▶</span> Launch Recursion
              </button>
            ) : (
              <button 
                onClick={stop} 
                className="btn-secondary border-red-500/30 hover:border-red-500 hover:bg-red-500/10 hover:text-red-400"
              >
                ⏹ Stop Execution
              </button>
            )}
          </div>
        </div>

        {/* Live Return Output Bar */}
        {finalResult && (
          <div className="mt-5 pt-3 border-t border-[var(--border-light)] flex items-center gap-3 animate-fade-in">
            <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-400 text-xs">
              ✓
            </span>
            <div className="text-sm font-bold text-[var(--text-primary)]">
              Returned Resolution: <span className="text-emerald-400 font-mono ml-1">{finalResult}</span>
            </div>
          </div>
        )}
      </div>

      {/* Primary Workspace Stage */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Visual Engine Output Container */}
        <div className="lg:col-span-2 glass rounded-xl p-5 flex flex-col justify-between border border-[var(--border-light)] shadow-xl relative">
          {algorithm === 'hanoi' && hanoiState ? (
            /* Premium Tower of Hanoi Visualization */
            <div className="flex-1 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-[var(--text-secondary)] flex items-center gap-1.5">
                    <span>🏛️</span> Tower of Hanoi Simulation
                  </h3>
                  <span className="text-xs font-mono text-[var(--text-muted)]">
                    Discs: <span className="text-[var(--accent-secondary)] font-bold">{inputValue}</span>
                  </span>
                </div>
                <p className="text-xs text-[var(--text-muted)] mb-8">
                  Optimal recursive resolution mapping. Watch the peg stack shifts unfold seamlessly.
                </p>
              </div>

              {/* 3D-Style Peg Display Stage */}
              <div className="flex justify-around items-end gap-2 py-4">
                {hanoiState.pegs.map((peg, pegIdx) => (
                  <div key={pegIdx} className="flex flex-col items-center w-1/3">
                    <span className="text-xs font-bold text-[var(--text-muted)] mb-3 uppercase tracking-widest">
                      Peg {pegNames[pegIdx]}
                    </span>
                    
                    {/* Peg Platform Structure */}
                    <div 
                      className="relative flex flex-col-reverse items-center justify-end w-full max-w-[140px]" 
                      style={{ height: '200px' }}
                    >
                      {/* Peg central rod with subtle metallic gradient */}
                      <div 
                        className="absolute bottom-0 w-2.5 rounded-t-full bg-gradient-to-r from-gray-600 via-gray-400 to-gray-700 shadow-inner" 
                        style={{ height: '180px' }} 
                      />
                      
                      {/* Premium Base platform */}
                      <div className="absolute bottom-0 w-full h-3 rounded-md bg-gradient-to-b from-gray-700 to-gray-900 border border-white/10 shadow-lg" />
                      
                      {/* Stacked Interactive Discs */}
                      <div className="w-full flex flex-col-reverse items-center pb-3 z-10">
                        {peg.map((disc, discIdx) => (
                          <div
                            key={`${pegIdx}-${discIdx}`}
                            className={`hanoi-disc ${discColors[(disc - 1) % discColors.length]} my-[1px] flex items-center justify-center`}
                            style={{
                              width: `${40 + disc * 13}px`,
                            }}
                          >
                            <span className="text-[10px] font-mono font-bold text-white drop-shadow">
                              {disc}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Live Move Guide */}
              {hanoiState.currentMove >= 0 && (
                <div className="mt-6 pt-3 border-t border-[var(--border-light)] text-center text-xs font-mono text-[var(--accent-secondary)] bg-[var(--bg-secondary)] py-2 rounded-lg border border-[var(--border-light)]">
                  Active Instruction [{hanoiState.currentMove + 1}/{hanoiState.moves.length}] → Transfer Disc <span className="font-bold text-white">{hanoiState.moves[hanoiState.currentMove].disc}</span> from Peg <span className="font-bold text-white">{pegNames[hanoiState.moves[hanoiState.currentMove].from]}</span> to Peg <span className="font-bold text-white">{pegNames[hanoiState.moves[hanoiState.currentMove].to]}</span>
                </div>
              )}
            </div>
          ) : (
            /* Premium Call Stack View */
            <div className="flex-1 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-[var(--text-secondary)] flex items-center gap-1.5">
                    <span>📚</span> Live Call Stack Memory Map
                  </h3>
                  <span className="text-xs font-mono text-[var(--text-muted)]">
                    Active Stack Frames
                  </span>
                </div>
                <p className="text-xs text-[var(--text-muted)] mb-4">
                  Each invoked sub-problem pushes a frame onto the stack. Frames pop back upon returning.
                </p>
              </div>

              {/* Connected Node Workspace */}
              <div className="space-y-2 max-h-[360px] overflow-y-auto pr-2 scrollbar-thin my-2 flex-1">
                {callStack.length === 0 ? (
                  <div className="flex flex-col items-center justify-center h-full text-center text-xs text-[var(--text-muted)] min-h-[200px] border border-dashed border-[var(--border-light)] rounded-lg">
                    <span>💡 Select "Launch Recursion" to inspect live stack memory traces</span>
                  </div>
                ) : (
                  callStack.map(item => (
                    <div
                      key={item.id}
                      className={`tree-node ${item.active ? 'active' : ''} ${item.completed ? 'completed' : ''} 
                        rounded-lg px-3 py-2 text-xs font-mono animate-fade-in flex items-center justify-between bg-[var(--bg-secondary)] border border-[var(--border-light)] shadow-sm`}
                      style={{
                        marginLeft: `${item.depth * 20}px`,
                      }}
                    >
                      <span className="flex items-center gap-2">
                        <span className="text-[var(--accent-primary)] font-bold">
                          {'↳'}
                        </span>
                        <span className="font-bold text-[var(--text-primary)]">
                          {item.label}
                        </span>
                        <span className="text-[var(--text-muted)] text-[11px]">
                          ({item.args})
                        </span>
                      </span>

                      {item.result && (
                        <span className="font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20 text-[11px]">
                          {item.result}
                        </span>
                      )}
                    </div>
                  ))
                )}
              </div>

              {/* Status strip */}
              <div className="mt-4 pt-3 border-t border-[var(--border-light)] flex items-center justify-center gap-6">
                <span className="flex items-center gap-1.5 text-xs text-[var(--text-secondary)]">
                  <span className="w-2.5 h-2.5 rounded bg-[var(--accent-glow)] border border-[var(--accent-primary)]"></span> Pushed Frame
                </span>
                <span className="flex items-center gap-1.5 text-xs text-[var(--text-secondary)]">
                  <span className="w-2.5 h-2.5 rounded bg-emerald-500/20 border border-emerald-500"></span> Resolved Return
                </span>
              </div>
            </div>
          )}
        </div>

        {/* Info panel */}
        <div className="lg:col-span-1">
          <AlgorithmInfoPanel info={info} />
        </div>
      </div>
    </div>
  );
}
