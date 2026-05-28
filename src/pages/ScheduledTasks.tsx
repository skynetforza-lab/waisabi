import { useState } from 'react';
import { Plus, Play, Pause, Trash2, Edit } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { Modal } from '../components/ui/Modal';
import { mockScheduledTasks, skills } from '../data/mockData';

export function ScheduledTasks() {
  const [tasks, setTasks] = useState(mockScheduledTasks);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ name: '', skill: skills[0], schedule: 'Daily', time: '07:00', tz: 'EST', email: true, inApp: true });

  const toggleStatus = (id: string) =>
    setTasks(prev => prev.map(t => t.id === id ? { ...t, status: t.status === 'Active' ? 'Paused' : 'Active' } : t));

  const deleteTask = (id: string) => setTasks(prev => prev.filter(t => t.id !== id));

  const createTask = () => {
    if (!form.name) return;
    const delivery = [form.email ? 'Email' : '', form.inApp ? 'In-App' : ''].filter(Boolean);
    setTasks(prev => [...prev, {
      id: Date.now().toString(),
      name: form.name,
      skill: form.skill,
      schedule: `${form.schedule} at ${form.time} ${form.tz}`,
      nextRun: `2026-05-14 ${form.time}`,
      delivery,
      status: 'Active',
    }]);
    setShowModal(false);
    setForm({ name: '', skill: skills[0], schedule: 'Daily', time: '07:00', tz: 'EST', email: true, inApp: true });
  };

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Scheduled Tasks</h1>
          <p className="text-sm text-gray-500 mt-0.5">Automate recurring AI workflows — daily reports, weekly summaries, and more.</p>
        </div>
        <Button icon={<Plus size={15} />} onClick={() => setShowModal(true)}>Create Task</Button>
      </div>

      {tasks.length === 0 ? (
        <div className="flex flex-col items-center justify-center h-64 bg-white rounded-xl border border-gray-200 text-gray-400">
          <p className="text-sm font-medium">No scheduled tasks yet.</p>
          <p className="text-xs mt-1">Create one to automate recurring AI workflows.</p>
          <Button className="mt-4" size="sm" icon={<Plus size={13} />} onClick={() => setShowModal(true)}>Create Task</Button>
        </div>
      ) : (
        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-100">
                {['Task Name', 'Skill / Agent', 'Schedule', 'Next Run', 'Delivery', 'Status', 'Actions'].map(h => (
                  <th key={h} className="text-left px-4 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wide">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {tasks.map((t, i) => (
                <tr key={t.id} className={`hover:bg-gray-50 ${i < tasks.length - 1 ? 'border-b border-gray-50' : ''}`}>
                  <td className="px-4 py-3 font-medium text-gray-900">{t.name}</td>
                  <td className="px-4 py-3 text-gray-600 text-xs">
                    <span className="bg-[#EFF6FF] text-[#2563EB] px-2 py-0.5 rounded-full text-xs font-medium">{t.skill}</span>
                  </td>
                  <td className="px-4 py-3 text-gray-600 text-xs whitespace-nowrap">{t.schedule}</td>
                  <td className="px-4 py-3 text-gray-600 text-xs">{t.nextRun}</td>
                  <td className="px-4 py-3">
                    <div className="flex gap-1 flex-wrap">
                      {t.delivery.map(d => <Badge key={d} label={d} />)}
                    </div>
                  </td>
                  <td className="px-4 py-3"><Badge label={t.status} /></td>
                  <td className="px-4 py-3">
                    <div className="flex gap-1">
                      <button onClick={() => toggleStatus(t.id)} title={t.status === 'Active' ? 'Pause' : 'Resume'}
                        className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-400 hover:text-gray-600 cursor-pointer border-0 bg-transparent">
                        {t.status === 'Active' ? <Pause size={13} /> : <Play size={13} />}
                      </button>
                      <button className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-400 hover:text-gray-600 cursor-pointer border-0 bg-transparent">
                        <Edit size={13} />
                      </button>
                      <button onClick={() => deleteTask(t.id)}
                        className="p-1.5 rounded-lg hover:bg-red-50 text-gray-400 hover:text-red-500 cursor-pointer border-0 bg-transparent">
                        <Trash2 size={13} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Create modal */}
      <Modal open={showModal} onClose={() => setShowModal(false)} title="Create Scheduled Task" width="max-w-lg">
        <div className="p-6 space-y-4">
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1">Task Name *</label>
            <input value={form.name} onChange={e => setForm(p => ({ ...p, name: e.target.value }))}
              placeholder="e.g. Daily Tech Market Report"
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-[#2563EB]" />
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1">Skill / Agent</label>
            <select value={form.skill} onChange={e => setForm(p => ({ ...p, skill: e.target.value }))}
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-[#2563EB] bg-white">
              {skills.map(s => <option key={s}>{s}</option>)}
            </select>
          </div>
          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">Recurrence</label>
              <select value={form.schedule} onChange={e => setForm(p => ({ ...p, schedule: e.target.value }))}
                className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-[#2563EB] bg-white">
                {['Daily', 'Weekly', 'Monthly', 'Custom'].map(s => <option key={s}>{s}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">Time</label>
              <input type="time" value={form.time} onChange={e => setForm(p => ({ ...p, time: e.target.value }))}
                className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-[#2563EB]" />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">Timezone</label>
              <select value={form.tz} onChange={e => setForm(p => ({ ...p, tz: e.target.value }))}
                className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-[#2563EB] bg-white">
                {['EST', 'PST', 'GMT', 'SGT', 'IST'].map(z => <option key={z}>{z}</option>)}
              </select>
            </div>
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-2">Delivery</label>
            <div className="flex gap-4">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" checked={form.email} onChange={e => setForm(p => ({ ...p, email: e.target.checked }))} className="accent-[#2563EB]" />
                <span className="text-sm text-gray-700">Email</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" checked={form.inApp} onChange={e => setForm(p => ({ ...p, inApp: e.target.checked }))} className="accent-[#2563EB]" />
                <span className="text-sm text-gray-700">In-App Notification</span>
              </label>
            </div>
          </div>
          <div className="flex gap-2 pt-2">
            <Button variant="secondary" onClick={() => setShowModal(false)} className="flex-1">Cancel</Button>
            <Button onClick={createTask} disabled={!form.name} className="flex-1">Save Task</Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
