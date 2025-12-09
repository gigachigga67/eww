import React, { useState } from 'react';
import { ArrowLeft, Play } from 'lucide-react';

interface ContentPageProps {
  onBack: () => void;
}

export const ContentPage: React.FC<ContentPageProps> = ({ onBack }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  
  // Streamable Video ID from URL: https://streamable.com/rx4i99
  const VIDEO_ID = "rx4i99";
  const EMBED_URL = `https://streamable.com/e/${VIDEO_ID}?autoplay=1`;

  return (
    <div className="fixed inset-0 z-[100] bg-black flex items-center justify-center">
      {/* Back Button */}
      <button 
        onClick={onBack}
        className="absolute top-6 left-6 z-[110] flex items-center gap-2 px-6 py-3 bg-white/10 hover:bg-red-600 border border-white/20 hover:border-red-500 text-white font-bold rounded-full backdrop-blur-md transition-all hover:scale-105 group"
      >
        <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
        <span></span>
      </button>

      {/* Video Container */}
      <div className="relative w-full h-full flex items-center justify-center bg-black">
        
        {isPlaying ? (
             <iframe
                src={EMBED_URL}
                width="100%"
                height="100%"
                allowFullScreen
                allow="autoplay; encrypted-media"
                className="w-full h-full absolute inset-0 border-0"
                title="Streamable Video"
            ></iframe>
        ) : (
            /* Overlay (Play Button) */
            <div className="absolute inset-0 bg-black/80 flex flex-col items-center justify-center z-10 backdrop-blur-sm">
                <button 
                    onClick={() => setIsPlaying(true)}
                    className="group relative flex flex-col items-center cursor-pointer"
                >
                    <div className="relative w-32 h-32">
                        {/* Pulse effect */}
                        <div className="absolute inset-0 bg-red-600 rounded-full opacity-20 animate-ping"></div>
                        <div className="absolute inset-0 bg-red-600 rounded-full flex items-center justify-center shadow-[0_0_50px_rgba(220,38,38,0.5)] group-hover:scale-110 group-hover:bg-red-500 transition-all duration-300">
                            <Play className="w-12 h-12 text-white fill-white ml-2" />
                        </div>
                    </div>
                    <span className="mt-8 text-3xl font-black tracking-widest text-white group-hover:text-red-400 transition-colors uppercase drop-shadow-lg">
                        Play ts
                    </span>
                </button>
            </div>
        )}
      </div>
    </div>
  );
};