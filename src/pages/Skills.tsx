import { useState } from 'react';
import { Search, SlidersHorizontal, LayoutGrid, ArrowUpDown, Plus } from 'lucide-react';
import { Button } from '../components/ui/Button';

interface Skill {
  id: string;
  name: string;
  description: string;
  icon: string;
  category: 'Personal' | 'Team' | 'Organization';
  enabled: boolean;
  iconBg: string;
}

const coreSkills: Skill[] = [
  { id: '1', name: 'Market Research Agent', description: 'Analyze market trends, tailwinds, and sector dynamics using comprehensive data sources.', icon: '🔍', category: 'Organization', enabled: true, iconBg: '#EFF6FF' },
  { id: '2', name: 'Founders Research Agent', description: 'Deep dive into founder backgrounds, history, network, and previous ventures.', icon: '👥', category: 'Organization', enabled: true, iconBg: '#F0FDF4' },
  { id: '3', name: 'SPAC Matching Agent', description: 'Find the ideal SPAC partnership based on deal criteria, trust value, and sector alignment.', icon: '🏛️', category: 'Organization', enabled: true, iconBg: '#FFF7ED' },
  { id: '4', name: 'WAISABI Agent', description: 'General purpose AI assistant for deal origination, document analysis, and investment research.', icon: '⚡', category: 'Organization', enabled: true, iconBg: '#EFF6FF' },
  { id: '5', name: '3-Statement Model', description: 'Use when building, populating, or updating a fully integrated 3-statement financial model.', icon: '📊', category: 'Team', enabled: true, iconBg: '#F0FDF4' },
  { id: '6', name: 'Bolt-On M&A', description: 'Build a bolt-on / tuck-in M&A add-on module for an LBO model using cohort-level data.', icon: '🔗', category: 'Team', enabled: true, iconBg: '#FDF4FF' },
  { id: '7', name: 'DCF Model', description: 'Build a discounted cash flow model with WACC, terminal value, and sensitivity analysis.', icon: '📈', category: 'Team', enabled: false, iconBg: '#FFF7ED' },
  { id: '8', name: 'DD Question Creator', description: 'Generate tailored due diligence question sets based on deal type, sector, and stage.', icon: '✅', category: 'Team', enabled: false, iconBg: '#EFF6FF' },
  { id: '9', name: 'Screening Memo', description: 'Draft a structured investment screening memo with key metrics, risks, and opportunities.', icon: '📋', category: 'Personal', enabled: true, iconBg: '#FEF2F2' },
  { id: '10', name: 'Pitch Deck Draft', description: 'Create a first draft pitch deck outline tailored to the specific deal mandate.', icon: '🎯', category: 'Personal', enabled: true, iconBg: '#F0FDF4' },
];

type TabFilter = 'All' | 'Personal' | 'Team' | 'Organization';

function ToggleSwitch({ enabled, onChange }: { enabled: boolean; onChange: () => void }) {
  return (
    <button
      onClick={(e) => { e.stopPropagation(); onChange(); }}
      className={`relative inline-flex w-9 h-5 rounded-full transition-colors duration-200 cursor-pointer border-0 flex-shrink-0
        ${enabled ? 'bg-[#2563EB]' : 'bg-gray-200'}`}
    >
      <span
        className={`inline-block w-4 h-4 bg-white rounded-full shadow transition-transform duration-200 mt-0.5
          ${enabled ? 'translate-x-4 ml-0.5' : 'translate-x-0.5'}`}
      />
    </button>
  );
}

export function Skills() {
  const [skills, setSkills] = useState<Skill[]>(coreSkills);
  const [tab, setTab] = useState<TabFilter>('All');
  const [showHidden, setShowHidden] = useState(false);
  const [search, setSearch] = useState('');

  const toggleSkill = (id: string) =>
    setSkills(prev => prev.map(s => s.id === id ? { ...s, enabled: !s.enabled } : s));

  const filtered = skills.filter(s => {
    if (tab !== 'All' && s.category !== tab) return false;
    if (!showHidden && !s.enabled && tab === 'All') return false;
    if (search && !s.name.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  const coreFiltered = filtered.filter(s => ['Organization', 'Team'].includes(s.category));
  const personalFiltered = filtered.filter(s => s.category === 'Personal');

  return (
    <div className="p-8 max-w-5xl">
      {/* Header */}
      <div className="flex items-start justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Skills</h1>
          <p className="text-sm text-gray-500 mt-1">Reusable instructions your WAISABI Agents can follow.</p>
        </div>
        <Button icon={<Plus size={14} />} size="sm">Create Skill</Button>
      </div>

      {/* Toolbar */}
      <div className="flex items-center gap-3 mb-6 flex-wrap">
        {/* Category tabs */}
        <div className="flex items-center bg-gray-100 rounded-lg p-0.5 gap-0.5">
          {(['All', 'Personal', 'Team', 'Organization'] as TabFilter[]).map(t => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors cursor-pointer border-0
                ${tab === t ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-700 bg-transparent'}`}
            >
              {t}
            </button>
          ))}
        </div>

        {/* Show hidden toggle */}
        <label className="flex items-center gap-2 cursor-pointer ml-2">
          <span className="text-sm text-gray-500">Show hidden</span>
          <button
            onClick={() => setShowHidden(v => !v)}
            className={`relative inline-flex w-9 h-5 rounded-full transition-colors cursor-pointer border-0
              ${showHidden ? 'bg-[#2563EB]' : 'bg-gray-200'}`}
          >
            <span className={`inline-block w-4 h-4 bg-white rounded-full shadow transition-transform mt-0.5
              ${showHidden ? 'translate-x-4 ml-0.5' : 'translate-x-0.5'}`} />
          </button>
        </label>

        <div className="ml-auto flex items-center gap-2">
          {/* Search */}
          <div className="flex items-center gap-2 bg-white border border-gray-200 rounded-lg px-3 py-1.5">
            <Search size={13} className="text-gray-400" />
            <input
              value={search} onChange={e => setSearch(e.target.value)}
              placeholder="Search skills…"
              className="text-sm outline-none bg-transparent text-gray-700 placeholder-gray-400 w-40"
            />
          </div>
          <button className="flex items-center gap-1.5 px-3 py-1.5 border border-gray-200 rounded-lg text-sm text-gray-600 hover:bg-gray-50 bg-white cursor-pointer">
            <SlidersHorizontal size={13} /> Filter <span className="text-gray-400"><ChevronDown /></span>
          </button>
          <button className="p-1.5 border border-gray-200 rounded-lg text-gray-500 hover:bg-gray-50 bg-white cursor-pointer">
            <LayoutGrid size={15} />
          </button>
          <button className="p-1.5 border border-gray-200 rounded-lg text-gray-500 hover:bg-gray-50 bg-white cursor-pointer">
            <ArrowUpDown size={15} />
          </button>
        </div>
      </div>

      {/* Core Skills */}
      {coreFiltered.length > 0 && (
        <div className="mb-8">
          <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-3">WAISABI CORE SKILLS</p>
          <div className="grid grid-cols-2 gap-3">
            {coreFiltered.map(skill => (
              <SkillCard key={skill.id} skill={skill} onToggle={() => toggleSkill(skill.id)} />
            ))}
          </div>
        </div>
      )}

      {/* Personal Skills */}
      {personalFiltered.length > 0 && (
        <div>
          <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-3">YOUR SKILLS</p>
          <div className="grid grid-cols-2 gap-3">
            {personalFiltered.map(skill => (
              <SkillCard key={skill.id} skill={skill} onToggle={() => toggleSkill(skill.id)} />
            ))}
          </div>
        </div>
      )}

      {filtered.length === 0 && (
        <div className="text-center py-20 text-gray-400">
          <p className="text-sm">No skills found.</p>
        </div>
      )}
    </div>
  );
}

function ChevronDown() {
  return <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m6 9 6 6 6-6"/></svg>;
}

function SkillCard({ skill, onToggle }: { skill: Skill; onToggle: () => void }) {
  return (
    <div className={`bg-white border rounded-xl p-4 flex items-start gap-3 transition-all hover:shadow-sm
      ${skill.enabled ? 'border-gray-200' : 'border-gray-100 opacity-60'}`}>
      {/* Icon */}
      <div
        className="w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0 text-base"
        style={{ background: skill.iconBg }}
      >
        {skill.icon}
      </div>
      {/* Content */}
      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-2 mb-1">
          <p className={`text-sm font-semibold leading-snug ${skill.enabled ? 'text-[#2563EB]' : 'text-gray-500'}`}>
            {skill.name}
          </p>
          <ToggleSwitch enabled={skill.enabled} onChange={onToggle} />
        </div>
        <p className="text-xs text-gray-400 leading-relaxed line-clamp-2">{skill.description}</p>
      </div>
    </div>
  );
}
