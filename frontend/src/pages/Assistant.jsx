import { Bot, Sparkles, Lightbulb, MessageSquare } from 'lucide-react';
import ChatWindow from '../components/assistant/ChatWindow';

export default function Assistant() {
  return (
    <div className="space-y-8 max-w-5xl mx-auto">
      <div>
        <h1 className="text-2xl md:text-3xl font-bold gradient-text">AI Assistant</h1>
        <p className="text-gray-400 text-sm mt-1">
          Ask questions about your documents, skills, and achievements. Get instant answers.
        </p>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Chat area */}
        <div className="lg:col-span-2">
          <div className="glass-card overflow-hidden border border-white/[0.06]" style={{ height: '600px' }}>
            <div className="p-4 border-b border-white/[0.06] flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center shadow-lg shadow-primary-500/20">
                <Bot size={18} className="text-white" />
              </div>
              <div>
                <h2 className="font-semibold text-sm">MemoryVerse AI</h2>
                <p className="text-[11px] text-gray-500">Ask me anything about your documents</p>
              </div>
            </div>
            <ChatWindow />
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-4">
          <div className="glass-card p-5 border border-white/[0.06]">
            <div className="flex items-center gap-2 mb-3">
              <Lightbulb size={16} className="text-amber-400" />
              <h3 className="font-semibold text-sm">Tips</h3>
            </div>
            <ul className="space-y-2">
              {[
                'Ask about your skills',
                'Find specific documents',
                'Get certificate summaries',
                'Track your achievements',
                'Search by technology',
              ].map((tip, i) => (
                <li key={i} className="text-sm text-gray-400 flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary-500/40 mt-1.5 flex-shrink-0" />
                  {tip}
                </li>
              ))}
            </ul>
          </div>

          <div className="glass-card p-5 border border-white/[0.06]">
            <div className="flex items-center gap-2 mb-3">
              <MessageSquare size={16} className="text-primary-400" />
              <h3 className="font-semibold text-sm">Sample Queries</h3>
            </div>
            <div className="space-y-2">
              {[
                '"What skills do I have?"',
                '"Show my latest resume"',
                '"Show internship documents"',
                '"List all certificates"',
                '"Show React projects"',
              ].map((q, i) => (
                <code
                  key={i}
                  className="block text-[11px] text-gray-400 bg-white/[0.04] px-3 py-2 rounded-lg font-mono border border-white/[0.04]"
                >
                  {q}
                </code>
              ))}
            </div>
          </div>

          <div className="glass-card p-5 border border-white/[0.06]">
            <div className="flex items-center gap-2 mb-3">
              <Sparkles size={16} className="text-primary-400" />
              <h3 className="font-semibold text-sm">Gemini Ready</h3>
            </div>
            <p className="text-xs text-gray-400 leading-relaxed">
              This assistant is built with a pluggable architecture. Swap in Gemini API for advanced natural language understanding.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
