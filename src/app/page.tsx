'use client';
import { useState } from 'react';

export default function ChatPage() {
  const [messages, setMessages] = useState<{ role: string; content: string }[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  const sendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || loading) return;

    // User ka message screen par add karein
    const userMsg = { role: 'user', content: input };
    setMessages(prev => [...prev, userMsg]);
    const currentInput = input;
    setInput('');
    setLoading(true);

    try {
      // Simple fetch call hamari apni API ko
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: currentInput }),
      });
      
      const data = await res.json();
      // AI ka jawab add karein
      setMessages(prev => [...prev, { role: 'ai', content: data.text }]);
    } catch (err) {
      alert("Error: Connection fail ho gaya!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-gray-50 text-black">
      
      {/* 1. TOP HEADER */}
      <header className="bg-blue-600 text-white p-4 shadow-md sticky top-0 z-10 text-center">
        <h1 className="text-xl font-bold tracking-widest uppercase">Bhatti AI</h1>
      </header>

      {/* 2. MESSAGES AREA (Bada Area) */}
      <main className="flex-1 overflow-y-auto p-4 md:p-8 space-y-6 max-w-3xl mx-auto w-full mb-32">
        {messages.length === 0 && (
          <div className="text-center text-gray-400 mt-20 italic">
            Bhatti AI aapki madad ke liye tayyar hai...
          </div>
        )}

        {messages.map((m, i) => (
          <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[85%] p-4 rounded-2xl shadow-sm ${
              m.role === 'user' 
                ? 'bg-blue-600 text-white rounded-tr-none' 
                : 'bg-white text-gray-800 border border-gray-200 rounded-tl-none'
            }`}>
              <p className="text-[10px] font-bold uppercase mb-1 opacity-70">
                {m.role === 'user' ? 'Aap' : 'Bhatti AI'}
              </p>
              <p className="whitespace-pre-wrap leading-relaxed text-sm">{m.content}</p>
            </div>
          </div>
        ))}
        {loading && <div className="text-blue-600 text-xs animate-bounce italic">Bhatti AI likh raha hai...</div>}
      </main>

      {/* 3. BIG INPUT SECTION & FOOTER */}
      <footer className="fixed bottom-0 w-full bg-white border-t border-gray-200 p-4 shadow-[0_-2px_10px_rgba(0,0,0,0.05)]">
        <div className="max-w-3xl mx-auto">
          <form onSubmit={sendMessage} className="relative flex items-center">
            <input
              className="w-full p-4 pr-16 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all shadow-sm text-black bg-gray-50 text-lg"
              value={input}
              placeholder="Yahan apna sawal thora detail mein likhein..."
              onChange={(e) => setInput(e.target.value)}
              disabled={loading}
            />
            <button 
              type="submit" 
              disabled={loading}
              className="absolute right-2 bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 transition-colors font-bold disabled:bg-gray-400"
            >
              {loading ? '...' : 'Send'}
            </button>
          </form>
          
          {/* BOTTOM FOOTER CREDIT */}
          <div className="text-center mt-3 text-[10px] text-gray-400 uppercase tracking-widest font-semibold">
            © 2026 Bhatti AI - Developed for Vercel
          </div>
        </div>
      </footer>
    </div>
  );
}