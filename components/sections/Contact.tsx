import React, { useState } from 'react';
import { Bomb, Ghost, ThumbsDown, Loader2, CheckCircle, XCircle } from 'lucide-react';

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    reason: '',
    message: ''
  });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setStatus('success');
        setFormData({ name: '', email: '', reason: '', message: '' });
        // Reset success message after 5 seconds
        setTimeout(() => setStatus('idle'), 5000);
      } else {
        setStatus('error');
      }
    } catch (error) {
      console.error('Submission error:', error);
      setStatus('error');
    }
  };

  return (
    <section id="contact" className="min-h-screen py-24 px-6 flex items-center justify-center relative">
      <div className="max-w-6xl w-full grid md:grid-cols-2 gap-12">
        
        <div>
          <h2 className="text-5xl md:text-6xl font-black mb-8 text-transparent bg-clip-text bg-gradient-to-br from-white to-red-600">
            DON'T <br/> HIRE ME
          </h2>
          <p className="text-lg text-slate-400 mb-12 max-w-md">
            Seriously, I am unmanageable. But if you want to send me memes, money, or hate mail, the inbox is open.
          </p>

          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 flex items-center justify-center border border-red-500/30 bg-red-500/10 rounded-full text-red-400">
                <Ghost className="w-5 h-5" />
              </div>
              <div>
                <p className="text-sm text-slate-500 uppercase tracking-wider">Response Time</p>
                <p className="text-xl font-medium">3-5 Business Years</p>
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 flex items-center justify-center border border-red-500/30 bg-red-500/10 rounded-full text-red-400">
                <ThumbsDown className="w-5 h-5" />
              </div>
              <div>
                <p className="text-sm text-slate-500 uppercase tracking-wider">Work Ethic</p>
                <p className="text-xl font-medium">Non-existent</p>
              </div>
            </div>
          </div>
        </div>

        <div className="relative">
          {/* Decorative Form Background */}
          <div className="absolute -inset-1 bg-gradient-to-r from-red-600 to-orange-600 rounded-lg blur opacity-25"></div>
          
          <form onSubmit={handleSubmit} className="relative bg-black/80 backdrop-blur-xl border border-white/10 p-8 rounded-lg shadow-2xl">
            <div className="grid grid-cols-2 gap-6 mb-6">
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-wider text-slate-400">Your Dumb Name</label>
                <input 
                  type="text" 
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full bg-white/5 border border-white/10 rounded p-3 text-white focus:border-red-500 focus:outline-none focus:bg-red-900/10 transition-colors" 
                  placeholder="pajeet" 
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-wider text-slate-400">Fake Email</label>
                <input 
                  type="email" 
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full bg-white/5 border border-white/10 rounded p-3 text-white focus:border-red-500 focus:outline-none focus:bg-red-900/10 transition-colors" 
                  placeholder="dumbnigga@gmail.67" 
                />
              </div>
            </div>
            
            <div className="space-y-2 mb-6">
              <label className="text-xs uppercase tracking-wider text-slate-400">Why are you here?</label>
              <input 
                type="text" 
                name="reason"
                value={formData.reason}
                onChange={handleChange}
                className="w-full bg-white/5 border border-white/10 rounded p-3 text-white focus:border-red-500 focus:outline-none focus:bg-red-900/10 transition-colors" 
                placeholder="To waste your time" 
              />
            </div>

            <div className="space-y-2 mb-8">
              <label className="text-xs uppercase tracking-wider text-slate-400">Yap Session</label>
              <textarea 
                rows={4} 
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                className="w-full bg-white/5 border border-white/10 rounded p-3 text-white focus:border-red-500 focus:outline-none focus:bg-red-900/10 transition-colors" 
                placeholder="67 67 67..."
              ></textarea>
            </div>

            <button 
              type="submit" 
              disabled={status === 'loading'}
              className="w-full py-4 bg-gradient-to-r from-red-700 to-orange-700 text-white font-bold tracking-widest uppercase hover:from-red-600 hover:to-orange-600 transition-all flex items-center justify-center gap-2 group disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {status === 'loading' ? (
                <>Sending... <Loader2 className="w-4 h-4 animate-spin" /></>
              ) : status === 'success' ? (
                <>Sent to Trash <CheckCircle className="w-4 h-4" /></>
              ) : status === 'error' ? (
                <>Failed (Skill Issue) <XCircle className="w-4 h-4" /></>
              ) : (
                <>Send Garbage <Bomb className="w-4 h-4 group-hover:scale-125 transition-transform" /></>
              )}
            </button>
            
            {status === 'success' && (
              <p className="mt-4 text-center text-green-400 text-sm">Successfully wasted my time. I will likely ignore this.</p>
            )}
            {status === 'error' && (
              <p className="mt-4 text-center text-red-500 text-sm">Server crashed because your message was too cringe. Try again.</p>
            )}
          </form>
        </div>

      </div>
    </section>
  );
};