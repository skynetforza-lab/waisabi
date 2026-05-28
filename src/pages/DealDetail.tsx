import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Edit, Trash2, Upload, Link, Mic, FileText, Plus, ChevronRight, ExternalLink } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { Modal } from '../components/ui/Modal';
import { mockDeals, mockTimelineEvents, mockDataRoomFiles, mockReports } from '../data/mockData';

const TABS = ['Overview', 'Legal', 'Data Room', 'Timeline', 'Fees', 'Matching'];

export function DealDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const deal = mockDeals.find(d => d.id === id) || mockDeals[0];
  const [tab, setTab] = useState('Overview');
  const [ndaStatus, setNdaStatus] = useState<'Not Sent' | 'Sent' | 'Signed'>('Sent');
  const [elStatus, setElStatus] = useState<'Not Sent' | 'Sent' | 'Signed'>('Signed');
  const [showTimelineModal, setShowTimelineModal] = useState(false);
  const [timelineTitle, setTimelineTitle] = useState('');
  const [timelineDesc, setTimelineDesc] = useState('');

  const events = mockTimelineEvents[id!] || mockTimelineEvents['1'];
  const files = mockDataRoomFiles[id!] || mockDataRoomFiles['1'];
  const reports = mockReports[id!] || mockReports['1'];

  return (
    <div className="p-8 max-w-5xl mx-auto">
      {/* Back */}
      <button
        onClick={() => navigate('/deals')}
        className="flex items-center gap-1.5 text-sm text-gray-500 hover:text-gray-800 mb-5 transition-colors cursor-pointer border-0 bg-transparent"
      >
        <ArrowLeft size={15} /> My Deals
      </button>

      {/* Header */}
      <div className="flex items-start justify-between mb-6">
        <div>
          <div className="flex items-center gap-3 mb-1">
            <h1 className="text-2xl font-bold text-gray-900">{deal.name}</h1>
            <Badge label={deal.status} />
            <Badge label={deal.type} variant="type" />
          </div>
          <p className="text-sm text-gray-500">{deal.company} · {deal.sector}</p>
        </div>
        <div className="flex gap-2">
          <Button variant="secondary" size="sm" icon={<Edit size={13} />}>Edit Deal</Button>
          <Button variant="danger" size="sm" icon={<Trash2 size={13} />}>Delete</Button>
        </div>
      </div>

      {/* Tab bar */}
      <div className="flex gap-1 mb-6 bg-gray-100 p-1 rounded-xl w-fit">
        {TABS.map(t => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-all cursor-pointer border-0
              ${tab === t ? 'bg-white text-[#2563EB] shadow-sm' : 'text-gray-500 hover:text-gray-700 bg-transparent'}`}
          >
            {t}
          </button>
        ))}
      </div>

      {/* ── Overview ── */}
      {tab === 'Overview' && (
        <div className="space-y-4">
          <div className="bg-white rounded-xl border border-gray-200 p-5">
            <h3 className="font-semibold text-gray-900 mb-3">Deal Summary</h3>
            <p className="text-sm text-gray-600 leading-relaxed">{deal.description}</p>
          </div>
          <div className="bg-white rounded-xl border border-gray-200 p-5">
            <h3 className="font-semibold text-gray-900 mb-3">Company Information</h3>
            <div className="grid grid-cols-3 gap-4">
              {[['Revenue', deal.revenue || '—'], ['EBITDA', deal.ebitda || '—'], ['Employees', deal.employees || '—'],
                ['Headquarters', deal.hq || '—'], ['Founded', deal.founded || '—'], ['Deal Value', deal.value]].map(([k, v]) => (
                <div key={k}>
                  <p className="text-xs text-gray-400 font-medium mb-0.5">{k}</p>
                  <p className="text-sm font-semibold text-gray-800">{v}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="bg-white rounded-xl border border-gray-200 p-5">
            <h3 className="font-semibold text-gray-900 mb-3">Generated Reports</h3>
            {reports.length ? (
              <div className="space-y-2">
                {reports.map(r => (
                  <div key={r.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors group">
                    <div className="flex items-center gap-3">
                      <FileText size={15} className="text-[#2563EB]" />
                      <div>
                        <p className="text-sm font-medium text-gray-800">{r.name}</p>
                        <p className="text-xs text-gray-400">{r.date}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge label={r.type} variant="report-type" />
                      <button className="opacity-0 group-hover:opacity-100 transition-opacity text-gray-400 hover:text-gray-600 cursor-pointer border-0 bg-transparent">
                        <ExternalLink size={13} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : <p className="text-sm text-gray-400">No reports generated yet.</p>}
          </div>
        </div>
      )}

      {/* ── Legal ── */}
      {tab === 'Legal' && (
        <div className="space-y-4">
          {/* NDA */}
          <div className="bg-white rounded-xl border border-gray-200 p-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-gray-900">Non-Disclosure Agreement (NDA)</h3>
              <Badge label={ndaStatus} />
            </div>
            <div className="flex gap-2 flex-wrap">
              <Button variant="secondary" size="sm" icon={<FileText size={13} />}>Use Template</Button>
              <Button size="sm" icon={<FileText size={13} />}>Generate NDA</Button>
              <Button variant="secondary" size="sm" icon={<ExternalLink size={13} />}>Send via DocuSign</Button>
              <Button variant="secondary" size="sm" icon={<Upload size={13} />}>Upload Executed Copy</Button>
            </div>
            <p className="text-xs text-gray-400 mt-3">Weekly reminders sent automatically until signed (max 4 weeks).</p>
            <div className="flex gap-2 mt-3">
              {(['Not Sent', 'Sent', 'Signed'] as const).map(s => (
                <button key={s} onClick={() => setNdaStatus(s)}
                  className={`px-3 py-1 rounded-full text-xs font-medium cursor-pointer border transition-colors
                    ${ndaStatus === s ? 'bg-[#2563EB] text-white border-[#2563EB]' : 'border-gray-200 text-gray-500 hover:border-gray-300 bg-white'}`}>
                  {s}
                </button>
              ))}
            </div>
          </div>
          {/* EL */}
          <div className="bg-white rounded-xl border border-gray-200 p-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-gray-900">Engagement Letter (EL)</h3>
              <Badge label={elStatus} />
            </div>
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div>
                <label className="text-xs text-gray-500 font-medium">Retainer Fee</label>
                <input defaultValue={deal.retainerFee} className="mt-1 w-full border border-gray-200 rounded-lg px-3 py-1.5 text-sm outline-none focus:border-[#2563EB]" />
              </div>
              <div>
                <label className="text-xs text-gray-500 font-medium">Success Fee %</label>
                <input defaultValue={deal.successFee} className="mt-1 w-full border border-gray-200 rounded-lg px-3 py-1.5 text-sm outline-none focus:border-[#2563EB]" />
              </div>
            </div>
            <div className="flex gap-2 flex-wrap">
              <Button variant="secondary" size="sm" icon={<FileText size={13} />}>Use Template</Button>
              <Button size="sm" icon={<FileText size={13} />}>Generate EL</Button>
              <Button variant="secondary" size="sm" icon={<ExternalLink size={13} />}>Send via DocuSign</Button>
              <Button variant="secondary" size="sm" icon={<Upload size={13} />}>Upload Executed Copy</Button>
            </div>
            <div className="flex gap-2 mt-3">
              {(['Not Sent', 'Sent', 'Signed'] as const).map(s => (
                <button key={s} onClick={() => setElStatus(s)}
                  className={`px-3 py-1 rounded-full text-xs font-medium cursor-pointer border transition-colors
                    ${elStatus === s ? 'bg-[#2563EB] text-white border-[#2563EB]' : 'border-gray-200 text-gray-500 hover:border-gray-300 bg-white'}`}>
                  {s}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ── Data Room ── */}
      {tab === 'Data Room' && (
        <div className="space-y-4">
          <div className="bg-white rounded-xl border border-gray-200 p-5">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="font-semibold text-gray-900">Data Room</h3>
                <p className="text-xs text-gray-400 mt-0.5">A single place for diligence materials: curated Drive links, uploaded files, and call transcripts.</p>
              </div>
              <div className="flex gap-2">
                <Button variant="secondary" size="sm" icon={<Link size={13} />}>Link Google Drive</Button>
                <Button size="sm" icon={<Upload size={13} />}>Upload Files</Button>
              </div>
            </div>
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-100">
                  {['Name', 'Type', 'Date', 'Size', ''].map(h => (
                    <th key={h} className="text-left py-2 px-2 text-xs font-semibold text-gray-400 uppercase tracking-wide">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {files.map(f => (
                  <tr key={f.id} className="border-b border-gray-50 hover:bg-gray-50 group">
                    <td className="py-2.5 px-2 font-medium text-gray-800 flex items-center gap-2">
                      <FileText size={13} className="text-gray-400" /> {f.name}
                    </td>
                    <td className="py-2.5 px-2"><Badge label={f.type} variant="file-type" /></td>
                    <td className="py-2.5 px-2 text-gray-400">{f.date}</td>
                    <td className="py-2.5 px-2 text-gray-400">{f.size}</td>
                    <td className="py-2.5 px-2">
                      <button className="text-xs text-[#2563EB] hover:underline opacity-0 group-hover:opacity-100 cursor-pointer border-0 bg-transparent">Download</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="bg-white rounded-xl border border-gray-200 p-5">
            <h3 className="font-semibold text-gray-900 mb-3">Call Recordings & Transcripts</h3>
            <div className="flex gap-2">
              <Button variant="secondary" size="sm" icon={<Mic size={13} />}>Upload Recording / Transcript</Button>
              <Button variant="secondary" size="sm" icon={<Link size={13} />}>Link Fireflies Account</Button>
            </div>
          </div>
        </div>
      )}

      {/* ── Timeline ── */}
      {tab === 'Timeline' && (
        <div className="bg-white rounded-xl border border-gray-200 p-5">
          <div className="flex items-center justify-between mb-5">
            <h3 className="font-semibold text-gray-900">Deal Timeline</h3>
          </div>
          <div className="relative">
            <div className="absolute left-3.5 top-0 bottom-0 w-px bg-gray-100" />
            <div className="space-y-5">
              {events.map(ev => (
                <div key={ev.id} className="flex gap-4 relative">
                  <div className={`w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 z-10 mt-0.5
                    ${ev.type === 'system' ? 'bg-[#EFF6FF] border-2 border-[#2563EB]' : 'bg-amber-50 border-2 border-amber-400'}`}>
                    <div className={`w-2 h-2 rounded-full ${ev.type === 'system' ? 'bg-[#2563EB]' : 'bg-amber-400'}`} />
                  </div>
                  <div className="flex-1 pb-1">
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-semibold text-gray-800">{ev.title}</p>
                      <span className="text-xs text-gray-400">{ev.date}</span>
                      {ev.type === 'manual' && <Badge label="Manual" />}
                    </div>
                    <p className="text-xs text-gray-500 mt-0.5">{ev.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="mt-5 pt-4 border-t border-gray-100">
            <Button variant="secondary" size="sm" icon={<Plus size={13} />} onClick={() => setShowTimelineModal(true)}>
              Add Timeline Event
            </Button>
          </div>
          <Modal open={showTimelineModal} onClose={() => setShowTimelineModal(false)} title="Add Timeline Event">
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1">Event Title</label>
                <input value={timelineTitle} onChange={e => setTimelineTitle(e.target.value)} placeholder="e.g. LOI Received"
                  className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-[#2563EB]" />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1">Description</label>
                <textarea value={timelineDesc} onChange={e => setTimelineDesc(e.target.value)} rows={3}
                  className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-[#2563EB] resize-none" />
              </div>
              <div className="flex gap-2">
                <Button variant="secondary" onClick={() => setShowTimelineModal(false)} className="flex-1">Cancel</Button>
                <Button onClick={() => { setShowTimelineModal(false); setTimelineTitle(''); setTimelineDesc(''); }} className="flex-1">Save Event</Button>
              </div>
            </div>
          </Modal>
        </div>
      )}

      {/* ── Fees ── */}
      {tab === 'Fees' && (
        <div className="bg-white rounded-xl border border-gray-200 p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-gray-900">Fee Structure</h3>
            <Button variant="secondary" size="sm" icon={<Edit size={13} />}>Edit Fees</Button>
          </div>
          <div className="grid grid-cols-3 gap-4">
            {[['Retainer Fee', deal.retainerFee || '—'], ['Success Fee', deal.successFee || '—'], ['Payment Schedule', 'Monthly']].map(([k, v]) => (
              <div key={k} className="bg-gray-50 rounded-xl p-4">
                <p className="text-xs text-gray-400 font-medium mb-1">{k}</p>
                <p className="text-lg font-bold text-gray-900">{v}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ── Matching ── */}
      {tab === 'Matching' && (
        <div>
          <p className="text-sm text-gray-500 mb-4">Select a matching type to find the best counterparties for this deal.</p>
          <div className="grid grid-cols-3 gap-4">
            {[
              { label: 'SPAC Matching', desc: 'Match against ~750 SPACs in the database', path: '/ma/spac-matching', color: 'bg-orange-50 border-orange-100 hover:border-orange-300' },
              { label: 'Company Matching', desc: 'Find acquisition targets for a strategic buyer', path: '/ma/company-matching', color: 'bg-violet-50 border-violet-100 hover:border-violet-300' },
              { label: 'Investor Matching', desc: 'Surface best-fit investors for fundraising', path: '/fundraising/investor-matching', color: 'bg-sky-50 border-sky-100 hover:border-sky-300' },
            ].map(m => (
              <button
                key={m.label}
                onClick={() => navigate(m.path)}
                className={`p-5 rounded-xl border-2 text-left transition-all cursor-pointer group ${m.color}`}
              >
                <p className="font-semibold text-gray-900 mb-1 flex items-center justify-between">
                  {m.label} <ChevronRight size={15} className="text-gray-400 group-hover:text-gray-600 transition-colors" />
                </p>
                <p className="text-xs text-gray-500">{m.desc}</p>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
