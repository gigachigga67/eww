import React, { useState, useRef, useEffect } from 'react';
import { X, Send, Bot, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface Message {
  role: 'user' | 'bot';
  text: string;
}

export const ChatBot: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { role: 'bot', text: 'Yo wsg my nga? U tryna goon or sum? ' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isOpen]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMsg = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setIsLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: userMsg })
      });

      const data = await response.json();
      
      if (data.error) throw new Error(data.error);

      setMessages(prev => [...prev, { role: 'bot', text: data.response }]);
    } catch (error) {
      console.error(error);
      setMessages(prev => [...prev, { role: 'bot', text: 'Server cooked. L ratio. (Error)' }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
        {/* Toggle Button */}
        <button
            onClick={() => setIsOpen(true)}
            className={`fixed bottom-6 right-6 z-50 p-4 rounded-full shadow-[0_0_20px_rgba(220,38,38,0.5)] transition-all hover:scale-110 border-2 border-red-400 group
            ${isOpen ? 'hidden' : 'flex'} bg-black text-white hover:bg-red-900`}
        >
            <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full animate-ping"></div>
            <Bot className="w-8 h-8 group-hover:animate-bounce text-red-400" />
        </button>

        {/* Chat Window */}
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0, y: 50, scale: 0.9 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 50, scale: 0.9 }}
                    className="fixed bottom-6 right-6 z-50 w-[90vw] md:w-[380px] h-[500px] bg-black/95 backdrop-blur-xl border border-red-500/50 rounded-2xl shadow-[0_0_50px_rgba(220,38,38,0.2)] flex flex-col overflow-hidden"
                >
                    {/* Header */}
                    <div className="p-4 border-b border-white/10 flex justify-between items-center bg-red-900/20">
                        <div className="flex items-center gap-2">
                            <Bot className="w-5 h-5 text-red-400" />
                            <div className="flex flex-col">
                                <h3 className="font-bold text-red-100 tracking-wider text-sm">BRAINROT AI</h3>
                                <span className="text-[10px] text-green-400 font-mono flex items-center gap-1">
                                    <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse"></span>
                                    ONLINE
                                </span>
                            </div>
                        </div>
                        <button 
                            onClick={() => setIsOpen(false)}
                            className="text-slate-400 hover:text-white transition-colors hover:rotate-90 duration-300"
                        >
                            <X className="w-5 h-5" />
                        </button>
                    </div>

                    {/* Messages */}
                    <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4 scroll-smooth">
                        {messages.map((msg, idx) => (
                            <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                                <div className={`max-w-[85%] p-3 rounded-2xl text-sm font-mono leading-relaxed ${
                                    msg.role === 'user' 
                                    ? 'bg-red-600 text-white rounded-br-none shadow-[0_0_10px_rgba(220,38,38,0.3)]' 
                                    : 'bg-white/5 text-slate-200 border border-white/10 rounded-bl-none'
                                }`}>
                                    {msg.text}
                                </div>
                            </div>
                        ))}
                        {isLoading && (
                            <div className="flex justify-start">
                                <div className="bg-white/5 border border-white/10 p-3 rounded-2xl rounded-bl-none flex items-center gap-2">
                                    <Loader2 className="w-4 h-4 animate-spin text-red-400" />
                                    <span className="text-xs text-slate-400 italic">cooking...</span>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Input */}
                    <form onSubmit={handleSubmit} className="p-3 border-t border-white/10 bg-black/50">
                        <div className="flex gap-2 relative">
                            <input
                                type="text"
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                placeholder="Say something skibidi..."
                                className="flex-1 bg-white/5 border border-white/10 rounded-xl pl-4 pr-4 py-3 text-white focus:outline-none focus:border-red-500 focus:bg-red-900/10 transition-colors placeholder:text-slate-600 text-sm font-mono"
                            />
                            <button 
                                type="submit" 
                                disabled={isLoading || !input.trim()}
                                className="p-3 bg-red-600 text-white rounded-xl hover:bg-red-500 transition-all hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
                            >
                                <Send className="w-4 h-4" />
                            </button>
                        </div>
                    </form>
                </motion.div>
            )}
        </AnimatePresence>
    </>
  );
};