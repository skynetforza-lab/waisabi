import { useState } from 'react';
import { ChevronDown, ChevronUp, Plus, Send, X, Sparkles } from 'lucide-react';
import { Badge } from '../components/ui/Badge';

const mockTargets = [
  { id: '1', company: 'DataStream Corp', sector: 'Data Analytics', revenue: '$45M', score: 92, rationale: 'Strong overlap in data infra, complementary customer base in FSI' },
  { id: '2', company: 'Nexus Payments', sector: 'FinTech', revenue: '$28M', score: 87, rationale: 'Payment rails align with buyer\'s expansion into embedded finance' },
  { id: '3', company: 'CloudOps Pro', sector: 'SaaS', revenue: '$19M', score: 81, rationale: 'Bolt-on for cloud management; 60% customer overlap' },
  { id: '4', company: 'Sentinel Security', sector: 'Cybersecurity', revenue: '$62M', score: 76, rationale: 'Addresses buyer\'s security product gap' },
];

const buyers = ['Strategic Corp A', 'PE Group B', 'Tech Conglomerate C', 'Industrial Holdings D'];

type SamuraiMsg = { role: 'ai' | 'user'; text: string };

const initMessages: SamuraiMsg[] = [
  { role: 'ai', text: "I'm WAISABI. Tell me about the acquirer's thesis and I'll surface the best-fit acquisition targets from our database." },
];

const samplePrompts = [
  'Find bolt-on targets for a US FinTech acquirer under $50M revenue',
  'Show SaaS companies with 80%+ gross margins for a PE buyer',
];

export function CompanyMatching() {
  const [buyer, setBuyer] = useState('');
  const [hasRun, setHasRun] = useState(true);
  const [showSamurai, setShowSamurai] = useState(true);
  const [filtersExpanded, setFiltersExpanded] = useState(true);
  const [buyerExpanded, setBuyerExpanded] = useState(true);
  const [samuraiInput, setSamuraiInput] = useState('');
  const [messages, setMessages] = useState<SamuraiMsg[]>(initMessages);
  const [filters, setFilters] = useState({ geography: '', sector: '', dealSize: '', stage: '' });

  const handleSamuraiSend = (text?: string) => {
    const msg = text || samuraiInput;
    if (!msg.trim()) return;
    setMessages(prev => [
      ...prev,
      { role: 'user', text: msg },
      { role: 'ai', text: `Searching for targets matching "${msg}"... I've updated the results table with the best matches. Each includes a rationale based on strategic fit.` },
    ]);
    setSamuraiInput('');
    setHasRun(true);
  };

  return (
    <div className="flex h-full overflow-hidden">
      {/* LEFT: Filter sidebar */}
      <div className="w-72 flex-shrink-0 border-r border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 flex flex-col overflow-y-auto">
        <div className="px-4 pt-5 pb-3 border-b border-gray-100 dark:border-gray-700">
          <h2 className="text-sm font-semibold text-gray-800 dark:text-gray-200 mb-1">Company Matching</h2>
          <p className="text-xs text-gray-400 dark:text-gray-500 mb-3">Find acquisition targets for a strategic buyer.</p>
          <button
            onClick={() => setHasRun(true)}
            className="w-full flex items-center justify-center gap-1.5 py-2 rounded-lg bg-[#2563EB] text-white text-sm font-medium hover:bg-[#1D4ED8] transition-colors cursor-pointer"
          >
            Run Match
          </button>
        </div>

        <div className="flex-1 overflow-y-auto">
          {/* Buyer */}
          <div className="border-b border-gray-100 dark:border-gray-700">
            <button onClick={() => setBuyerExpanded(v => !v)}
              className="w-full flex items-center justify-between px-4 py-3 text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors cursor-pointer border-0 bg-transparent">
              <span className="flex items-center gap-2">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="14" height="14"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
                Acquirer / Buyer
              </span>
              {buyerExpanded ? <ChevronUp size={14} className="text-gray-400" /> : <ChevronDown size={14} className="text-gray-400" />}
            </button>
            {buyerExpanded && (
              <div className="px-4 pb-4">
                <div className="relative">
                  <select value={buyer} onChange={e => setBuyer(e.target.value)}
                    className="w-full border border-gray-200 dark:border-gray-600 rounded-lg px-3 py-2 text-xs outline-none focus:border-[#2563EB] bg-white dark:bg-gray-900 text-gray-600 dark:text-gray-300 appearance-none cursor-pointer">
                    <option value="">— Select or enter buyer —</option>
                    {buyers.map(b => <option key={b}>{b}</option>)}
                  </select>
                  <ChevronDown size={12} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                </div>
              </div>
            )}
          </div>

          {/* Filters */}
          <div className="border-b border-gray-100 dark:border-gray-700">
            <button onClick={() => setFiltersExpanded(v => !v)}
              className="w-full flex items-center justify-between px-4 py-3 text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors cursor-pointer border-0 bg-transparent">
              <span className="flex items-center gap-2">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="14" height="14"><polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/></svg>
                Target Filters
              </span>
              {filtersExpanded ? <ChevronUp size={14} className="text-gray-400" /> : <ChevronDown size={14} className="text-gray-400" />}
            </button>
            {filtersExpanded && (
              <div className="px-4 pb-4 space-y-3">
                {[
                  { label: 'Geography', key: 'geography', opts: ['Global', 'North America', 'Europe', 'Asia', 'Middle East'] },
                  { label: 'Sector', key: 'sector', opts: ['Technology', 'Healthcare', 'FinTech', 'SaaS', 'Consumer', 'Industrials'] },
                  { label: 'Deal size', key: 'dealSize', opts: ['$0–50M', '$50M–200M', '$200M–1B', '$1B+'] },
                  { label: 'Stage', key: 'stage', opts: ['Seed / Early', 'Series A', 'Growth', 'Pre-IPO', 'Profitable'] },
                ].map(({ label, key, opts }) => (
                  <div key={key}>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">{label}</p>
                    <div className="relative">
                      <select value={filters[key as keyof typeof filters]}
                        onChange={e => setFilters(p => ({ ...p, [key]: e.target.value }))}
                        className="w-full border border-gray-200 dark:border-gray-600 rounded-lg px-3 py-2 text-xs outline-none focus:border-[#2563EB] bg-white dark:bg-gray-900 text-gray-600 dark:text-gray-300 appearance-none cursor-pointer">
                        <option value="">All</option>
                        {opts.map(o => <option key={o}>{o}</option>)}
                      </select>
                      <ChevronDown size={12} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="px-4 py-3 border-t border-gray-100 dark:border-gray-700">
          <p className="text-xs text-gray-400">Showing <span className="font-semibold text-gray-600 dark:text-gray-400">{hasRun ? mockTargets.length : 0}</span> targets</p>
        </div>
      </div>

      {/* CENTER: Results table */}
      <div className="flex-1 flex flex-col overflow-hidden bg-[#F8F9FA] dark:bg-[#0F172A]">
        <div className="flex items-center justify-between px-5 py-3.5 border-b border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800">
          <div>
            <h3 className="text-sm font-semibold text-gray-800 dark:text-gray-200">Target Companies</h3>
            {hasRun && <p className="text-xs text-gray-400 mt-0.5">{mockTargets.length} matches · sorted by match score</p>}
          </div>
          {!showSamurai && (
            <button onClick={() => setShowSamurai(true)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#2563EB] text-white text-xs font-medium hover:bg-[#1D4ED8] transition-colors cursor-pointer">
              <Sparkles size={11} />
              Chat with WAISABI
            </button>
          )}
        </div>

        <div className="flex-1 overflow-auto">
          {hasRun ? (
            <table className="w-full text-sm">
              <thead className="bg-white dark:bg-gray-800 sticky top-0 z-10">
                <tr className="border-b border-gray-100 dark:border-gray-700">
                  {['Target Company', 'Sector', 'Revenue Est.', 'Match Score', 'Rationale', 'Actions'].map(h => (
                    <th key={h} className="text-left px-4 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wide">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {mockTargets.sort((a, b) => b.score - a.score).map((t, i) => (
                  <tr key={t.id} className={`bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors ${i < mockTargets.length - 1 ? 'border-b border-gray-50 dark:border-gray-700/50' : ''}`}>
                    <td className="px-4 py-3 font-medium text-gray-900 dark:text-gray-100">{t.company}</td>
                    <td className="px-4 py-3 text-gray-600 dark:text-gray-400">{t.sector}</td>
                    <td className="px-4 py-3 font-medium text-gray-800 dark:text-gray-200">{t.revenue}</td>
                    <td className="px-4 py-3"><Badge label={`${t.score}%`} variant="match" /></td>
                    <td className="px-4 py-3 text-xs text-gray-500 dark:text-gray-400 max-w-xs">{t.rationale}</td>
                    <td className="px-4 py-3">
                      <div className="flex gap-1.5">
                        <button className="text-xs text-[#2563EB] hover:underline cursor-pointer border-0 bg-transparent whitespace-nowrap">View</button>
                        <span className="text-gray-200 dark:text-gray-700">|</span>
                        <button className="text-xs text-gray-400 hover:text-gray-600 flex items-center gap-0.5 cursor-pointer border-0 bg-transparent whitespace-nowrap">
                          <Plus size={10} /> Add
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <div className="flex items-center justify-center h-full">
              <p className="text-sm text-gray-400">Select a buyer and click <strong className="text-gray-600 dark:text-gray-300">Run Match</strong> to find targets.</p>
            </div>
          )}
        </div>
      </div>

      {/* RIGHT: WAISABI chat panel */}
      {showSamurai && (
        <div className="w-80 flex-shrink-0 border-l border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 flex flex-col">
          <div className="flex items-start justify-between px-4 py-3.5 border-b border-gray-100 dark:border-gray-700">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#2563EB] to-[#7C3AED] flex items-center justify-center flex-shrink-0">
                <Sparkles size={14} className="text-white" />
              </div>
              <div>
                <p className="text-sm font-semibold text-gray-800 dark:text-gray-200">WAISABI</p>
                <span className="text-[10px] bg-[#EFF6FF] dark:bg-[#1e3a5f] text-[#2563EB] px-1.5 py-0.5 rounded font-medium">Beta</span>
              </div>
            </div>
            <button onClick={() => setShowSamurai(false)} className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 cursor-pointer border-0 bg-transparent p-1">
              <X size={15} />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3">
            {messages.map((msg, i) => (
              msg.role === 'ai' ? (
                <div key={i}>
                  <p className="text-xs text-gray-600 dark:text-gray-300 leading-relaxed">{msg.text}</p>
                  {i === 0 && (
                    <div className="mt-3 space-y-2">
                      <p className="text-[10px] text-gray-400 uppercase tracking-wider">Examples</p>
                      {samplePrompts.map((p, j) => (
                        <button key={j} onClick={() => handleSamuraiSend(p)}
                          className="w-full text-left flex items-start gap-2 p-2.5 rounded-lg border border-gray-100 dark:border-gray-700 hover:border-[#2563EB]/40 hover:bg-[#EFF6FF]/40 dark:hover:bg-[#1e3a5f]/40 transition-colors cursor-pointer bg-white dark:bg-gray-900/50">
                          <div className="w-5 h-5 rounded-full bg-[#EFF6FF] dark:bg-[#1e3a5f] flex items-center justify-center flex-shrink-0 mt-0.5">
                            <Sparkles size={9} className="text-[#2563EB]" />
                          </div>
                          <span className="text-xs text-gray-600 dark:text-gray-300">{p}</span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <div key={i} className="flex justify-end">
                  <div className="bg-[#2563EB] text-white text-xs px-3 py-2 rounded-xl rounded-tr-sm max-w-[80%] leading-relaxed">{msg.text}</div>
                </div>
              )
            ))}
          </div>

          <div className="px-4 py-3 border-t border-gray-100 dark:border-gray-700">
            <div className="flex items-center gap-2 border border-gray-200 dark:border-gray-600 rounded-xl px-3 py-2 bg-gray-50 dark:bg-gray-900/50 focus-within:border-[#2563EB] focus-within:bg-white dark:focus-within:bg-gray-800 transition-colors">
              <Sparkles size={13} className="text-gray-400 flex-shrink-0" />
              <input value={samuraiInput} onChange={e => setSamuraiInput(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && !e.shiftKey && handleSamuraiSend()}
                placeholder="What are you looking for?"
                className="flex-1 text-xs outline-none bg-transparent text-gray-700 dark:text-gray-300 placeholder-gray-400" />
              <button onClick={() => handleSamuraiSend()} disabled={!samuraiInput.trim()}
                className="text-gray-400 hover:text-[#2563EB] disabled:opacity-30 cursor-pointer border-0 bg-transparent transition-colors">
                <Send size={13} />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
