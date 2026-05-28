import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, Search, Download, RefreshCw, SlidersHorizontal, FileText, Send, CheckCircle, Clock, Ban } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { Modal } from '../components/ui/Modal';
import { mockDeals, type Deal, type DealType } from '../data/mockData';

const pipelineStats = [
  { label: 'Mandated Deals', value: 18, icon: <FileText size={18} className="text-gray-400" /> },
  { label: 'EL Sent', value: 14, icon: <Send size={18} className="text-gray-400" /> },
  { label: 'Intro Done', value: 13, icon: <CheckCircle size={18} className="text-gray-400" /> },
  { label: 'Intro to be Done', value: 18, icon: <Clock size={18} className="text-gray-400" /> },
  { label: 'Dropped/On Hold', value: 104, icon: <Ban size={18} className="text-gray-400" /> },
];

const defaultVisible = ['Deal Name', 'Type', 'Status', 'Company', 'Sector', 'Value', 'Created'];

export function MyDeals() {
  const navigate = useNavigate();
  const [deals, setDeals] = useState<Deal[]>(mockDeals);
  const [search, setSearch] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [visibleCols] = useState<string[]>(defaultVisible);
  const [newDeal, setNewDeal] = useState({ name: '', type: 'Fundraise' as DealType, company: '', sector: '', description: '' });

  const filtered = deals.filter(d =>
    d.name.toLowerCase().includes(search.toLowerCase()) ||
    d.company.toLowerCase().includes(search.toLowerCase()) ||
    d.sector.toLowerCase().includes(search.toLowerCase())
  );

  const createDeal = () => {
    if (!newDeal.name) return;
    const d: Deal = {
      id: (deals.length + 1).toString(),
      name: newDeal.name,
      type: newDeal.type,
      status: 'Active',
      company: newDeal.company || 'TBD',
      sector: newDeal.sector || 'TBD',
      value: 'TBD',
      createdDate: new Date().toISOString().slice(0, 10),
      description: newDeal.description,
    };
    setDeals(prev => [d, ...prev]);
    setShowModal(false);
    setNewDeal({ name: '', type: 'Fundraise', company: '', sector: '', description: '' });
  };

  return (
    <div className="p-8 w-full h-full overflow-y-auto">
      {/* Header */}
      <div className="flex items-start justify-between mb-5">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-xl bg-[#EFF6FF] dark:bg-[#1e3a5f] flex items-center justify-center flex-shrink-0">
            <svg viewBox="0 0 24 24" fill="none" stroke="#2563EB" strokeWidth="2" width="22" height="22">
              <rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/>
              <rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>
            </svg>
          </div>
          <div>
            <div className="flex items-center gap-2.5">
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white">My Deals</h1>
              <span className="flex items-center gap-1.5 bg-gray-100 dark:bg-gray-700 text-gray-500 dark:text-gray-400 text-xs font-medium px-2.5 py-1 rounded-full">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="11" height="11">
                  <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/><path d="M19 3v4"/><path d="M21 5h-4"/>
                </svg>
                {deals.length} loaded
              </span>
            </div>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">Full pipeline view - filter by stage, search, and export when you need a spreadsheet.</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button className="flex items-center gap-1.5 px-4 py-2 rounded-lg border border-gray-200 dark:border-gray-700 text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors bg-white dark:bg-gray-800 cursor-pointer">
            <Download size={14} />
            Export
          </button>
          <button
            onClick={() => setShowModal(true)}
            className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#2563EB] text-white text-sm font-medium hover:bg-[#1D4ED8] transition-colors cursor-pointer"
          >
            <Plus size={14} />
            New Deal
          </button>
        </div>
      </div>

      {/* Pipeline Overview */}
      <div className="mb-5">
        <p className="text-[10px] font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-widest mb-3">Pipeline Overview</p>
        <div className="grid grid-cols-5 gap-3">
          {pipelineStats.map(s => (
            <div key={s.label} className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-4">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs text-gray-500 dark:text-gray-400 font-medium leading-tight">{s.label}</span>
                <div className="w-7 h-7 rounded-lg bg-gray-50 dark:bg-gray-700/50 flex items-center justify-center flex-shrink-0">
                  {s.icon}
                </div>
              </div>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">{s.value}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Search bar */}
      <div className="flex items-center gap-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl px-4 py-3 mb-5 shadow-xs">
        <Search size={15} className="text-gray-400 flex-shrink-0" />
        <input
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="Search by company, deal name, or sector..."
          className="flex-1 text-sm outline-none bg-transparent text-gray-700 dark:text-gray-300 placeholder-gray-400"
        />
        <div className="flex items-center gap-2 ml-2">
          <button className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 cursor-pointer border-0 bg-transparent p-1 rounded">
            <RefreshCw size={14} />
          </button>
          <div className="w-px h-4 bg-gray-200 dark:bg-gray-700" />
          <button className="flex items-center gap-1.5 text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 text-sm cursor-pointer border-0 bg-transparent">
            <SlidersHorizontal size={13} />
            None
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="12" height="12"><path d="M6 9l6 6 6-6"/></svg>
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 overflow-hidden shadow-sm">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-gray-100 dark:border-gray-700">
              {visibleCols.includes('Deal Name') && <th className="text-left px-5 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wide">Deal Name</th>}
              {visibleCols.includes('Type') && <th className="text-left px-5 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wide">Type</th>}
              {visibleCols.includes('Status') && <th className="text-left px-5 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wide">Status</th>}
              {visibleCols.includes('Company') && <th className="text-left px-5 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wide">Company</th>}
              {visibleCols.includes('Sector') && <th className="text-left px-5 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wide">Sector</th>}
              {visibleCols.includes('Value') && <th className="text-left px-5 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wide">Value</th>}
              {visibleCols.includes('Created') && <th className="text-left px-5 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wide">Created</th>}
            </tr>
          </thead>
          <tbody>
            {filtered.map((deal, i) => (
              <tr
                key={deal.id}
                onClick={() => navigate(`/deals/${deal.id}`)}
                className={`cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors ${i !== filtered.length - 1 ? 'border-b border-gray-50 dark:border-gray-700/50' : ''}`}
              >
                {visibleCols.includes('Deal Name') && <td className="px-5 py-3.5 font-medium text-gray-900 dark:text-gray-100">{deal.name}</td>}
                {visibleCols.includes('Type') && <td className="px-5 py-3.5"><Badge label={deal.type} variant="type" /></td>}
                {visibleCols.includes('Status') && <td className="px-5 py-3.5"><Badge label={deal.status} /></td>}
                {visibleCols.includes('Company') && <td className="px-5 py-3.5 text-gray-600 dark:text-gray-400">{deal.company}</td>}
                {visibleCols.includes('Sector') && <td className="px-5 py-3.5 text-gray-500 dark:text-gray-400">{deal.sector}</td>}
                {visibleCols.includes('Value') && <td className="px-5 py-3.5 font-medium text-gray-800 dark:text-gray-200">{deal.value}</td>}
                {visibleCols.includes('Created') && <td className="px-5 py-3.5 text-gray-400">{deal.createdDate}</td>}
              </tr>
            ))}
          </tbody>
        </table>
        {filtered.length === 0 && (
          <div className="py-16 text-center text-gray-400 text-sm">No deals match your search.</div>
        )}
      </div>

      {/* New Deal Modal */}
      <Modal open={showModal} onClose={() => setShowModal(false)} title="New Deal">
        <div className="p-6 space-y-4">
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1">Deal Name *</label>
            <input value={newDeal.name} onChange={e => setNewDeal(p => ({ ...p, name: e.target.value }))}
              placeholder="e.g. Project Titan"
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB]/20" />
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1">Deal Type</label>
            <select value={newDeal.type} onChange={e => setNewDeal(p => ({ ...p, type: e.target.value as DealType }))}
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-[#2563EB] bg-white">
              <option>Fundraise</option><option>M&A Sell-Side</option><option>SPAC</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1">Company</label>
            <input value={newDeal.company} onChange={e => setNewDeal(p => ({ ...p, company: e.target.value }))}
              placeholder="Target / portfolio company"
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB]/20" />
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1">Sector</label>
            <input value={newDeal.sector} onChange={e => setNewDeal(p => ({ ...p, sector: e.target.value }))}
              placeholder="e.g. Technology, Healthcare…"
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB]/20" />
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1">Description</label>
            <textarea value={newDeal.description} onChange={e => setNewDeal(p => ({ ...p, description: e.target.value }))}
              placeholder="Brief description of the mandate…" rows={3}
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB]/20 resize-none" />
          </div>
          <div className="flex gap-2 pt-2">
            <Button variant="secondary" onClick={() => setShowModal(false)} className="flex-1">Cancel</Button>
            <Button onClick={createDeal} disabled={!newDeal.name} className="flex-1">Create Deal</Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
