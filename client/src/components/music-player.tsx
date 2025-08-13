import { useState, useRef, useEffect } from "react";
import { Play, Pause, Volume2, VolumeX } from "lucide-react";

export function MusicPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolume] = useState(0.3);
  
  // Using Web Audio API to create ambient sounds
  const audioContextRef = useRef<AudioContext | null>(null);
  const oscillatorRef = useRef<OscillatorNode | null>(null);
  const gainNodeRef = useRef<GainNode | null>(null);

  useEffect(() => {
    // Initialize Web Audio API
    if (!audioContextRef.current) {
      audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
    }
    
    return () => {
      if (oscillatorRef.current) {
        oscillatorRef.current.stop();
      }
    };
  }, []);

  const createAmbientSound = () => {
    if (!audioContextRef.current) return;

    const audioContext = audioContextRef.current;
    
    // Create multiple oscillators for a rich ambient sound
    const oscillator1 = audioContext.createOscillator();
    const oscillator2 = audioContext.createOscillator();
    const oscillator3 = audioContext.createOscillator();
    
    const gainNode = audioContext.createGain();
    
    // Set up frequencies for ambient pad-like sound
    oscillator1.frequency.setValueAtTime(110, audioContext.currentTime); // Low A
    oscillator2.frequency.setValueAtTime(165, audioContext.currentTime); // E
    oscillator3.frequency.setValueAtTime(220, audioContext.currentTime); // A
    
    // Use sine waves for smooth ambient sound
    oscillator1.type = 'sine';
    oscillator2.type = 'sine';
    oscillator3.type = 'sine';
    
    // Set volume
    gainNode.gain.setValueAtTime(volume * 0.1, audioContext.currentTime);
    
    // Connect oscillators to gain node and then to destination
    oscillator1.connect(gainNode);
    oscillator2.connect(gainNode);
    oscillator3.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    // Start oscillators
    oscillator1.start();
    oscillator2.start();
    oscillator3.start();
    
    // Store references
    oscillatorRef.current = oscillator1;
    gainNodeRef.current = gainNode;
  };

  const stopAmbientSound = () => {
    if (oscillatorRef.current) {
      oscillatorRef.current.stop();
      oscillatorRef.current = null;
    }
    if (gainNodeRef.current) {
      gainNodeRef.current = null;
    }
  };

  const togglePlay = () => {
    if (isPlaying) {
      stopAmbientSound();
    } else {
      createAmbientSound();
    }
    setIsPlaying(!isPlaying);
  };

  const toggleMute = () => {
    if (gainNodeRef.current) {
      if (isMuted) {
        gainNodeRef.current.gain.setValueAtTime(volume * 0.1, audioContextRef.current!.currentTime);
      } else {
        gainNodeRef.current.gain.setValueAtTime(0, audioContextRef.current!.currentTime);
      }
      setIsMuted(!isMuted);
    }
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newVolume = parseFloat(e.target.value);
    setVolume(newVolume);
    if (gainNodeRef.current) {
      gainNodeRef.current.gain.setValueAtTime(newVolume * 0.1, audioContextRef.current!.currentTime);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 glass-effect rounded-lg p-4 backdrop-blur-md border border-white/20">
      <div className="flex items-center space-x-3">
        <button
          onClick={togglePlay}
          className="flex items-center justify-center w-10 h-10 rounded-full bg-cyan-500/20 hover:bg-cyan-500/30 transition-colors"
          title={isPlaying ? "Pause ambient music" : "Play ambient music"}
        >
          {isPlaying ? (
            <Pause className="w-5 h-5 text-cyan-400" />
          ) : (
            <Play className="w-5 h-5 text-cyan-400 ml-0.5" />
          )}
        </button>

        <button
          onClick={toggleMute}
          className="flex items-center justify-center w-8 h-8 rounded-full hover:bg-white/10 transition-colors"
          title={isMuted ? "Unmute" : "Mute"}
        >
          {isMuted ? (
            <VolumeX className="w-4 h-4 text-gray-400" />
          ) : (
            <Volume2 className="w-4 h-4 text-white" />
          )}
        </button>

        <div className="flex items-center space-x-2">
          <input
            type="range"
            min="0"
            max="1"
            step="0.1"
            value={volume}
            onChange={handleVolumeChange}
            className="w-16 h-1 bg-gray-600 rounded-lg appearance-none cursor-pointer slider"
            title="Volume"
          />
        </div>
      </div>

      <div className="mt-2 text-xs text-gray-400 text-center">
        Ambient Synth
      </div>
    </div>
  );
}