import React, { useEffect, useRef, useState } from 'react';
import { MUSIC_TRACKS } from '../constants';

interface MusicPlayerProps {
  currentTrackIndex: number;
  setCurrentTrackIndex: (index: number) => void;
  isPlaying: boolean;
  setIsPlaying: (playing: boolean) => void;
}

export function MusicPlayer({
  currentTrackIndex,
  setCurrentTrackIndex,
  isPlaying,
  setIsPlaying,
}: MusicPlayerProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [volume, setVolume] = useState(0.5);
  const [isMuted, setIsMuted] = useState(false);

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch((e) => {
          console.error("AUDIO_FAULT", e);
          setIsPlaying(false);
        });
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentTrackIndex, setIsPlaying]);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = isMuted ? 0 : volume;
    }
  }, [volume, isMuted]);

  const handleNext = () => {
    setCurrentTrackIndex((currentTrackIndex + 1) % MUSIC_TRACKS.length);
    setIsPlaying(true);
  };

  const handlePrev = () => {
    setCurrentTrackIndex((currentTrackIndex - 1 + MUSIC_TRACKS.length) % MUSIC_TRACKS.length);
    setIsPlaying(true);
  };

  const track = MUSIC_TRACKS[currentTrackIndex];

  return (
    <div className="w-full max-w-5xl mx-auto jarring-box p-4 sm:p-6 flex flex-col sm:flex-row items-center gap-6 justify-between">
      <audio
        ref={audioRef}
        src={track.url}
        onEnded={handleNext}
      />
      
      <div className="flex items-center space-x-4 w-full sm:w-auto overflow-hidden">
        <div className="truncate flex flex-col gap-3">
          <div className="text-[10px] text-[#f0f] pixel-font uppercase">AUDIO_OVERRIDE_ACTIVE</div>
          <div className="text-xs sm:text-sm pixel-font truncate text-[#0ff]">{track.title}</div>
          <div className="text-[8px] sm:text-[10px] text-white pixel-font uppercase">{isPlaying ? 'TRANSMITTING...' : 'HALTED'}</div>
        </div>
      </div>

      <div className="flex items-center justify-center space-x-4 sm:space-x-8">
        <button
          onClick={handlePrev}
          className="jarring-btn px-3 py-2 text-[10px] sm:text-xs flex items-center justify-center"
          aria-label="Previous track"
        >
          {'<<'}
        </button>
        
        <button
          onClick={() => setIsPlaying(!isPlaying)}
          className="jarring-btn-magenta px-4 py-3 text-[10px] sm:text-sm flex items-center justify-center"
          aria-label={isPlaying ? 'Pause' : 'Play'}
        >
          {isPlaying ? 'PAUSE' : 'PLAY'}
        </button>
        
        <button
          onClick={handleNext}
          className="jarring-btn px-3 py-2 text-[10px] sm:text-xs flex items-center justify-center"
          aria-label="Next track"
        >
          {'>>'}
        </button>
      </div>

      <div className="w-full sm:w-64 flex flex-row items-center gap-4 mt-2 sm:mt-0">
        <button onClick={() => setIsMuted(!isMuted)} className="text-[#0ff] hover:text-[#f0f] transition-colors pixel-font text-[10px] bg-transparent border-none cursor-pointer">
          {isMuted || volume === 0 ? 'VOL:00' : 'VOL:'+Math.floor(volume*100).toString().padStart(2, '0')}
        </button>
        <div className="w-full h-4 bg-black border-2 border-[#0ff] relative flex items-center">
          <input
            type="range"
            min="0"
            max="1"
            step="0.01"
            value={volume}
            onChange={(e) => setVolume(parseFloat(e.target.value))}
            className="absolute inset-0 opacity-0 cursor-pointer w-full h-full z-10"
          />
          <div 
            className="h-full bg-[#f0f] transition-all duration-75" 
            style={{ width: `${(isMuted ? 0 : volume) * 100}%` }}
          />
        </div>
      </div>
    </div>
  );
}
