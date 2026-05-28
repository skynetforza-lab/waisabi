import { useState } from 'react';
import { User, Users, Brain, Plug, Bell, CreditCard, CheckCircle, Circle, Upload, Link } from 'lucide-react';
import { Button } from '../components/ui/Button';

const TABS = [
  { id: 'profile', label: 'Profile', icon: <User size={14} /> },
  { id: 'team', label: 'Team', icon: <Users size={14} /> },
  { id: 'knowledge', label: 'Knowledge Base', icon: <Brain size={14} />, adminOnly: true },
  { id: 'connectors', label: 'Connectors', icon: <Plug size={14} /> },
  { id: 'notifications', label: 'Notifications', icon: <Bell size={14} /> },
  { id: 'billing', label: 'Billing', icon: <CreditCard size={14} /> },
];

const connectors = [
  { id: 'gdrive', name: 'Google Drive', desc: 'Link deal data rooms and files directly from Drive', connected: true, icon: '📁' },
  { id: 'fireflies', name: 'Fireflies.ai', desc: 'Auto-import call transcripts and recordings', connected: false, icon: '🎙️' },
  { id: 'docusign', name: 'DocuSign', desc: 'Send and track NDAs and Engagement Letters', connected: true, icon: '✍️' },
  { id: 'hubspot', name: 'HubSpot', desc: 'Sync deal pipeline and contact data', connected: false, icon: '🔶' },
  { id: 'salesforce', name: 'Salesforce', desc: 'Two-way sync with Salesforce CRM', connected: false, icon: '☁️' },
  { id: 'slack', name: 'Slack', desc: 'Receive task notifications and alerts in Slack', connected: false, icon: '💬' },
];

const notifGroups = [
  { label: 'Deal Activity', items: ['NDA signed', 'EL executed', 'Status changes', 'New timeline events'] },
  { label: 'Matching', items: ['New match run complete', 'High-score match found', 'Investor responds'] },
  { label: 'Scheduled Tasks', items: ['Task completed', 'Task failed', 'New report available'] },
];

export function Settings() {
  const [tab, setTab] = useState('profile');
  const [connectorStates, setConnectorStates] = useState<Record<string, boolean>>(
    Object.fromEntries(connectors.map(c => [c.id, c.connected]))
  );
  const [notifStates, setNotifStates] = useState<Record<string, boolean>>(
    Object.fromEntries(notifGroups.flatMap(g => g.items).map(i => [i, true]))
  );

  return (
    <div className="flex h-full">
      {/* Settings left rail */}
      <aside className="w-52 border-r border-gray-100 bg-white flex-shrink-0 p-3">
        <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide px-2 py-2 mb-1">Settings</p>
        {TABS.map(t => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm font-medium transition-colors cursor-pointer border-0 mb-0.5
              ${tab === t.id ? 'bg-[#EFF6FF] text-[#2563EB]' : 'text-gray-600 hover:bg-gray-50 bg-transparent'}`}
          >
            <span>{t.icon}</span>
            {t.label}
            {t.adminOnly && <span className="ml-auto text-[9px] bg-amber-100 text-amber-600 px-1.5 py-0.5 rounded-full font-semibold">ADMIN</span>}
          </button>
        ))}
      </aside>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-8">
        {/* Profile */}
        {tab === 'profile' && (
          <div className="max-w-lg space-y-6">
            <h2 className="text-xl font-bold text-gray-900">Profile</h2>
            <div className="bg-white rounded-xl border border-gray-200 p-5 space-y-4">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-full bg-[#2563EB] flex items-center justify-center text-white text-xl font-bold">SS</div>
                <Button variant="secondary" size="sm" icon={<Upload size={13} />}>Upload Photo</Button>
              </div>
              {[['Full Name', 'Sankalp Shangari'], ['Email', 'sankalp@waisabi.com'], ['Role', 'Managing Director'], ['Firm', 'WAISABI Capital']].map(([label, val]) => (
                <div key={label}>
                  <label className="block text-xs font-medium text-gray-500 mb-1">{label}</label>
                  <input defaultValue={val} className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-[#2563EB]" />
                </div>
              ))}
              <Button>Save Changes</Button>
            </div>
            <div className="bg-white rounded-xl border border-gray-200 p-5">
              <h3 className="font-semibold text-gray-800 mb-4">Change Password</h3>
              {['Current Password', 'New Password', 'Confirm New Password'].map(label => (
                <div key={label} className="mb-3">
                  <label className="block text-xs font-medium text-gray-500 mb-1">{label}</label>
                  <input type="password" className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-[#2563EB]" />
                </div>
              ))}
              <Button>Update Password</Button>
            </div>
          </div>
        )}

        {/* Team */}
        {tab === 'team' && (
          <div className="max-w-2xl">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-900">Team</h2>
              <Button size="sm" icon={<Link size={13} />}>Invite Member</Button>
            </div>
            <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
              {[['Sankalp Shangari', 'sankalp@waisabi.com', 'Admin', true],
                ['Priya Sharma', 'priya.s@waisabi.com', 'Analyst', false],
                ['James Wilson', 'j.wilson@waisabi.com', 'Associate', false]].map(([name, email, role, you]) => (
                <div key={email as string} className="flex items-center justify-between px-5 py-3.5 border-b border-gray-50 last:border-0">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-[#2563EB]/10 flex items-center justify-center text-[#2563EB] text-xs font-bold">
                      {(name as string).split(' ').map(n => n[0]).join('')}
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-800">{name as string} {you && <span className="text-xs text-gray-400">(you)</span>}</p>
                      <p className="text-xs text-gray-400">{email as string}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full">{role as string}</span>
                    {!you && <Button variant="ghost" size="sm">Remove</Button>}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Knowledge Base */}
        {tab === 'knowledge' && (
          <div className="max-w-2xl space-y-5">
            <div>
              <h2 className="text-xl font-bold text-gray-900">Knowledge Base</h2>
              <p className="text-sm text-gray-500 mt-1">Define everything Samurai should know about your firm before generating any output. Changes here affect all users in your tenant.</p>
            </div>
            <div className="bg-white rounded-xl border border-gray-200 p-5 space-y-4">
              {[['Firm Overview', "Describe your firm's focus, deal types, typical deal sizes, and target sectors…"],
                ['Coverage Universe', 'List sectors, geographies, and company types you focus on…'],
                ['Investment Thesis', "Describe your firm's investment criteria and what makes a good deal…"]].map(([label, placeholder]) => (
                <div key={label as string}>
                  <label className="block text-xs font-semibold text-gray-600 mb-1">{label as string}</label>
                  <textarea placeholder={placeholder as string} rows={4}
                    className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-[#2563EB] resize-none" />
                </div>
              ))}
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-2">Upload Documents</label>
                <div className="border-2 border-dashed border-gray-200 rounded-xl p-6 text-center hover:border-[#2563EB]/40 transition-colors">
                  <Upload size={20} className="mx-auto text-gray-300 mb-2" />
                  <p className="text-sm text-gray-500">Drop files here or <span className="text-[#2563EB] cursor-pointer hover:underline">browse</span></p>
                  <p className="text-xs text-gray-400 mt-1">PDF, DOCX, XLSX accepted</p>
                </div>
              </div>
              <Button>Save Knowledge Base</Button>
            </div>
          </div>
        )}

        {/* Connectors */}
        {tab === 'connectors' && (
          <div className="max-w-2xl">
            <h2 className="text-xl font-bold text-gray-900 mb-6">Connectors</h2>
            <div className="space-y-3">
              {connectors.map(c => (
                <div key={c.id} className="bg-white rounded-xl border border-gray-200 p-4 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">{c.icon}</span>
                    <div>
                      <div className="flex items-center gap-2">
                        <p className="text-sm font-semibold text-gray-800">{c.name}</p>
                        {connectorStates[c.id]
                          ? <span className="flex items-center gap-1 text-xs text-emerald-600"><CheckCircle size={11} /> Connected</span>
                          : <span className="flex items-center gap-1 text-xs text-gray-400"><Circle size={11} /> Not connected</span>}
                      </div>
                      <p className="text-xs text-gray-400 mt-0.5">{c.desc}</p>
                    </div>
                  </div>
                  <Button
                    variant={connectorStates[c.id] ? 'danger' : 'primary'}
                    size="sm"
                    onClick={() => setConnectorStates(p => ({ ...p, [c.id]: !p[c.id] }))}
                  >
                    {connectorStates[c.id] ? 'Disconnect' : 'Connect'}
                  </Button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Notifications */}
        {tab === 'notifications' && (
          <div className="max-w-lg">
            <h2 className="text-xl font-bold text-gray-900 mb-6">Notifications</h2>
            <div className="space-y-4">
              {notifGroups.map(g => (
                <div key={g.label} className="bg-white rounded-xl border border-gray-200 p-5">
                  <p className="text-sm font-semibold text-gray-800 mb-3">{g.label}</p>
                  <div className="space-y-2">
                    {g.items.map(item => (
                      <label key={item} className="flex items-center justify-between py-1 cursor-pointer">
                        <span className="text-sm text-gray-600">{item}</span>
                        <div className="relative">
                          <input type="checkbox" className="sr-only" checked={notifStates[item]}
                            onChange={() => setNotifStates(p => ({ ...p, [item]: !p[item] }))} />
                          <div onClick={() => setNotifStates(p => ({ ...p, [item]: !p[item] }))}
                            className={`w-9 h-5 rounded-full transition-colors cursor-pointer
                              ${notifStates[item] ? 'bg-[#2563EB]' : 'bg-gray-200'}`}>
                            <div className={`w-4 h-4 bg-white rounded-full shadow transition-transform mt-0.5 ml-0.5
                              ${notifStates[item] ? 'translate-x-4' : 'translate-x-0'}`} />
                          </div>
                        </div>
                      </label>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Billing */}
        {tab === 'billing' && (
          <div className="max-w-lg space-y-5">
            <h2 className="text-xl font-bold text-gray-900">Billing</h2>
            <div className="bg-white rounded-xl border border-gray-200 p-5">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <p className="font-semibold text-gray-900">Professional Plan</p>
                  <p className="text-sm text-gray-500">$499/month · billed monthly</p>
                </div>
                <span className="bg-emerald-100 text-emerald-700 text-xs px-2 py-0.5 rounded-full font-medium">Active</span>
              </div>
              <div className="grid grid-cols-3 gap-3 text-center mb-4">
                {[['5', 'Team members'], ['Unlimited', 'Deals'], ['6', 'AI Skills']].map(([v, l]) => (
                  <div key={l} className="bg-gray-50 rounded-lg p-3">
                    <p className="font-bold text-[#2563EB]">{v}</p>
                    <p className="text-xs text-gray-500 mt-0.5">{l}</p>
                  </div>
                ))}
              </div>
              <Button variant="secondary" size="sm">Manage Subscription</Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
