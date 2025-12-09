import React, { useEffect, useRef, useState } from 'react';

export const BackgroundVideo: React.FC = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const animationFrameRef = useRef<number | null>(null);

  // We use a high-quality tech/network background video
  // If the user provided a local file, they can replace this URL with the local path or import.
  const VIDEO_URL = "https://assets.mixkit.co/videos/preview/mixkit-circuit-board-technology-2213-large.mp4";

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const handleScroll = () => {
      // Calculate scroll percentage
      const totalHeight = document.body.scrollHeight - window.innerHeight;
      const scrollPosition = window.scrollY;
      const scrollPercentage = Math.max(0, Math.min(1, scrollPosition / totalHeight));

      if (video.duration) {
        // Smooth scrubbing: targetTime based on scroll
        const targetTime = video.duration * scrollPercentage;
        
        // Simple lerp for smoothness could go here, but setting currentTime directly
        // is often more responsive for "scroll-scrubbing" effects if the codec allows keyframes.
        // For smoother visual, we can just set it.
        if (Math.abs(video.currentTime - targetTime) > 0.05) {
             video.currentTime = targetTime;
        }
      }
    };

    // Use requestAnimationFrame for performance
    const onScroll = () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
      animationFrameRef.current = requestAnimationFrame(handleScroll);
    };

    window.addEventListener('scroll', onScroll);
    
    // Initial setup
    video.addEventListener('loadedmetadata', () => {
      setIsLoaded(true);
      handleScroll();
    });

    return () => {
      window.removeEventListener('scroll', onScroll);
      if (animationFrameRef.current) cancelAnimationFrame(animationFrameRef.current);
    };
  }, []);

  return (
    <div className="fixed inset-0 w-full h-full z-[-1] overflow-hidden bg-black">
      <div className={`absolute inset-0 bg-black/60 z-10 transition-opacity duration-1000 ${isLoaded ? 'opacity-60' : 'opacity-100'}`} />
      <video
        ref={videoRef}
        className="w-full h-full object-cover opacity-80"
        src={VIDEO_URL}
        playsInline
        muted
        preload="auto"
      />
      {/* Grid overlay for sci-fi effect */}
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 z-10 pointer-events-none"></div>
      <div className="absolute inset-0 z-10 pointer-events-none" 
           style={{
             backgroundImage: 'linear-gradient(rgba(6, 182, 212, 0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(6, 182, 212, 0.05) 1px, transparent 1px)',
             backgroundSize: '40px 40px'
           }}
      />
    </div>
  );
};