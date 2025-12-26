
import React, { useState, useRef, useEffect } from 'react';
import { getMaintenanceAdvice } from '../services/geminiService';

const MaintenanceBot: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<{ role: 'user' | 'bot'; text: string }[]>([
    { role: 'bot', text: 'Welcome to MEPDream Technical Support. How can I assist with your operation needs today?' }
  ]);
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, loading]);

  const handleSend = async () => {
    if (!input.trim() || loading) return;

    const userMsg = input.trim();
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setInput('');
    setLoading(true);

    const botResponse = await getMaintenanceAdvice(userMsg);
    setMessages(prev => [...prev, { role: 'bot', text: botResponse }]);
    setLoading(false);
  };

  return (
    <div className="fixed bottom-8 right-8 z-[70]">
      {isOpen && (
        <div className="mb-6 w-[90vw] sm:w-[400px] bg-white rounded-[2.5rem] shadow-3xl border border-slate-100 flex flex-col overflow-hidden animate-in fade-in zoom-in slide-in-from-bottom-10 duration-500">
          <div className="bg-[#0a3d62] p-6 text-white flex justify-between items-center">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center text-2xl shadow-inner">🤖</div>
              <div>
                <h3 className="font-black text-sm tracking-widest uppercase">Tech Expert</h3>
                <p className="text-[10px] text-blue-200 uppercase font-bold tracking-widest">Active Now</p>
              </div>
            </div>
            <button 
              onClick={() => setIsOpen(false)} 
              className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-all"
            >
              ✕
            </button>
          </div>
          
          <div ref={scrollRef} className="h-[450px] overflow-y-auto p-6 space-y-6 bg-slate-50/50">
            {messages.map((msg, idx) => (
              <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] px-6 py-4 rounded-[1.8rem] text-[13px] font-medium leading-relaxed shadow-sm ${
                  msg.role === 'user' 
                    ? 'bg-[#f58220] text-white rounded-br-none shadow-[#f58220]/20' 
                    : 'bg-white border border-slate-100 text-[#0a3d62] rounded-bl-none'
                }`}>
                  {msg.text}
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex justify-start">
                <div className="bg-white border border-slate-100 px-6 py-4 rounded-[1.8rem] rounded-bl-none shadow-sm flex gap-1.5">
                  <span className="w-2 h-2 bg-[#4db748] rounded-full animate-bounce"></span>
                  <span className="w-2 h-2 bg-[#4db748] rounded-full animate-bounce [animation-delay:0.2s]"></span>
                  <span className="w-2 h-2 bg-[#4db748] rounded-full animate-bounce [animation-delay:0.4s]"></span>
                </div>
              </div>
            )}
          </div>

          <div className="p-6 bg-white border-t border-slate-100 flex gap-4">
            <input 
              type="text" 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Explain the technical issue..."
              className="flex-1 bg-slate-100 border-none rounded-2xl px-6 py-4 text-sm font-medium focus:ring-2 focus:ring-[#f58220]/20 outline-none placeholder:text-slate-400"
            />
            <button 
              onClick={handleSend}
              className="w-14 h-14 bg-[#0a3d62] text-white rounded-2xl flex items-center justify-center hover:bg-[#f58220] transition-all shadow-xl active:scale-90"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </button>
          </div>
        </div>
      )}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-20 h-20 bg-[#0a3d62] rounded-3xl shadow-3xl flex items-center justify-center text-white text-3xl hover:scale-110 hover:-rotate-12 transition-all group relative overflow-hidden"
      >
        <div className="absolute inset-0 bg-gradient-to-tr from-[#f58220] to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
        <span className="relative z-10">{isOpen ? '✕' : '🤖'}</span>
      </button>
    </div>
  );
};

export default MaintenanceBot;
