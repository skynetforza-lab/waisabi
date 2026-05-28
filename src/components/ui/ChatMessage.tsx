import { Bot, User } from 'lucide-react';

interface ChatMessageProps {
  role: 'user' | 'assistant';
  content: string;
  timestamp?: string;
}

export function ChatMessage({ role, content, timestamp }: ChatMessageProps) {
  if (role === 'user') {
    return (
      <div className="flex justify-end gap-3 mb-4">
        <div className="max-w-[75%]">
          <div className="bg-[#2563EB] text-white rounded-2xl rounded-tr-sm px-4 py-3 text-sm leading-relaxed">
            {content}
          </div>
          {timestamp && <p className="text-xs text-gray-400 mt-1 text-right">{timestamp}</p>}
        </div>
        <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center flex-shrink-0 mt-1">
          <User size={14} className="text-gray-500" />
        </div>
      </div>
    );
  }

  return (
    <div className="flex gap-3 mb-4">
      <div className="w-8 h-8 rounded-full bg-[#2563EB] flex items-center justify-center flex-shrink-0 mt-1">
        <Bot size={14} className="text-white" />
      </div>
      <div className="max-w-[75%]">
        <div className="bg-white border border-gray-100 rounded-2xl rounded-tl-sm px-4 py-3 text-sm leading-relaxed text-gray-800 shadow-sm">
          {content}
        </div>
        {timestamp && <p className="text-xs text-gray-400 mt-1">{timestamp}</p>}
      </div>
    </div>
  );
}
