import React, { useState } from 'react';
import { MusicPlayer } from './components/MusicPlayer';
import { SnakeGame } from './components/SnakeGame';

export default function App() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <div className="min-h-screen relative flex flex-col bg-black text-white selection:bg-[#f0f] selection:text-black">
      <div className="scanline"></div>
      <div className="static-noise"></div>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col items-center justify-center p-4 sm:p-8 relative z-10 w-full max-w-[1024px] mx-auto space-y-2">
        <header className="flex flex-col items-center justify-center w-full h-24 mb-4">
          <h1 className="text-3xl sm:text-5xl glitch pixel-font" data-text="SYSTEM_FAILURE">SYSTEM_FAILURE</h1>
          <div className="mt-6 flex items-center space-x-6 text-[10px] sm:text-xs uppercase pixel-font text-[#0ff]">
            <span>STATUS: COMPROMISED</span>
            <span className="text-[#f0f] animate-pulse">BREACH DETECTED</span>
          </div>
        </header>

        <div className="w-full flex flex-row items-center justify-center gap-6 mt-4 pb-32">
          <SnakeGame />
        </div>
      </main>

      <div className="w-full fixed bottom-0 left-0 z-20 px-2 sm:px-4 pb-4">
        <MusicPlayer
          currentTrackIndex={currentTrackIndex}
          setCurrentTrackIndex={setCurrentTrackIndex}
          isPlaying={isPlaying}
          setIsPlaying={setIsPlaying}
        />
      </div>
    </div>
  );
}
