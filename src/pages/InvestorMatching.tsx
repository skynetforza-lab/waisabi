import { useState } from 'react';
import { ChevronDown, ChevronUp, Plus, Upload, Send, X, Sparkles, ChevronRight } from 'lucide-react';
import { Badge } from '../components/ui/Badge';
import { Modal } from '../components/ui/Modal';
import { Button } from '../components/ui/Button';
import { mockInvestors, mockDeals } from '../data/mockData';

const categories = ['All', 'PE Funds', 'VC Funds', 'Family Offices', 'Sovereign Wealth', 'Corporate Strategics', 'HNW/Angels'];

const categoryCounts: Record<string, number> = {
  'All': 8, 'PE Funds': 1, 'VC Funds': 3, 'Family Offices': 1,
  'Sovereign Wealth': 2, 'Corporate Strategics': 1, 'HNW/Angels': 0,
};

type SamuraiMsg = { role: 'ai' | 'user'; text: string };

const initMessages: SamuraiMsg[] = [
  { role: 'ai', text: "I'm WAISABI. Tell me about your deal and I'll match the best investors by sector focus, ticket size, geography, and thesis." },
];

const samplePrompts = [
  'Find VCs investing in B2B SaaS Series B in the US',
  'Show family offices with $20M+ ticket size in Europe',
];

export function InvestorMatching() {
  const [selectedCat, setSelectedCat] = useState('All');
  const [linkedDeal, setLinkedDeal] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);
  const [showSamurai, setShowSamurai] = useState(true);
  const [filtersExpanded, setFiltersExpanded] = useState(true);
  const [dealExpanded, setDealExpanded] = useState(true);
  const [samuraiInput, setSamuraiInput] = useState('');
  const [messages, setMessages] = useState<SamuraiMsg[]>(initMessages);
  const [filters, setFilters] = useState({ country: '', aum: '', ticket: '', sector: '' });

  const filtered = selectedCat === 'All'
    ? mockInvestors
    : mockInvestors.filter(i => i.category === selectedCat);

  const handleSamuraiSend = (text?: string) => {
    const msg = text || samuraiInput;
    if (!msg.trim()) return;
    setMessages(prev => [
      ...prev,
      { role: 'user', text: msg },
      { role: 'ai', text: `Running match for "${msg}"... I've filtered the investor table to show the most relevant matches. You can refine further using the filters on the left.` },
    ]);
    setSamuraiInput('');
  };

  return (
    <div className="flex h-full overflow-hidden">
      {/* LEFT: Filter sidebar */}
      <div className="w-72 flex-shrink-0 border-r border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 flex flex-col overflow-y-auto">
        <div className="px-4 pt-5 pb-3 border-b border-gray-100 dark:border-gray-700">
          <h2 className="text-sm font-semibold text-gray-800 dark:text-gray-200 mb-1">Investor Matching</h2>
          <p className="text-xs text-gray-400 dark:text-gray-500 mb-3">Browse the universe or match to a deal.</p>
          <div className="flex gap-2">
            <button className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg bg-[#2563EB] text-white text-sm font-medium hover:bg-[#1D4ED8] transition-colors cursor-pointer">
              Run Match
            </button>
            <button
              onClick={() => setShowAddModal(true)}
              className="flex-1 py-2 rounded-lg border border-gray-200 dark:border-gray-600 text-sm font-medium text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors cursor-pointer bg-white dark:bg-transparent"
            >
              + Add
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto">
          {/* Linked deal */}
          <div className="border-b border-gray-100 dark:border-gray-700">
            <button
              onClick={() => setDealExpanded(v => !v)}
              className="w-full flex items-center justify-between px-4 py-3 text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors cursor-pointer border-0 bg-transparent"
            >
              <span className="flex items-center gap-2">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="14" height="14"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>
                Linked Deal
              </span>
              {dealExpanded ? <ChevronUp size={14} className="text-gray-400" /> : <ChevronDown size={14} className="text-gray-400" />}
            </button>
            {dealExpanded && (
              <div className="px-4 pb-4">
                <div className="relative">
                  <select value={linkedDeal} onChange={e => setLinkedDeal(e.target.value)}
                    className="w-full border border-gray-200 dark:border-gray-600 rounded-lg px-3 py-2 text-xs outline-none focus:border-[#2563EB] bg-white dark:bg-gray-900 text-gray-600 dark:text-gray-300 appearance-none cursor-pointer">
                    <option value="">— Select a deal —</option>
                    {mockDeals.map(d => <option key={d.id} value={d.id}>{d.name}</option>)}
                  </select>
                  <ChevronDown size={12} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                </div>
              </div>
            )}
          </div>

          {/* Investor type */}
          <div className="border-b border-gray-100 dark:border-gray-700">
            <button
              onClick={() => setFiltersExpanded(v => !v)}
              className="w-full flex items-center justify-between px-4 py-3 text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors cursor-pointer border-0 bg-transparent"
            >
              <span className="flex items-center gap-2">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="14" height="14"><rect x="2" y="7" width="20" height="15" rx="2"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/></svg>
                Investor Filters
              </span>
              {filtersExpanded ? <ChevronUp size={14} className="text-gray-400" /> : <ChevronDown size={14} className="text-gray-400" />}
            </button>
            {filtersExpanded && (
              <div className="px-4 pb-4 space-y-3">
                {[
                  { label: 'Investor type', key: 'type', opts: categories.slice(1), placeholder: 'All types' },
                  { label: 'Geography', key: 'country', opts: ['USA', 'UK', 'Europe', 'Asia', 'Middle East', 'Global'], placeholder: 'All geographies' },
                  { label: 'AUM range', key: 'aum', opts: ['< $100M', '$100M – $1B', '$1B – $10B', '$10B+'], placeholder: 'e.g. $1B – $10B' },
                  { label: 'Ticket size', key: 'ticket', opts: ['< $5M', '$5M – $25M', '$25M – $100M', '$100M+'], placeholder: 'e.g. $25M – $100M' },
                  { label: 'Sector focus', key: 'sector', opts: ['Technology', 'Healthcare', 'FinTech', 'Consumer', 'Industrials', 'Real Estate'], placeholder: 'e.g. Technology' },
                ].map(({ label, key, opts, placeholder }) => (
                  <div key={key}>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">{label}</p>
                    <div className="relative">
                      <select
                        value={filters[key as keyof typeof filters] || ''}
                        onChange={e => setFilters(p => ({ ...p, [key]: e.target.value }))}
                        className="w-full border border-gray-200 dark:border-gray-600 rounded-lg px-3 py-2 text-xs outline-none focus:border-[#2563EB] bg-white dark:bg-gray-900 text-gray-600 dark:text-gray-300 appearance-none cursor-pointer"
                      >
                        <option value="">{placeholder}</option>
                        {opts.map(o => <option key={o}>{o}</option>)}
                      </select>
                      <ChevronDown size={12} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                    </div>
                  </div>
                ))}
                <div className="flex gap-2 pt-1">
                  <button className="flex-1 flex items-center justify-center gap-1 py-1.5 rounded-lg border border-gray-200 dark:border-gray-600 text-xs text-gray-500 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors cursor-pointer bg-white dark:bg-transparent">
                    <Upload size={11} /> CSV
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="px-4 py-3 border-t border-gray-100 dark:border-gray-700">
          <p className="text-xs text-gray-400">Showing <span className="font-semibold text-gray-600 dark:text-gray-400">{filtered.length}</span> investors</p>
        </div>
      </div>

      {/* CENTER: Investor table */}
      <div className="flex-1 flex flex-col overflow-hidden bg-[#F8F9FA] dark:bg-[#0F172A]">
        {/* Category tabs */}
        <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 px-5 py-0 flex items-center gap-0 overflow-x-auto">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCat(cat)}
              className={`flex items-center gap-1.5 px-4 py-3.5 text-sm font-medium border-b-2 whitespace-nowrap transition-colors cursor-pointer border-0 bg-transparent
                ${selectedCat === cat ? 'border-[#2563EB] text-[#2563EB]' : 'border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200'}`}
            >
              {cat}
              <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-medium
                ${selectedCat === cat ? 'bg-[#EFF6FF] text-[#2563EB]' : 'bg-gray-100 dark:bg-gray-700 text-gray-500 dark:text-gray-400'}`}>
                {categoryCounts[cat] ?? 0}
              </span>
            </button>
          ))}
          <div className="ml-auto flex-shrink-0 pr-2 flex items-center gap-2">
            {!showSamurai && (
              <button onClick={() => setShowSamurai(true)}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#2563EB] text-white text-xs font-medium hover:bg-[#1D4ED8] transition-colors cursor-pointer">
                <Sparkles size={11} />
                Chat with WAISABI
              </button>
            )}
            <button onClick={() => setShowAddModal(true)}
              className="flex items-center gap-1 px-3 py-1.5 rounded-lg border border-gray-200 dark:border-gray-700 text-xs font-medium text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors cursor-pointer bg-white dark:bg-transparent">
              <Plus size={11} /> Add Investor
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-auto">
          <table className="w-full text-sm">
            <thead className="bg-white dark:bg-gray-800 sticky top-0 z-10">
              <tr className="border-b border-gray-100 dark:border-gray-700">
                {['Investor', 'Category', 'Country', 'AUM', 'Ticket Size', 'Sector Focus', 'Match', 'Actions'].map(h => (
                  <th key={h} className="text-left px-4 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wide whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((inv, i) => (
                <tr key={inv.id} className={`bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors ${i < filtered.length - 1 ? 'border-b border-gray-50 dark:border-gray-700/50' : ''}`}>
                  <td className="px-4 py-3 font-medium text-gray-900 dark:text-gray-100">{inv.name}</td>
                  <td className="px-4 py-3 text-gray-600 dark:text-gray-400 text-xs">{inv.category}</td>
                  <td className="px-4 py-3 text-gray-600 dark:text-gray-400">{inv.country}</td>
                  <td className="px-4 py-3 text-gray-600 dark:text-gray-400 text-xs">{inv.aum}</td>
                  <td className="px-4 py-3 text-gray-600 dark:text-gray-400 text-xs whitespace-nowrap">{inv.ticketSize}</td>
                  <td className="px-4 py-3">
                    <div className="flex flex-wrap gap-1">
                      {inv.sectorFocus.slice(0, 2).map(s => <Badge key={s} label={s} />)}
                      {inv.sectorFocus.length > 2 && <span className="text-xs text-gray-400">+{inv.sectorFocus.length - 2}</span>}
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    {inv.matchScore ? <Badge label={`${inv.matchScore}%`} variant="match" /> : <span className="text-gray-300">—</span>}
                  </td>
                  <td className="px-4 py-3">
                    <button className="text-xs text-[#2563EB] hover:underline flex items-center gap-0.5 cursor-pointer border-0 bg-transparent whitespace-nowrap">
                      View <ChevronRight size={11} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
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
                    <div className="mt-3">
                      <p className="text-[10px] text-gray-400 uppercase tracking-wider mb-2">Examples</p>
                      <div className="space-y-2">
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
              <input
                value={samuraiInput}
                onChange={e => setSamuraiInput(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && !e.shiftKey && handleSamuraiSend()}
                placeholder="What are you looking for?"
                className="flex-1 text-xs outline-none bg-transparent text-gray-700 dark:text-gray-300 placeholder-gray-400"
              />
              <button onClick={() => handleSamuraiSend()} disabled={!samuraiInput.trim()}
                className="text-gray-400 hover:text-[#2563EB] disabled:opacity-30 cursor-pointer border-0 bg-transparent transition-colors">
                <Send size={13} />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Add Investor Modal */}
      <Modal open={showAddModal} onClose={() => setShowAddModal(false)} title="Add Investor" width="max-w-xl">
        <div className="p-6 grid grid-cols-2 gap-4">
          {[['Name *', 'name', 'text'], ['Country', 'country', 'text'], ['Contact Person', 'contact', 'text'],
            ['Email', 'email', 'email'], ['Phone', 'phone', 'tel'], ['AUM', 'aum', 'text'],
            ['Ticket Size', 'ticket', 'text'], ['Notes', 'notes', 'text']].map(([label, name, type]) => (
            <div key={name as string} className={name === 'notes' ? 'col-span-2' : ''}>
              <label className="block text-xs font-medium text-gray-600 mb-1">{label as string}</label>
              <input type={type as string} placeholder={label as string}
                className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-[#2563EB]" />
            </div>
          ))}
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1">Category</label>
            <select className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-[#2563EB] bg-white">
              {['PE Funds', 'VC Funds', 'Family Offices', 'Sovereign Wealth', 'Corporate Strategics', 'HNW/Angels'].map(c => <option key={c}>{c}</option>)}
            </select>
          </div>
          <div className="col-span-2 flex gap-2 pt-2">
            <Button variant="secondary" onClick={() => setShowAddModal(false)} className="flex-1">Cancel</Button>
            <Button onClick={() => setShowAddModal(false)} className="flex-1">Add Investor</Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
