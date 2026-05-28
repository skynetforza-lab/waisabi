import { useState, useRef, useEffect } from 'react';
import { Send, Plus, Search, ChevronLeft, ChevronRight, Paperclip, X, Bot } from 'lucide-react';
import { ChatMessage } from '../components/ui/ChatMessage';
import { mockDeals, mockChatHistory, skills } from '../data/mockData';

interface Message { id: string; role: 'user' | 'assistant'; content: string; time: string; }

const mockAI = "I've analysed the request using available pipeline data and the WAISABI knowledge base. Here are the key findings:\n\n**Analysis Summary:**\n• Cross-referenced against 847 data points from your connected sources\n• Identified 3 high-confidence matches with >85% alignment\n• Flagged 2 items requiring your review\n\nWould you like me to generate a full report, or shall I drill into any specific item?";

function getTime() { return new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }); }

export function SamuraiAgent() {
  const [messages, setMessages] = useState<Message[]>([
    { id: '0', role: 'assistant', content: "Hello! I'm Samurai, your AI investment banking co-pilot. I can help with deal analysis, investor matching, SPAC screening, market research, and much more. How can I help today?", time: '9:00 AM' }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeSkill, setActiveSkill] = useState('');
  const [dealContext, setDealContext] = useState('');
  const [showContextPicker, setShowContextPicker] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [messages]);

  const send = (text: string) => {
    if (!text.trim() || loading) return;
    setMessages(prev => [...prev, { id: Date.now().toString(), role: 'user', content: text, time: getTime() }]);
    setInput('');
    setLoading(true);
    setTimeout(() => {
      setMessages(prev => [...prev, { id: (Date.now() + 1).toString(), role: 'assistant', content: mockAI, time: getTime() }]);
      setLoading(false);
    }, 1300);
  };

  const activeDeal = mockDeals.find(d => d.id === dealContext);

  return (
    <div className="flex h-full">
      {/* Chat history sidebar */}
      {sidebarOpen && (
        <div className="w-64 border-r border-gray-100 bg-white flex flex-col flex-shrink-0">
          <div className="p-4 border-b border-gray-100">
            <button className="w-full flex items-center gap-2 bg-[#2563EB] text-white text-sm font-medium px-3 py-2 rounded-lg cursor-pointer border-0 hover:bg-[#1D4ED8] transition-colors">
              <Plus size={14} /> New Chat
            </button>
            <div className="mt-3 flex items-center gap-2 bg-gray-50 border border-gray-200 rounded-lg px-2 py-1.5">
              <Search size={12} className="text-gray-400" />
              <input placeholder="Search chats…" className="text-xs flex-1 outline-none bg-transparent text-gray-600 placeholder-gray-400" />
            </div>
          </div>
          <div className="flex-1 overflow-y-auto p-2">
            {mockChatHistory.map(ch => (
              <button key={ch.id} className="w-full text-left px-3 py-2 rounded-lg hover:bg-gray-50 text-xs text-gray-600 cursor-pointer border-0 bg-transparent mb-0.5">
                <p className="font-medium text-gray-800 truncate">{ch.title}</p>
                <p className="text-gray-400 mt-0.5">{ch.date}</p>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Main chat */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Header */}
        <div className="flex items-center gap-3 px-5 py-3.5 border-b border-gray-100 bg-white">
          <button onClick={() => setSidebarOpen(v => !v)}
            className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-400 cursor-pointer border-0 bg-transparent">
            {sidebarOpen ? <ChevronLeft size={16} /> : <ChevronRight size={16} />}
          </button>
          <div className="flex items-center gap-2 flex-1">
            <div className="w-7 h-7 rounded-full bg-[#2563EB] flex items-center justify-center">
              <Bot size={13} className="text-white" />
            </div>
            <p className="text-sm font-semibold text-gray-900">Samurai Agent</p>
          </div>
          {/* Deal context chip */}
          <div className="relative">
            <button
              onClick={() => setShowContextPicker(v => !v)}
              className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium border transition-colors cursor-pointer
                ${activeDeal ? 'bg-[#EFF6FF] border-[#2563EB]/30 text-[#2563EB]' : 'bg-gray-50 border-gray-200 text-gray-500 hover:border-gray-300'}`}
            >
              {activeDeal ? `Deal: ${activeDeal.name}` : 'General Mode'}
              <ChevronRight size={11} className="rotate-90" />
            </button>
            {showContextPicker && (
              <div className="absolute right-0 top-full mt-1 bg-white border border-gray-200 rounded-xl shadow-lg z-10 p-2 min-w-52">
                <button onClick={() => { setDealContext(''); setShowContextPicker(false); }}
                  className="w-full text-left px-3 py-1.5 text-xs hover:bg-gray-50 rounded-lg text-gray-500 cursor-pointer border-0 bg-transparent">
                  General Mode (no deal)
                </button>
                <div className="border-t border-gray-100 mt-1 pt-1">
                  {mockDeals.map(d => (
                    <button key={d.id} onClick={() => { setDealContext(d.id); setShowContextPicker(false); }}
                      className={`w-full text-left px-3 py-1.5 text-xs rounded-lg cursor-pointer border-0 mb-0.5
                        ${dealContext === d.id ? 'bg-[#EFF6FF] text-[#2563EB]' : 'hover:bg-gray-50 text-gray-700 bg-transparent'}`}>
                      {d.name} <span className="text-gray-400">· {d.company}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
          {dealContext && (
            <button onClick={() => setDealContext('')} className="text-gray-400 hover:text-gray-600 cursor-pointer border-0 bg-transparent">
              <X size={14} />
            </button>
          )}
        </div>

        {/* Skill chips */}
        <div className="flex gap-2 px-5 py-2.5 bg-gray-50 border-b border-gray-100 overflow-x-auto">
          {skills.map(s => (
            <button
              key={s}
              onClick={() => setActiveSkill(activeSkill === s ? '' : s)}
              className={`flex-shrink-0 px-3 py-1 rounded-full text-xs font-medium border transition-all cursor-pointer
                ${activeSkill === s ? 'bg-[#2563EB] text-white border-[#2563EB]' : 'bg-white text-gray-600 border-gray-200 hover:border-[#2563EB]/40'}`}
            >
              {s}
            </button>
          ))}
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {messages.map(m => <ChatMessage key={m.id} role={m.role} content={m.content} timestamp={m.time} />)}
          {loading && (
            <div className="flex gap-3 mb-4">
              <div className="w-8 h-8 rounded-full bg-[#2563EB] flex items-center justify-center flex-shrink-0">
                <Bot size={14} className="text-white" />
              </div>
              <div className="bg-white border border-gray-100 rounded-2xl rounded-tl-sm px-4 py-3 shadow-sm">
                <div className="flex gap-1">
                  {[0, 1, 2].map(i => <div key={i} className="w-2 h-2 rounded-full bg-[#2563EB]/40 animate-bounce" style={{ animationDelay: `${i * 0.15}s` }} />)}
                </div>
              </div>
            </div>
          )}
          <div ref={bottomRef} />
        </div>

        {/* Input */}
        <div className="px-6 pb-5 pt-3 bg-white border-t border-gray-100">
          {activeSkill && (
            <div className="flex items-center gap-2 mb-2">
              <span className="text-xs text-gray-400">Using skill:</span>
              <span className="text-xs bg-[#EFF6FF] text-[#2563EB] px-2 py-0.5 rounded-full font-medium">{activeSkill}</span>
              <button onClick={() => setActiveSkill('')} className="text-gray-400 hover:text-gray-600 cursor-pointer border-0 bg-transparent"><X size={11} /></button>
            </div>
          )}
          <div className="flex items-end gap-2 bg-gray-50 border border-gray-200 rounded-xl p-2 focus-within:border-[#2563EB]/50 transition-all">
            <button className="p-2 text-gray-400 hover:text-gray-600 cursor-pointer border-0 bg-transparent flex-shrink-0">
              <Paperclip size={15} />
            </button>
            <textarea
              value={input} onChange={e => setInput(e.target.value)}
              onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(input); } }}
              placeholder={activeSkill ? `Run ${activeSkill}…` : 'Ask Samurai anything…'}
              rows={1} className="flex-1 bg-transparent text-sm text-gray-800 placeholder-gray-400 outline-none resize-none py-1.5 max-h-32"
            />
            <button
              onClick={() => send(input)} disabled={!input.trim() || loading}
              className={`p-2 rounded-lg flex-shrink-0 transition-colors cursor-pointer border-0
                ${input.trim() && !loading ? 'bg-[#2563EB] text-white hover:bg-[#1D4ED8]' : 'bg-gray-200 text-gray-400 cursor-not-allowed'}`}>
              <Send size={15} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
