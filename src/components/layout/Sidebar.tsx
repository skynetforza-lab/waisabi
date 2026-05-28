import { useState } from 'react';
import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import {
  Home, Briefcase, Search, TrendingUp, GitMerge, Zap,
  Calendar, Settings, ChevronDown, ChevronRight, LayoutDashboard,
  BookOpen, FolderOpen, Plus, Sun, Moon
} from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';

interface NavItem {
  label: string;
  icon: React.ReactNode;
  path?: string;
  comingSoon?: boolean;
  children?: NavItem[];
}

const mainNav: NavItem[] = [
  { label: 'Home', icon: <Home size={15} />, path: '/' },
  { label: 'Dashboard', icon: <LayoutDashboard size={15} />, path: '/dashboard' },
  { label: 'My Deals', icon: <Briefcase size={15} />, path: '/deals' },
  {
    label: 'Origination Engine', icon: <Search size={15} />, path: '/origination',
    children: [
      { label: 'Deal Sourcing', icon: <span />, path: '/origination/deal-sourcing' },
      { label: 'Deal Outreach', icon: <span />, comingSoon: true },
    ]
  },
  {
    label: 'Investors', icon: <TrendingUp size={15} />, path: '/fundraising',
    children: [
      { label: 'Investor Matching', icon: <span />, path: '/fundraising/investor-matching' },
      { label: 'Investor Outreach', icon: <span />, comingSoon: true },
    ]
  },
  {
    label: 'M&A', icon: <GitMerge size={15} />, path: '/ma',
    children: [
      { label: 'SPAC Matching', icon: <span />, path: '/ma/spac-matching' },
      { label: 'Company Matching', icon: <span />, path: '/ma/company-matching' },
      { label: 'M&A Outreach', icon: <span />, comingSoon: true },
    ]
  },
  { label: 'Skills', icon: <BookOpen size={15} />, path: '/skills' },
  { label: 'WASABI STUDIO', icon: <Zap size={15} />, comingSoon: true },
  { label: 'Schedule Tasks', icon: <Calendar size={15} />, path: '/scheduled-tasks' },
];

const mockProjects = ['Project Atlas', 'Project Orion'];

export function Sidebar() {
  const location = useLocation();
  const navigate = useNavigate();
  const { isDark, toggle } = useTheme();
  const [expanded, setExpanded] = useState<Record<string, boolean>>({
    'Origination Engine': true,
    'Investors': false,
    'M&A': false,
  });

  const toggleSection = (label: string) =>
    setExpanded(prev => ({ ...prev, [label]: !prev[label] }));

  const isParentActive = (item: NavItem) =>
    item.children?.some(c => c.path && location.pathname.startsWith(c.path));

  const navBase = 'flex items-center gap-2 px-2.5 py-1.5 rounded-md mb-0.5 transition-colors text-sm font-medium';
  const navActive = 'bg-[#EFF6FF] text-[#2563EB] dark:bg-[#1e3a5f] dark:text-[#60a5fa]';
  const navIdle = 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 hover:text-gray-900 dark:hover:text-gray-100';

  return (
    <aside className="flex flex-col h-screen flex-shrink-0 border-r border-gray-200 dark:border-gray-700 bg-white dark:bg-[#111827]"
      style={{ width: 240 }}>

      {/* Logo */}
      <div className="px-4 py-4 border-b border-gray-100 dark:border-gray-800">
        <div className="flex items-center gap-2.5">
          {/* WAISABI logo mark: W + $ */}
          <div className="w-8 h-8 rounded-lg flex-shrink-0 overflow-hidden" style={{ background: '#0A0A0A' }}>
            <svg viewBox="0 0 32 32" width="32" height="32" fill="none">
              {/* W shape */}
              <path d="M4 8 L9.5 22 L16 12 L22.5 22 L28 8" stroke="white" strokeWidth="2.8" strokeLinejoin="round" strokeLinecap="round" fill="none" />
              {/* $ vertical bar */}
              <line x1="16" y1="9" x2="16" y2="23" stroke="#DC2626" strokeWidth="2" strokeLinecap="round" />
              {/* $ top arc */}
              <path d="M20 12.5 Q16 10 12 12.5" stroke="#DC2626" strokeWidth="1.8" strokeLinecap="round" fill="none" />
              {/* $ bottom arc */}
              <path d="M12 19.5 Q16 22 20 19.5" stroke="#DC2626" strokeWidth="1.8" strokeLinecap="round" fill="none" />
            </svg>
          </div>
          <div>
            <p className="font-bold text-gray-900 dark:text-white text-sm tracking-tight leading-tight">WAISABI</p>
            <p className="text-[10px] text-gray-400 dark:text-gray-500 leading-tight">AI NEVER SLEEPS</p>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 py-3 px-2 overflow-y-auto">
        {mainNav.map((item) => {
          if (item.children) {
            const isExp = expanded[item.label];
            const parentActive = isParentActive(item);
            return (
              <div key={item.label}>
                <button
                  onClick={() => toggleSection(item.label)}
                  className={`w-full ${navBase} cursor-pointer border-0 bg-transparent text-left ${parentActive ? navActive : navIdle}`}
                >
                  <span className="flex-shrink-0 opacity-70">{item.icon}</span>
                  <span className="flex-1">{item.label}</span>
                  {isExp ? <ChevronDown size={12} className="opacity-40" /> : <ChevronRight size={12} className="opacity-40" />}
                </button>
                {isExp && (
                  <div className="ml-3 pl-3 border-l border-gray-100 dark:border-gray-700 mb-1">
                    {item.children.map((child) => {
                      if (child.comingSoon) {
                        return (
                          <div key={child.label} className="flex items-center gap-2 px-2 py-1.5 text-gray-300 dark:text-gray-600 cursor-default select-none">
                            <span className="text-xs">{child.label}</span>
                            <span className="ml-auto text-[9px] bg-gray-100 dark:bg-gray-800 text-gray-400 px-1.5 py-0.5 rounded-full font-medium">Soon</span>
                          </div>
                        );
                      }
                      return (
                        <NavLink
                          key={child.label}
                          to={child.path!}
                          className={({ isActive }) =>
                            `flex items-center gap-2 px-2 py-1.5 rounded-md mb-0.5 text-xs transition-colors
                            ${isActive ? navActive : 'text-gray-500 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800 hover:text-gray-800 dark:hover:text-gray-100'}`
                          }
                        >
                          {child.label}
                        </NavLink>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          }

          if (item.comingSoon) {
            return (
              <div key={item.label} className="flex items-center gap-2 px-2.5 py-1.5 rounded-md mb-0.5 text-gray-300 dark:text-gray-600 cursor-default select-none">
                <span className="flex-shrink-0 opacity-50">{item.icon}</span>
                <span className="text-sm font-medium flex-1">{item.label}</span>
                <span className="text-[9px] bg-gray-100 dark:bg-gray-800 text-gray-400 px-1.5 py-0.5 rounded-full font-medium uppercase tracking-wide">Soon</span>
              </div>
            );
          }

          return (
            <NavLink
              key={item.label}
              to={item.path!}
              end={item.path === '/'}
              className={({ isActive }) => `${navBase} ${isActive ? navActive : navIdle}`}
            >
              <span className="flex-shrink-0 opacity-70">{item.icon}</span>
              {item.label}
            </NavLink>
          );
        })}

        {/* Projects */}
        <div className="mt-4 mb-1">
          <p className="px-2.5 text-[10px] font-semibold text-gray-400 dark:text-gray-600 uppercase tracking-widest mb-1">Projects</p>
          {mockProjects.map((p) => (
            <NavLink key={p} to="/deals"
              className={`flex items-center gap-2 px-2.5 py-1.5 rounded-md mb-0.5 text-sm ${navIdle}`}>
              <FolderOpen size={14} className="opacity-60 flex-shrink-0" />
              {p}
            </NavLink>
          ))}
          <button onClick={() => navigate('/deals')}
            className={`flex items-center gap-2 px-2.5 py-1.5 rounded-md text-sm ${navIdle} w-full border-0 bg-transparent cursor-pointer`}>
            <Plus size={13} className="flex-shrink-0" />
            New Project
          </button>
        </div>

        {/* Settings */}
        <div className="mt-2">
          <p className="px-2.5 text-[10px] font-semibold text-gray-400 dark:text-gray-600 uppercase tracking-widest mb-1">Settings</p>
          <NavLink to="/settings"
            className={({ isActive }) => `${navBase} ${isActive ? navActive : navIdle}`}>
            <Settings size={15} className="opacity-70 flex-shrink-0" />
            Settings
          </NavLink>
        </div>
      </nav>

      {/* Footer: theme toggle + user */}
      <div className="px-3 py-3 border-t border-gray-100 dark:border-gray-800 space-y-2">
        {/* Dark mode toggle */}
        <button
          onClick={toggle}
          className="flex items-center gap-2 w-full px-2.5 py-1.5 rounded-md text-sm text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors cursor-pointer border-0 bg-transparent"
        >
          {isDark ? <Sun size={14} className="text-amber-400" /> : <Moon size={14} />}
          <span>{isDark ? 'Light mode' : 'Dark mode'}</span>
        </button>
        {/* User */}
        <div className="flex items-center gap-2.5 px-1">
          <div className="w-7 h-7 rounded-full bg-[#2563EB] flex items-center justify-center flex-shrink-0">
            <span className="text-white text-xs font-bold">SS</span>
          </div>
          <div className="min-w-0">
            <p className="text-gray-800 dark:text-gray-200 text-xs font-semibold truncate">Sankalp Shangari</p>
            <p className="text-gray-400 dark:text-gray-500 text-[10px] truncate">Managing Director</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
