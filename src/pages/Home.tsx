import { useState, useRef, useEffect } from 'react';
import { Send, Paperclip, Sparkles, BarChart2, Users, FileText, Building2, TrendingUp, BookOpen } from 'lucide-react';
import { ChatMessage } from '../components/ui/ChatMessage';

interface Message { id: string; role: 'user' | 'assistant'; content: string; time: string; }

const templates = [
  { icon: <Sparkles size={16} />, title: 'Find matching SPACs', prompt: 'Find me SPACs that match my XYZ deal', desc: 'Scan the SPAC database for suitable merger targets' },
  { icon: <FileText size={16} />, title: 'Generate deal summary', prompt: 'Generate a deal summary for Project Atlas', desc: 'Create a structured summary for any pipeline deal' },
  { icon: <Building2 size={16} />, title: 'Company overview', prompt: 'Give me a company overview of Atlas Technologies', desc: 'Research and profile any company in seconds' },
  { icon: <Users size={16} />, title: 'Match investors', prompt: 'Match investors for my Project Atlas deal', desc: 'Surface the best-fit investors for a fundraise' },
  { icon: <BarChart2 size={16} />, title: 'Screening memo', prompt: 'Generate a screening memo for Project Atlas', desc: 'Draft a formal screening memo for committee review' },
  { icon: <TrendingUp size={16} />, title: 'Draft pitch deck', prompt: 'Draft a pitch deck for my latest mandate', desc: 'Generate pitch deck structure and key slides' },
];

const mockResponses: Record<string, string> = {
  default: "I've analysed the relevant data from your pipeline and the WAISABI database. Here's what I found:\n\n**Key findings:**\n• 8 highly-matched SPACs identified with trust sizes between $400M–$1.2B\n• Top match: Reinvent Technology Partners Z (96% match score) — focus on AI/Deep Tech, $690M trust\n• 3 additional SPACs in the technology sector available for review\n\nWould you like me to generate a detailed comparison report, or shall I initiate outreach drafts for the top 3 matches?",
};

function getTime() {
  return new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
}

export function Home() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [messages]);

  const send = (text: string) => {
    if (!text.trim() || loading) return;
    const userMsg: Message = { id: Date.now().toString(), role: 'user', content: text, time: getTime() };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setLoading(true);
    setTimeout(() => {
      const aiMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: mockResponses.default,
        time: getTime(),
      };
      setMessages(prev => [...prev, aiMsg]);
      setLoading(false);
    }, 1200);
  };

  const handleKey = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(input); }
  };

  const isEmpty = messages.length === 0;

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="px-8 pt-8 pb-4 border-b border-gray-100 bg-white">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-[#2563EB] flex items-center justify-center">
            <BookOpen size={16} className="text-white" />
          </div>
          <div>
            <h1 className="text-lg font-bold text-gray-900">Samurai Agent</h1>
            <p className="text-xs text-gray-400">Your AI investment banking co-pilot</p>
          </div>
        </div>
      </div>

      {/* Chat area */}
      <div className="flex-1 overflow-y-auto px-8 py-6">
        {isEmpty ? (
          <div className="flex flex-col items-center justify-center h-full text-center pb-8">
            <div className="w-16 h-16 rounded-2xl bg-[#EFF6FF] flex items-center justify-center mb-4">
              <Sparkles size={28} className="text-[#2563EB]" />
            </div>
            <h2 className="text-xl font-semibold text-gray-900 mb-2">What can I help with today?</h2>
            <p className="text-sm text-gray-500 max-w-md mb-10">
              Ask me anything about your deals, market research, investor matching, or SPAC analysis.
            </p>
            <div className="grid grid-cols-2 gap-3 w-full max-w-2xl">
              {templates.map((t) => (
                <button
                  key={t.title}
                  onClick={() => send(t.prompt)}
                  className="flex items-start gap-3 p-4 bg-white border border-gray-100 rounded-xl text-left hover:border-[#2563EB]/30 hover:shadow-sm transition-all cursor-pointer group"
                >
                  <span className="w-8 h-8 rounded-lg bg-[#EFF6FF] flex items-center justify-center flex-shrink-0 text-[#2563EB] group-hover:bg-[#2563EB] group-hover:text-white transition-colors">
                    {t.icon}
                  </span>
                  <div>
                    <p className="text-sm font-medium text-gray-800">{t.title}</p>
                    <p className="text-xs text-gray-400 mt-0.5 leading-relaxed">{t.desc}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="max-w-3xl mx-auto">
            {messages.map(m => <ChatMessage key={m.id} role={m.role} content={m.content} timestamp={m.time} />)}
            {loading && (
              <div className="flex gap-3 mb-4">
                <div className="w-8 h-8 rounded-full bg-[#2563EB] flex items-center justify-center flex-shrink-0">
                  <BookOpen size={14} className="text-white" />
                </div>
                <div className="bg-white border border-gray-100 rounded-2xl rounded-tl-sm px-4 py-3 shadow-sm">
                  <div className="flex gap-1">
                    {[0, 1, 2].map(i => (
                      <div key={i} className="w-2 h-2 rounded-full bg-[#2563EB]/40 animate-bounce" style={{ animationDelay: `${i * 0.15}s` }} />
                    ))}
                  </div>
                </div>
              </div>
            )}
            <div ref={bottomRef} />
          </div>
        )}
      </div>

      {/* Input */}
      <div className="px-8 pb-6 pt-3 bg-white border-t border-gray-100">
        <div className="max-w-3xl mx-auto">
          <div className="flex items-end gap-2 bg-gray-50 border border-gray-200 rounded-xl p-2 focus-within:border-[#2563EB]/50 focus-within:ring-2 focus-within:ring-[#2563EB]/10 transition-all">
            <button className="p-2 text-gray-400 hover:text-gray-600 cursor-pointer border-0 bg-transparent flex-shrink-0">
              <Paperclip size={16} />
            </button>
            <textarea
              ref={textareaRef}
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={handleKey}
              placeholder="Ask Samurai anything about your deals..."
              rows={1}
              className="flex-1 bg-transparent text-sm text-gray-800 placeholder-gray-400 outline-none resize-none max-h-32 py-1.5"
              style={{ minHeight: 36 }}
            />
            <button
              onClick={() => send(input)}
              disabled={!input.trim() || loading}
              className={`p-2 rounded-lg flex-shrink-0 transition-colors cursor-pointer border-0 ${input.trim() && !loading ? 'bg-[#2563EB] text-white hover:bg-[#1D4ED8]' : 'bg-gray-200 text-gray-400 cursor-not-allowed'}`}
            >
              <Send size={15} />
            </button>
          </div>
          <p className="text-[10px] text-gray-400 text-center mt-2">Samurai can make mistakes. Verify important information independently.</p>
        </div>
      </div>
    </div>
  );
}
