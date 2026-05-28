import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, FileText, DollarSign, Clock } from 'lucide-react';
import {
  ResponsiveContainer, Tooltip,
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Legend,
} from 'recharts';
import { mockDeals } from '../data/mockData';

const dealCategories = [
  { name: 'Dropped', value: 104, color: '#2D9D8F' },
  { name: 'Mandated', value: 18, color: '#8B4FBF' },
  { name: 'Intro to be Done', value: 10, color: '#3A7BD5' },
  { name: 'EL Sent', value: 14, color: '#B8692A' },
  { name: 'Active', value: 13, color: '#2E7A4F' },
  { name: 'Closed', value: 8, color: '#5BB8D4' },
];
const totalDeals = dealCategories.reduce((s, d) => s + d.value, 0);

const revenueData = [
  { name: 'Success fee', net: 88690000, received: 62000000 },
  { name: 'Retainer fee', net: 4200000, received: 3800000 },
];

function formatDollar(v: number) {
  if (v >= 1_000_000) return `$${(v / 1_000_000).toFixed(0)}M`;
  return `$${(v / 1000).toFixed(0)}K`;
}

function DonutChart({ data, size = 240 }: { data: { name: string; value: number; color: string }[]; size?: number }) {
  const total = data.reduce((s, d) => s + d.value, 0);
  const cx = size / 2;
  const cy = size / 2;
  const outerR = size * 0.46;
  const innerR = size * 0.31;
  const gap = 0.025; // radians gap between segments

  let startAngle = -Math.PI / 2;
  const arcs = data.map(d => {
    const sweep = (d.value / total) * (2 * Math.PI) - gap;
    const endAngle = startAngle + sweep;
    const x1 = cx + outerR * Math.cos(startAngle + gap / 2);
    const y1 = cy + outerR * Math.sin(startAngle + gap / 2);
    const x2 = cx + outerR * Math.cos(endAngle);
    const y2 = cy + outerR * Math.sin(endAngle);
    const x3 = cx + innerR * Math.cos(endAngle);
    const y3 = cy + innerR * Math.sin(endAngle);
    const x4 = cx + innerR * Math.cos(startAngle + gap / 2);
    const y4 = cy + innerR * Math.sin(startAngle + gap / 2);
    const large = sweep > Math.PI ? 1 : 0;
    const path = `M${x1},${y1} A${outerR},${outerR} 0 ${large} 1 ${x2},${y2} L${x3},${y3} A${innerR},${innerR} 0 ${large} 0 ${x4},${y4} Z`;
    startAngle += (d.value / total) * (2 * Math.PI);
    return { path, color: d.color, name: d.name, value: d.value };
  });

  return (
    <div style={{ position: 'relative', width: size, height: size }}>
      <svg width={size} height={size}>
        {arcs.map((arc, i) => (
          <path key={i} d={arc.path} fill={arc.color} />
        ))}
      </svg>
      <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', pointerEvents: 'none' }}>
        <span style={{ fontSize: 30, fontWeight: 700, color: '#111827', lineHeight: 1 }}>{total}</span>
        <span style={{ fontSize: 10, color: '#9CA3AF', letterSpacing: '0.12em', marginTop: 5, textTransform: 'uppercase' }}>Total Deals</span>
      </div>
    </div>
  );
}


export function Dashboard() {
  const navigate = useNavigate();
  const [period, setPeriod] = useState('Total');
  const [search, setSearch] = useState('');

  const recentDeals = mockDeals.slice(0, 5);

  return (
    <div className="p-8 w-full h-full overflow-y-auto">
      {/* Header */}
      <div className="flex items-start justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Dashboard</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">Deal pipeline, revenue, and team overview</p>
        </div>
        <select
          value={period}
          onChange={e => setPeriod(e.target.value)}
          className="border border-gray-200 dark:border-gray-700 rounded-lg px-3 py-2 text-sm text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-800 outline-none cursor-pointer"
        >
          {['Total', 'This Year', 'This Quarter', 'This Month'].map(p => (
            <option key={p}>{p}</option>
          ))}
        </select>
      </div>

      {/* Search */}
      <div className="flex items-center gap-3 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl px-4 py-3 mb-6 w-full shadow-xs">
        <Search size={16} className="text-gray-400 flex-shrink-0" />
        <input
          value={search} onChange={e => setSearch(e.target.value)}
          placeholder="Search deals, SPACs, providers, partners..."
          className="flex-1 text-sm outline-none bg-transparent text-gray-700 dark:text-gray-300 placeholder-gray-400"
        />
        <kbd className="text-xs bg-gray-100 dark:bg-gray-700 text-gray-400 dark:text-gray-500 px-2 py-1 rounded-md border border-gray-200 dark:border-gray-600 font-mono">⌘K</kbd>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        {[
          { label: 'Pipeline Deals', value: '63', icon: <FileText size={18} />, bg: '#F8FAFF', iconColor: '#6B7280' },
          { label: 'Net Revenue', value: '$88,690,000', icon: <DollarSign size={18} />, bg: '#F8FAFF', iconColor: '#6B7280' },
          { label: 'Pending Actions', value: '10', icon: <Clock size={18} />, bg: '#F8FAFF', iconColor: '#6B7280' },
        ].map(s => (
          <div key={s.label} className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-5">
            <div className="flex items-start justify-between mb-4">
              <span className="text-sm text-gray-500 dark:text-gray-400 font-medium">{s.label}</span>
              <div className="w-8 h-8 rounded-lg bg-gray-100 dark:bg-gray-700 flex items-center justify-center text-gray-500 dark:text-gray-400">
                {s.icon}
              </div>
            </div>
            <p className="text-3xl font-bold text-gray-900 dark:text-white tracking-tight">{s.value}</p>
          </div>
        ))}
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        {/* Donut chart */}
        <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-5">
          <div className="flex items-center gap-2 mb-4">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-gray-500">
              <rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/>
            </svg>
            <h3 className="text-sm font-semibold text-gray-800 dark:text-gray-200">Deals By Category</h3>
          </div>
          <div className="flex justify-center mb-2">
            <DonutChart data={dealCategories} size={250} />
          </div>
          {/* Legend grid */}
          <div className="grid grid-cols-2 gap-2">
            {dealCategories.map(d => (
              <div key={d.name} className="flex items-center justify-between bg-gray-50 dark:bg-gray-900/40 rounded-lg px-3 py-2">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ background: d.color }} />
                  <span className="text-xs text-gray-600 dark:text-gray-400 truncate">{d.name}</span>
                </div>
                <div className="text-xs text-gray-500 dark:text-gray-400 ml-2 flex-shrink-0">
                  <span className="font-semibold text-gray-700 dark:text-gray-300">{d.value}</span>
                  <span className="ml-1">· {Math.round(d.value / totalDeals * 100)}%</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Revenue bar chart */}
        <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-5">
          <div className="flex items-center gap-2 mb-1">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-gray-500">
              <polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/>
            </svg>
            <h3 className="text-sm font-semibold text-gray-800 dark:text-gray-200">Revenue Breakdown</h3>
          </div>
          <p className="text-xs text-gray-400 dark:text-gray-500 mb-5">Net vs received by fee type (mandated pipeline; EL sent excluded)</p>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart
              layout="vertical"
              data={revenueData}
              margin={{ top: 0, right: 20, left: 10, bottom: 20 }}
            >
              <CartesianGrid horizontal={false} strokeDasharray="3 3" stroke="#E5E7EB" />
              <XAxis
                type="number"
                tickFormatter={formatDollar}
                tick={{ fontSize: 11, fill: '#9CA3AF' }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                type="category"
                dataKey="name"
                tick={{ fontSize: 12, fill: '#6B7280' }}
                axisLine={false}
                tickLine={false}
                width={85}
              />
              <Tooltip
                formatter={(v) => [`$${Number(v).toLocaleString()}`, '']}
                contentStyle={{ fontSize: 12, borderRadius: 8, border: '1px solid #E5E7EB' }}
              />
              <Legend
                verticalAlign="bottom"
                height={32}
                formatter={(value) => <span style={{ fontSize: 12, color: '#6B7280' }}>{value.charAt(0).toUpperCase() + value.slice(1)}</span>}
              />
              <Bar dataKey="net" name="Net" fill="#1E3A5F" radius={[0, 3, 3, 0]} barSize={28} isAnimationActive={false} />
              <Bar dataKey="received" name="Received" fill="#90B8D8" radius={[0, 3, 3, 0]} barSize={28} isAnimationActive={false} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Recent Deals — full width */}
      <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl overflow-hidden">
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100 dark:border-gray-700">
          <h2 className="text-sm font-semibold text-gray-800 dark:text-gray-200">Recent Deals</h2>
          <button onClick={() => navigate('/deals')} className="text-xs text-[#2563EB] hover:underline cursor-pointer bg-transparent border-0">View all</button>
        </div>
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-gray-50 dark:border-gray-700">
              {['Deal Name', 'Type', 'Status', 'Company', 'Sector', 'Value'].map(h => (
                <th key={h} className="text-left px-5 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wide">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {recentDeals.map((deal, i) => (
              <tr
                key={deal.id}
                onClick={() => navigate(`/deals/${deal.id}`)}
                className={`cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors ${i < recentDeals.length - 1 ? 'border-b border-gray-50 dark:border-gray-700' : ''}`}
              >
                <td className="px-5 py-3 font-medium text-gray-900 dark:text-gray-100">{deal.name}</td>
                <td className="px-5 py-3 text-gray-500 dark:text-gray-400 text-xs">{deal.type}</td>
                <td className="px-5 py-3">
                  <span className={`inline-flex px-2 py-0.5 rounded-full text-xs font-medium
                    ${deal.status === 'Active' ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400' :
                      deal.status === 'In Progress' ? 'bg-blue-50 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400' :
                      deal.status === 'Closed' ? 'bg-gray-100 text-gray-500 dark:bg-gray-700 dark:text-gray-400' :
                      'bg-amber-50 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400'}`}>
                    {deal.status}
                  </span>
                </td>
                <td className="px-5 py-3 text-gray-600 dark:text-gray-400">{deal.company}</td>
                <td className="px-5 py-3 text-gray-500 dark:text-gray-400">{deal.sector}</td>
                <td className="px-5 py-3 font-semibold text-gray-800 dark:text-gray-200">{deal.value}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
