import { useState } from 'react';
import { Search, ChevronDown, ChevronUp, ExternalLink, Plus, Send, X, Sparkles } from 'lucide-react';

const mockResults = [
  { id: '1001', company: 'Apex Data Systems', domain: 'apexdata.io', employees: '51–200', industry: 'Technology', linkedin: 'linkedin.com/in/apex', description: 'Enterprise data infrastructure for financial services firms.' },
  { id: '1002', company: 'CloudVault Inc', domain: 'cloudvault.com', employees: '11–50', industry: 'SaaS', linkedin: 'linkedin.com/in/cloudvault', description: 'Secure document management and e-signature workflows.' },
  { id: '1003', company: 'NexGen Analytics', domain: 'nexgenai.co', employees: '201–500', industry: 'AI / ML', linkedin: 'linkedin.com/in/nexgen', description: 'Predictive analytics and ML ops platform for growth-stage firms.' },
  { id: '1004', company: 'Meridian Software', domain: 'meridiansw.com', employees: '11–50', industry: 'FinTech', linkedin: 'linkedin.com/in/meridian', description: 'Payments reconciliation automation for mid-market banks.' },
  { id: '1005', company: 'Orion Health Tech', domain: 'orionhealth.io', employees: '51–200', industry: 'Healthcare IT', linkedin: 'linkedin.com/in/orion', description: 'Clinical workflow and EMR integration middleware.' },
];

const samplePrompts = [
  'Find all software companies with 11–500 employees',
  'Find companies in APAC with over $1M in revenue',
];

type SamuraiMsg = { role: 'ai' | 'user'; text: string };

const initMessages: SamuraiMsg[] = [
  { role: 'ai', text: "I'm WAISABI, your AI assistant for deal research. Describe who or what you want to find (3+ characters). I'll run the natural-language lead search and fill the preview table." },
];

export function DealSourcing() {
  const [nlQuery, setNlQuery] = useState('');
  const [nlExpanded, setNlExpanded] = useState(true);
  const [attrExpanded, setAttrExpanded] = useState(true);
  const [hasRun, setHasRun] = useState(false);
  const [showSamurai, setShowSamurai] = useState(true);
  const [samuraiInput, setSamuraiInput] = useState('');
  const [messages, setMessages] = useState<SamuraiMsg[]>(initMessages);
  const [filters, setFilters] = useState({
    industryInclude: '',
    industryExclude: '',
    companySize: '',
    annualRevenue: '',
    fundingRaised: '',
  });

  const handleSearch = () => {
    if (nlQuery.trim().length < 3) return;
    setHasRun(true);
  };

  const handleSamuraiSend = (text?: string) => {
    const msg = text || samuraiInput;
    if (!msg.trim()) return;
    setMessages(prev => [
      ...prev,
      { role: 'user', text: msg },
      { role: 'ai', text: `Searching for "${msg}"... I've updated the preview table with matching companies. You can refine further by adding filters on the left.` },
    ]);
    setSamuraiInput('');
    setHasRun(true);
  };

  const industryOptions = ['Software development', 'Financial services', 'Healthcare', 'Manufacturing', 'Consumer goods', 'Real estate'];
  const sizeOptions = ['1–10 employees', '11–50 employees', '51–200 employees', '201–500 employees', '500+ employees'];
  const revenueOptions = ['< $1M', '$1M – $5M', '$5M – $20M', '$20M – $100M', '$100M+'];
  const fundingOptions = ['Bootstrapped', '< $1M', '$1M – $5M', '$5M – $20M', '$20M+'];

  return (
    <div className="flex h-full overflow-hidden">
      {/* LEFT: Filter sidebar */}
      <div className="w-72 flex-shrink-0 border-r border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 flex flex-col overflow-y-auto">
        <div className="px-4 pt-5 pb-3 border-b border-gray-100 dark:border-gray-700">
          <h2 className="text-sm font-semibold text-gray-800 dark:text-gray-200 mb-3">Refine with filters</h2>
          <div className="flex gap-2">
            <button
              onClick={handleSearch}
              className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg bg-[#2563EB] text-white text-sm font-medium hover:bg-[#1D4ED8] transition-colors cursor-pointer"
            >
              <Search size={13} />
              Search leads
            </button>
            <button className="flex-1 py-2 rounded-lg border border-gray-200 dark:border-gray-600 text-sm font-medium text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors cursor-pointer bg-white dark:bg-transparent">
              Save search
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto">
          {/* Natural language */}
          <div className="border-b border-gray-100 dark:border-gray-700">
            <button
              onClick={() => setNlExpanded(v => !v)}
              className="w-full flex items-center justify-between px-4 py-3 text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors cursor-pointer border-0 bg-transparent"
            >
              <span className="flex items-center gap-2">
                <Sparkles size={14} className="text-[#2563EB]" />
                Natural language
              </span>
              {nlExpanded ? <ChevronUp size={14} className="text-gray-400" /> : <ChevronDown size={14} className="text-gray-400" />}
            </button>
            {nlExpanded && (
              <div className="px-4 pb-4">
                <p className="text-xs text-gray-500 dark:text-gray-400 mb-2">Describe companies you want (3–4000 characters)</p>
                <textarea
                  value={nlQuery}
                  onChange={e => setNlQuery(e.target.value)}
                  placeholder="e.g. SaaS vendors in California excluding Texas, mid-size…"
                  rows={4}
                  className="w-full border border-gray-200 dark:border-gray-600 rounded-lg px-3 py-2 text-xs outline-none focus:border-[#2563EB] resize-none bg-white dark:bg-gray-900 text-gray-700 dark:text-gray-300 placeholder-gray-400"
                />
              </div>
            )}
          </div>

          {/* Company attributes */}
          <div className="border-b border-gray-100 dark:border-gray-700">
            <button
              onClick={() => setAttrExpanded(v => !v)}
              className="w-full flex items-center justify-between px-4 py-3 text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors cursor-pointer border-0 bg-transparent"
            >
              <span className="flex items-center gap-2">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="14" height="14" className="text-gray-500"><rect x="2" y="7" width="20" height="15" rx="2"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/></svg>
                Company attributes
              </span>
              {attrExpanded ? <ChevronUp size={14} className="text-gray-400" /> : <ChevronDown size={14} className="text-gray-400" />}
            </button>
            {attrExpanded && (
              <div className="px-4 pb-4 space-y-3">
                {[
                  { label: 'Industries to include', key: 'industryInclude', opts: industryOptions, placeholder: 'e.g. Software development' },
                  { label: 'Industries to exclude', key: 'industryExclude', opts: industryOptions, placeholder: 'e.g. Advertising services' },
                  { label: 'Company sizes', key: 'companySize', opts: sizeOptions, placeholder: 'e.g. 11–50 employees' },
                  { label: 'Annual revenue', key: 'annualRevenue', opts: revenueOptions, placeholder: 'e.g. $1M – $5M' },
                  { label: 'Funding raised', key: 'fundingRaised', opts: fundingOptions, placeholder: 'e.g. $5M – $10M' },
                ].map(({ label, key, opts, placeholder }) => (
                  <div key={key}>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">{label}</p>
                    <div className="relative">
                      <select
                        value={filters[key as keyof typeof filters]}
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
              </div>
            )}
          </div>
        </div>

        <div className="px-4 py-3 border-t border-gray-100 dark:border-gray-700">
          <p className="text-xs text-gray-400">Showing {hasRun ? mockResults.length : 0} of <span className="font-semibold text-gray-600 dark:text-gray-400">{hasRun ? mockResults.length : 0}</span> results</p>
        </div>
      </div>

      {/* CENTER: Preview table */}
      <div className="flex-1 flex flex-col overflow-hidden bg-[#F8F9FA] dark:bg-[#0F172A]">
        <div className="flex items-center justify-between px-5 py-3.5 border-b border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800">
          <h3 className="text-sm font-semibold text-gray-800 dark:text-gray-200">Preview</h3>
          <button
            onClick={() => setShowSamurai(v => !v)}
            className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#2563EB] text-white text-xs font-medium hover:bg-[#1D4ED8] transition-colors cursor-pointer"
          >
            <div className="w-4 h-4 rounded-full bg-white/20 flex items-center justify-center">
              <Sparkles size={10} />
            </div>
            Chat with WAISABI
          </button>
        </div>

        <div className="flex-1 overflow-auto">
          {hasRun ? (
            <table className="w-full text-sm">
              <thead className="bg-white dark:bg-gray-800 sticky top-0 z-10">
                <tr className="border-b border-gray-100 dark:border-gray-700">
                  <th className="text-left px-4 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wide w-10">#</th>
                  {['ID', 'Name', 'Domain', 'Est. employees', 'Industry', 'LinkedIn', 'Description'].map(h => (
                    <th key={h} className="text-left px-4 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wide whitespace-nowrap">
                      <span className="flex items-center gap-1">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="10" height="10" className="opacity-40"><line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/></svg>
                        {h}
                      </span>
                    </th>
                  ))}
                  <th className="text-left px-4 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wide">Actions</th>
                </tr>
              </thead>
              <tbody>
                {mockResults.map((r, i) => (
                  <tr key={r.id} className={`bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors ${i < mockResults.length - 1 ? 'border-b border-gray-50 dark:border-gray-700/50' : ''}`}>
                    <td className="px-4 py-3 text-gray-400 text-xs">{i + 1}</td>
                    <td className="px-4 py-3 text-gray-500 dark:text-gray-400 text-xs font-mono">{r.id}</td>
                    <td className="px-4 py-3 font-medium text-gray-900 dark:text-gray-100 whitespace-nowrap">{r.company}</td>
                    <td className="px-4 py-3 text-[#2563EB] text-xs hover:underline cursor-pointer">{r.domain}</td>
                    <td className="px-4 py-3 text-gray-600 dark:text-gray-400 text-xs whitespace-nowrap">{r.employees}</td>
                    <td className="px-4 py-3 text-gray-600 dark:text-gray-400 text-xs">{r.industry}</td>
                    <td className="px-4 py-3">
                      <a href="#" className="text-[#2563EB] text-xs hover:underline flex items-center gap-1">
                        <ExternalLink size={10} />
                        Profile
                      </a>
                    </td>
                    <td className="px-4 py-3 text-xs text-gray-500 dark:text-gray-400 max-w-xs truncate">{r.description}</td>
                    <td className="px-4 py-3">
                      <button className="text-xs text-[#2563EB] hover:underline flex items-center gap-0.5 cursor-pointer border-0 bg-transparent whitespace-nowrap">
                        <Plus size={10} /> Pipeline
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <div className="flex items-center justify-center h-full px-12">
              <p className="text-center text-sm text-gray-500 dark:text-gray-400 leading-relaxed max-w-sm">
                Enter at least 3 characters in <strong className="text-gray-700 dark:text-gray-300">Natural language</strong> to search via the NL API, or set structured filters and click <strong className="text-gray-700 dark:text-gray-300">Search leads</strong>.
              </p>
            </div>
          )}
        </div>

        <div className="px-5 py-3 border-t border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 flex justify-end">
          <button
            onClick={handleSearch}
            className="flex items-center gap-2 px-5 py-2 rounded-lg bg-[#2563EB] text-white text-sm font-medium hover:bg-[#1D4ED8] transition-colors cursor-pointer"
          >
            Continue
            <ChevronDown size={13} />
          </button>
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
                      <p className="text-[10px] text-gray-400 uppercase tracking-wider mb-2">Here are some examples of what I can do:</p>
                      <div className="space-y-2">
                        {samplePrompts.map((p, j) => (
                          <button
                            key={j}
                            onClick={() => handleSamuraiSend(p)}
                            className="w-full text-left flex items-start gap-2 p-2.5 rounded-lg border border-gray-100 dark:border-gray-700 hover:border-[#2563EB]/40 hover:bg-[#EFF6FF]/40 dark:hover:bg-[#1e3a5f]/40 transition-colors cursor-pointer bg-white dark:bg-gray-900/50"
                          >
                            <div className="w-5 h-5 rounded-full bg-[#EFF6FF] dark:bg-[#1e3a5f] flex items-center justify-center flex-shrink-0 mt-0.5">
                              <Search size={9} className="text-[#2563EB]" />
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
                  <div className="bg-[#2563EB] text-white text-xs px-3 py-2 rounded-xl rounded-tr-sm max-w-[80%] leading-relaxed">
                    {msg.text}
                  </div>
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
              <button
                onClick={() => handleSamuraiSend()}
                disabled={!samuraiInput.trim()}
                className="text-gray-400 hover:text-[#2563EB] disabled:opacity-30 cursor-pointer border-0 bg-transparent transition-colors"
              >
                <Send size={13} />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
