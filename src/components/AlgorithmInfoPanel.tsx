// ========================================
// Algorithm Info & Code Panel
// ========================================
import { useState } from 'react';
import { AlgorithmInfo } from '../utils/algorithms';
import { useToast } from './Toast';

interface Props {
  info: AlgorithmInfo;
}

export default function AlgorithmInfoPanel({ info }: Props) {
  const [activeTab, setActiveTab] = useState<'info' | 'pseudocode' | 'code'>('info');
  const [codeLang, setCodeLang] = useState<'cpp' | 'java' | 'javascript'>('javascript');
  const { showToast } = useToast();

  const handleCopy = (text: string, type: string) => {
    navigator.clipboard.writeText(text);
    showToast(`${type} copied to clipboard!`, 'success');
  };

  return (
    <div className="glass rounded-xl overflow-hidden animate-fade-in flex flex-col h-full border border-[var(--border-light)] shadow-xl">
      {/* Premium Header / Tab Navigation */}
      <div className="flex items-center justify-between px-2 pt-2 bg-[var(--bg-secondary)] border-b border-[var(--border-light)]">
        <div className="flex gap-1">
          <button
            onClick={() => setActiveTab('info')}
            className={`px-3 py-2.5 text-xs font-semibold rounded-t-lg transition-all flex items-center gap-1.5 ${
              activeTab === 'info' 
                ? 'bg-[var(--bg-glass)] text-[var(--text-primary)] border-t-2 border-[var(--accent-primary)]' 
                : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-glass-hover)]'
            }`}
          >
            <span className="text-sm">📚</span> Info
          </button>
          <button
            onClick={() => setActiveTab('pseudocode')}
            className={`px-3 py-2.5 text-xs font-semibold rounded-t-lg transition-all flex items-center gap-1.5 ${
              activeTab === 'pseudocode' 
                ? 'bg-[var(--bg-glass)] text-[var(--text-primary)] border-t-2 border-[var(--accent-primary)]' 
                : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-glass-hover)]'
            }`}
          >
            <span className="text-sm">📝</span> Pseudocode
          </button>
          <button
            onClick={() => setActiveTab('code')}
            className={`px-3 py-2.5 text-xs font-semibold rounded-t-lg transition-all flex items-center gap-1.5 ${
              activeTab === 'code' 
                ? 'bg-[var(--bg-glass)] text-[var(--text-primary)] border-t-2 border-[var(--accent-primary)]' 
                : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-glass-hover)]'
            }`}
          >
            <span className="text-sm">💻</span> Code
          </button>
        </div>
        
        {/* Decorative Status Dots */}
        <div className="flex gap-1.5 pr-3">
          <span className="w-2.5 h-2.5 rounded-full bg-red-500/80 border border-red-500/20"></span>
          <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/80 border border-yellow-500/20"></span>
          <span className="w-2.5 h-2.5 rounded-full bg-green-500/80 border border-green-500/20"></span>
        </div>
      </div>

      {/* Content Area */}
      <div className="p-5 overflow-y-auto flex-1 max-h-[500px] scrollbar-thin">
        {activeTab === 'info' && (
          <div className="space-y-5 animate-fade-in">
            {/* Header / Definition */}
            <div className="border-b border-[var(--border-light)] pb-4">
              <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-md bg-[var(--accent-glow)] text-[var(--accent-secondary)] text-xs font-bold mb-2">
                {info.name}
              </div>
              <p className="text-sm leading-relaxed text-[var(--text-primary)] font-medium">
                {info.definition}
              </p>
            </div>

            {/* Working Principle */}
            <div>
              <h4 className="text-xs font-bold tracking-wider uppercase text-[var(--accent-secondary)] mb-1.5 flex items-center gap-1.5">
                <span>⚙️</span> How It Works
              </h4>
              <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                {info.workingPrinciple}
              </p>
            </div>

            {/* Complexity Matrix */}
            <div>
              <h4 className="text-xs font-bold tracking-wider uppercase text-[var(--accent-secondary)] mb-2 flex items-center gap-1.5">
                <span>📊</span> Complexity Analysis
              </h4>
              <div className="grid grid-cols-2 gap-2.5">
                <div className="bg-[var(--bg-secondary)] border border-[var(--border-light)] rounded-lg p-2.5 flex flex-col justify-between">
                  <span className="text-[10px] font-medium text-[var(--text-muted)] uppercase tracking-wider">Best Case</span>
                  <div className="complexity-badge bg-green-500/10 text-green-400 border-green-500/20 mt-1 self-start">
                    {info.timeComplexity.best}
                  </div>
                </div>
                <div className="bg-[var(--bg-secondary)] border border-[var(--border-light)] rounded-lg p-2.5 flex flex-col justify-between">
                  <span className="text-[10px] font-medium text-[var(--text-muted)] uppercase tracking-wider">Average Case</span>
                  <div className="complexity-badge bg-yellow-500/10 text-yellow-400 border-yellow-500/20 mt-1 self-start">
                    {info.timeComplexity.average}
                  </div>
                </div>
                <div className="bg-[var(--bg-secondary)] border border-[var(--border-light)] rounded-lg p-2.5 flex flex-col justify-between">
                  <span className="text-[10px] font-medium text-[var(--text-muted)] uppercase tracking-wider">Worst Case</span>
                  <div className="complexity-badge bg-red-500/10 text-red-400 border-red-500/20 mt-1 self-start">
                    {info.timeComplexity.worst}
                  </div>
                </div>
                <div className="bg-[var(--bg-secondary)] border border-[var(--border-light)] rounded-lg p-2.5 flex flex-col justify-between">
                  <span className="text-[10px] font-medium text-[var(--text-muted)] uppercase tracking-wider">Space Complexity</span>
                  <div className="complexity-badge bg-blue-500/10 text-blue-400 border-blue-500/20 mt-1 self-start">
                    {info.spaceComplexity}
                  </div>
                </div>
              </div>
            </div>

            {/* Pros & Cons Columns */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
              {/* Advantages */}
              <div className="bg-green-500/5 border border-green-500/10 rounded-lg p-3">
                <h4 className="text-xs font-bold text-green-400 mb-2 flex items-center gap-1">
                  <span>✓</span> Advantages
                </h4>
                <ul className="space-y-1.5">
                  {info.advantages.map((adv, i) => (
                    <li key={i} className="text-[11px] text-[var(--text-secondary)] flex items-start gap-1.5">
                      <span className="text-green-400 shrink-0">•</span>
                      <span>{adv}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Disadvantages */}
              <div className="bg-red-500/5 border border-red-500/10 rounded-lg p-3">
                <h4 className="text-xs font-bold text-red-400 mb-2 flex items-center gap-1">
                  <span>✕</span> Disadvantages
                </h4>
                <ul className="space-y-1.5">
                  {info.disadvantages.map((dis, i) => (
                    <li key={i} className="text-[11px] text-[var(--text-secondary)] flex items-start gap-1.5">
                      <span className="text-red-400 shrink-0">•</span>
                      <span>{dis}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Applications */}
            <div>
              <h4 className="text-xs font-bold tracking-wider uppercase text-[var(--info)] mb-1.5 flex items-center gap-1.5">
                <span>🌍</span> Real-World Applications
              </h4>
              <div className="flex flex-wrap gap-1.5">
                {info.realWorldApplications.map((app, i) => (
                  <span key={i} className="text-[11px] bg-[var(--bg-secondary)] border border-[var(--border-light)] text-[var(--text-secondary)] px-2.5 py-1 rounded-md hover:text-[var(--text-primary)] hover:border-[var(--border-color)] transition-all">
                    {app}
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'pseudocode' && (
          <div className="animate-fade-in relative group">
            <button
              onClick={() => handleCopy(info.pseudocode, 'Pseudocode')}
              className="absolute top-2 right-2 bg-[var(--bg-glass-hover)] hover:bg-[var(--accent-primary)] text-[var(--text-secondary)] hover:text-white px-2.5 py-1 rounded-md text-[10px] font-medium transition-all opacity-0 group-hover:opacity-100 flex items-center gap-1"
              title="Copy Pseudocode"
            >
              📋 Copy
            </button>
            <pre className="code-block p-4 rounded-lg overflow-x-auto bg-[var(--bg-primary)] border border-[var(--border-light)] text-[var(--text-primary)] text-xs shadow-inner">
              {info.pseudocode}
            </pre>
          </div>
        )}

        {activeTab === 'code' && (
          <div className="animate-fade-in flex flex-col h-full">
            {/* Language Selection bar */}
            <div className="flex items-center justify-between mb-3">
              <div className="flex gap-1 bg-[var(--bg-secondary)] p-1 rounded-lg border border-[var(--border-light)]">
                {(['cpp', 'java', 'javascript'] as const).map(lang => (
                  <button
                    key={lang}
                    onClick={() => setCodeLang(lang)}
                    className={`px-2.5 py-1 rounded-md text-xs font-medium transition-all ${
                      codeLang === lang 
                        ? 'bg-[var(--accent-primary)] text-white shadow-sm' 
                        : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    {lang === 'cpp' ? 'C++' : lang === 'java' ? 'Java' : 'JavaScript'}
                  </button>
                ))}
              </div>

              <button
                onClick={() => handleCopy(info.code[codeLang], 'Code')}
                className="bg-[var(--bg-secondary)] hover:bg-[var(--accent-primary)] text-[var(--text-secondary)] hover:text-white px-2.5 py-1 rounded-md text-xs font-medium transition-all border border-[var(--border-light)] flex items-center gap-1"
                title="Copy Code"
              >
                📋 Copy
              </button>
            </div>

            <pre className="code-block p-4 rounded-lg overflow-x-auto bg-[var(--bg-primary)] border border-[var(--border-light)] text-[var(--text-primary)] text-xs shadow-inner flex-1">
              {info.code[codeLang]}
            </pre>
          </div>
        )}
      </div>
    </div>
  );
}
