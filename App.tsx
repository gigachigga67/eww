import React, { useState } from 'react';
import { BackgroundVideo } from './components/BackgroundVideo';
import { Navbar } from './components/Navbar';
import { Home } from './components/sections/Home';
import { About } from './components/sections/About';
import { Projects } from './components/sections/Projects';
import { Contact } from './components/sections/Contact';
import { Idols } from './components/Idols';
import { RedFlagsPage } from './components/RedFlagsPage';
import { ContentPage } from './components/ContentPage';
import { ChatBot } from './components/ChatBot';

function App() {
  const [currentPage, setCurrentPage] = useState<'main' | 'idols' | 'redflags' | 'content'>('main');

  return (
    <div className="relative min-h-screen">
      {/* Background Video Layer */}
      <BackgroundVideo />

      {/* Navigation */}
      <Navbar onNavigate={setCurrentPage} currentPage={currentPage} />
      
      {/* Global Chatbot (Hidden on content page) */}
      {currentPage !== 'content' && <ChatBot />}
      
      <main className="relative z-10">
        {currentPage === 'main' && (
            <>
                <Home onNavigate={setCurrentPage} />
                <About />
                <Projects />
                <Contact />
                <footer className="relative z-10 py-8 border-t border-white/10 bg-black/90 backdrop-blur text-center text-slate-500 text-sm">
                    <p>© {new Date().getFullYear()} SALMAN. PRO RAGE BAITER CERTIFIED.</p>
                </footer>
            </>
        )}
        
        {currentPage === 'idols' && (
            <Idols onBack={() => setCurrentPage('main')} />
        )}

        {currentPage === 'redflags' && (
            <RedFlagsPage onBack={() => setCurrentPage('main')} />
        )}

        {currentPage === 'content' && (
            <ContentPage onBack={() => setCurrentPage('main')} />
        )}
      </main>
    </div>
  );
}

export default App;