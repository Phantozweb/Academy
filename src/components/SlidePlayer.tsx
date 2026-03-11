'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { 
  Play, 
  Pause, 
  Maximize2, 
  Volume2,
  RotateCcw,
  Loader2,
  Lock,
  Award,
  ChevronRight,
  Coffee,
  VolumeX,
  FastForward,
  ShieldCheck,
  Key
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { toast } from '@/hooks/use-toast';

const SLIDE_COUNT = 11; 
const SLIDE_BASE_URL = 'https://raw.githubusercontent.com/Phantozweb/focuslinks-assets/main/webinars/Beyond%20the%20Phoropter%3A%20Redefining%20the%20Role%20of%20the%20Modern%20Optometrist/Slideppt';
const AUDIO_BASE_URL = 'https://raw.githubusercontent.com/Phantozweb/focuslinks-assets/main/webinars/Beyond%20the%20Phoropter%3A%20Redefining%20the%20Role%20of%20the%20Modern%20Optometrist/module-1aud';

const getAudioFilename = (index: number) => {
  switch(index) {
    case 1: return 'intro.wav';
    case 2: return 'slide1.wav';
    case 3: return 'slide 2.wav'; 
    case 4: return 'slide 3.wav'; 
    case 5: return 'Slide 4.wav';
    case 6: return 'slide 5.wav'; 
    case 7: return 'slide 6.wav'; 
    case 8: return 'slide 7.wav'; 
    case 9: return 'slide8.wav';
    case 10: return 'slide9.wav';
    case 11: return 'Slide 10.wav'; 
    default: return `slide${index - 1}.wav`;
  }
};

export function SlidePlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(1);
  const [progress, setProgress] = useState(0);
  const [isSlideLoaded, setIsSlideLoaded] = useState(false);
  const [isAudioLoading, setIsAudioLoading] = useState(false);
  const [volume, setVolume] = useState(80);
  const [isMuted, setIsMuted] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const [membershipId, setMembershipId] = useState('');
  
  const [highestSlideReached, setHighestSlideReached] = useState(1);
  const [maxProgressPerSlide, setMaxProgressPerSlide] = useState<number[]>(new Array(SLIDE_COUNT).fill(0));
  
  const playerRef = useRef<HTMLDivElement>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const objectUrlRef = useRef<string | null>(null);

  useEffect(() => {
    if (!audioRef.current) {
      audioRef.current = new Audio();
    }
  }, []);

  const loadAudioFromFetch = useCallback(async (slideIndex: number) => {
    const filename = getAudioFilename(slideIndex);
    const url = `${AUDIO_BASE_URL}/${encodeURIComponent(filename)}`;
    
    setIsAudioLoading(true);
    try {
      const response = await fetch(url);
      if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
      const blob = await response.blob();
      
      if (objectUrlRef.current) {
        URL.revokeObjectURL(objectUrlRef.current);
      }
      
      const localUrl = URL.createObjectURL(blob);
      objectUrlRef.current = localUrl;

      if (audioRef.current) {
        audioRef.current.src = localUrl;
        audioRef.current.load();
        
        await new Promise((resolve) => {
          const handler = () => {
            audioRef.current?.removeEventListener('canplaythrough', handler);
            resolve(true);
          };
          audioRef.current?.addEventListener('canplaythrough', handler);
          setTimeout(resolve, 6000);
        });
      }
    } catch (error) {
      console.warn(`Audio track ${filename} could not be loaded:`, error);
    } finally {
      setIsAudioLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!isUnlocked) return;

    loadAudioFromFetch(currentSlide).then(() => {
      if (isPlaying && audioRef.current && audioRef.current.src) {
        audioRef.current.play().catch(e => console.warn("Auto-play blocked:", e));
      }
    });

    const audio = audioRef.current;
    if (!audio) return;

    const handleEnded = () => {
      if (currentSlide < SLIDE_COUNT) {
        const nextS = currentSlide + 1;
        setCurrentSlide(nextS);
        if (nextS > highestSlideReached) {
          setHighestSlideReached(nextS);
        }
        setProgress(0);
        setIsSlideLoaded(false);
      } else {
        setIsPlaying(false);
        setProgress(100);
      }
    };

    const handleTimeUpdate = () => {
      if (!audio.duration) return;
      const p = (audio.currentTime / audio.duration) * 100;
      setProgress(p);
      
      setMaxProgressPerSlide(prev => {
        const newMax = [...prev];
        if (p > (newMax[currentSlide - 1] || 0)) {
          newMax[currentSlide - 1] = p;
        }
        return newMax;
      });
    };

    audio.addEventListener('ended', handleEnded);
    audio.addEventListener('timeupdate', handleTimeUpdate);

    return () => {
      audio.removeEventListener('ended', handleEnded);
      audio.removeEventListener('timeupdate', handleTimeUpdate);
    };
  }, [currentSlide, loadAudioFromFetch, isPlaying, highestSlideReached, isUnlocked]);

  useEffect(() => {
    if (audioRef.current && !isAudioLoading && isUnlocked) {
      if (isPlaying) {
        audioRef.current.play().catch(() => setIsPlaying(false));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, isAudioLoading, isUnlocked]);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = isMuted ? 0 : volume / 100;
    }
  }, [volume, isMuted]);

  const toggleFullscreen = () => {
    if (!playerRef.current) return;
    if (!document.fullscreenElement) {
      playerRef.current.requestFullscreen();
    } else {
      document.exitFullscreen();
    }
  };

  useEffect(() => {
    const handleFsChange = () => setIsFullscreen(!!document.fullscreenElement);
    document.addEventListener('fullscreenchange', handleFsChange);
    return () => document.removeEventListener('fullscreenchange', handleFsChange);
  }, []);

  const handleRestart = () => {
    setCurrentSlide(1);
    setProgress(0);
    setIsPlaying(true);
    setIsSlideLoaded(false);
    if (audioRef.current) {
      audioRef.current.currentTime = 0;
    }
  };

  const handleSeek = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!audioRef.current || isAudioLoading || !audioRef.current.duration) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const clickedProgress = (x / rect.width) * 100;
    
    const isPastSlide = currentSlide < highestSlideReached;
    const maxAllowed = isPastSlide ? 100 : (maxProgressPerSlide[currentSlide - 1] || 0);

    if (clickedProgress <= maxAllowed) {
      const newTime = (clickedProgress / 100) * audioRef.current.duration;
      audioRef.current.currentTime = newTime;
      setProgress(clickedProgress);
    }
  };

  const handleDevSkip = () => {
    if (currentSlide < SLIDE_COUNT) {
      const nextS = currentSlide + 1;
      setHighestSlideReached(Math.max(highestSlideReached, nextS));
      setCurrentSlide(nextS);
      setProgress(0);
      setIsSlideLoaded(false);
    } else {
      setProgress(100);
    }
  };

  const handleUnlock = (e: React.FormEvent) => {
    e.preventDefault();
    if (membershipId.trim().length >= 4) {
      setIsUnlocked(true);
      setIsPlaying(true);
      setShowLogin(false);
      toast({
        title: "Access Granted",
        description: "Membership verified. Enjoy the masterclass.",
      });
    } else {
      toast({
        variant: "destructive",
        title: "Invalid ID",
        description: "Please enter a valid Focuslinks Membership ID.",
      });
    }
  };

  return (
    <div 
      ref={playerRef}
      className={cn(
        "relative aspect-video w-full bg-slate-950 rounded-[2.5rem] overflow-hidden shadow-2xl group border-4 border-white transition-all duration-500",
        isFullscreen && "rounded-none border-0"
      )}
    >
      {/* Background Image Container */}
      <div className="relative h-full w-full flex items-center justify-center bg-black">
        {(!isSlideLoaded || (isAudioLoading && isPlaying)) && isUnlocked && (
          <div className="absolute inset-0 flex items-center justify-center z-10 bg-slate-950/50 backdrop-blur-sm">
            <Loader2 className="h-12 w-12 text-secondary animate-spin" />
          </div>
        )}
        
        <Image
          src={`${SLIDE_BASE_URL}/${currentSlide}.png`}
          alt={`Masterclass Slide ${currentSlide}`}
          fill
          className={cn(
            "object-contain transition-all duration-700",
            (isSlideLoaded || !isUnlocked) ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
          )}
          onLoadingComplete={() => setIsSlideLoaded(true)}
          priority
        />
      </div>

      {/* Locked / Initial State */}
      {!isUnlocked && (
        <div className="absolute inset-0 bg-black/60 backdrop-blur-[2px] z-[50] flex items-center justify-center">
          {!showLogin ? (
            <Button 
              onClick={() => setShowLogin(true)}
              className="h-24 w-24 rounded-full bg-primary hover:bg-primary/90 shadow-[0_0_50px_rgba(39,110,202,0.6)] group/play transition-all duration-500 hover:scale-110 active:scale-95"
            >
              <Play className="h-10 w-10 fill-white text-white" />
            </Button>
          ) : (
            <div className="bg-white p-8 rounded-[2rem] shadow-2xl w-full max-w-sm mx-4 space-y-6 animate-in fade-in zoom-in duration-300">
              <div className="text-center space-y-2">
                <div className="h-12 w-12 bg-primary/10 rounded-2xl flex items-center justify-center text-primary mx-auto">
                  <Key className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-black text-primary uppercase tracking-tighter">Member Access</h3>
                <p className="text-xs text-muted-foreground font-medium">Please enter your Academy Membership ID to begin</p>
              </div>
              <form onSubmit={handleUnlock} className="space-y-4">
                <Input 
                  placeholder="Membership ID" 
                  value={membershipId}
                  onChange={(e) => setMembershipId(e.target.value)}
                  className="h-12 rounded-xl border-primary/10 text-center font-bold tracking-widest uppercase"
                />
                <Button type="submit" className="w-full h-12 rounded-xl bg-primary font-black uppercase tracking-widest shadow-lg shadow-primary/20">
                  Verify & Begin
                </Button>
                <Button 
                  type="button" 
                  variant="ghost" 
                  onClick={() => setShowLogin(false)} 
                  className="w-full text-[10px] font-black uppercase text-muted-foreground tracking-widest"
                >
                  Cancel
                </Button>
              </form>
            </div>
          )}
        </div>
      )}

      {/* Control Overlay - Only visible when unlocked */}
      {isUnlocked && (
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-between p-8">
          <div className="flex justify-between items-start">
            <div className="flex items-center gap-3">
              <Badge className="bg-secondary text-secondary-foreground font-black tracking-widest text-[11px] px-4 py-1 rounded-full shadow-lg">
                MODULE 1
              </Badge>
              <span className="text-white/60 text-[10px] font-black tracking-[0.2em] uppercase backdrop-blur-md px-3 py-1 border border-white/10 rounded-full">
                Identity Masterclass
              </span>
            </div>
            <div className="flex gap-4">
              <Button 
                size="sm" 
                variant="outline" 
                className="text-white/40 border-white/10 hover:bg-white/10 hover:text-white h-8 text-[10px] font-black uppercase tracking-widest rounded-full"
                onClick={handleDevSkip}
              >
                <FastForward className="h-3 w-3 mr-2" />
                Dev Skip
              </Button>
              <Button 
                size="icon" 
                variant="ghost" 
                className="text-white/80 hover:text-white hover:bg-white/10 rounded-full"
                onClick={toggleFullscreen}
              >
                <Maximize2 className="h-5 w-5" />
              </Button>
            </div>
          </div>

          <div className="space-y-6">
            <div 
              className="relative group/progress cursor-pointer h-4 flex items-center"
              onClick={handleSeek}
            >
              <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden relative">
                <div 
                  className="absolute top-0 left-0 h-full bg-secondary shadow-[0_0_15px_rgba(74,209,209,0.6)] transition-all duration-300 rounded-full" 
                  style={{ width: `${progress}%` }} 
                />
                <div 
                  className="absolute top-0 left-0 h-full bg-white/20 transition-all duration-300 rounded-full" 
                  style={{ width: `${maxProgressPerSlide[currentSlide - 1] || 0}%` }} 
                />
              </div>
            </div>
            
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-8">
                <Button 
                  size="icon" 
                  variant="ghost" 
                  className="text-white hover:text-secondary h-14 w-14 bg-white/5 hover:bg-white/10 rounded-full border border-white/10 transition-all" 
                  onClick={() => setIsPlaying(!isPlaying)}
                >
                  {isAudioLoading && isPlaying ? <Loader2 className="h-6 w-6 animate-spin" /> : isPlaying ? <Pause className="h-7 w-7 fill-current" /> : <Play className="h-7 w-7 fill-current ml-1" />}
                </Button>
                
                <div className="text-white text-xs font-black font-mono tracking-widest bg-white/10 px-5 py-2 rounded-xl border border-white/10 uppercase">
                  Slide {String(currentSlide).padStart(2, '0')} <span className="text-white/30 mx-2">/</span> {String(SLIDE_COUNT).padStart(2, '0')}
                </div>
                
                <div className="hidden md:flex items-center gap-4 bg-white/5 px-4 py-2 rounded-full border border-white/5">
                  <Button size="icon" variant="ghost" className="h-6 w-6 text-white/60 hover:text-white p-0" onClick={() => setIsMuted(!isMuted)}>
                    {isMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
                  </Button>
                  <div className="w-32 h-1.5 bg-white/10 rounded-full relative group/vol cursor-pointer" onClick={(e) => {
                    const rect = e.currentTarget.getBoundingClientRect();
                    const x = e.clientX - rect.left;
                    setVolume(Math.round((x / rect.width) * 100));
                    setIsMuted(false);
                  }}>
                    <div className="h-full bg-secondary rounded-full" style={{ width: `${volume}%` }} />
                  </div>
                </div>
              </div>

              <Button 
                size="sm" 
                variant="ghost" 
                className="text-white/60 hover:text-white text-[11px] font-black uppercase tracking-widest gap-2 bg-white/5 hover:bg-white/10 px-4 py-2 rounded-full" 
                onClick={handleRestart}
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Restart
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Completion Screen */}
      {currentSlide === SLIDE_COUNT && progress >= 99 && isUnlocked && (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-primary z-[70] text-white p-12 text-center animate-in fade-in zoom-in duration-700">
           <div className="h-24 w-24 bg-secondary rounded-full flex items-center justify-center mb-10 shadow-[0_0_50px_rgba(74,209,209,0.5)]">
              <Award className="h-12 w-12 text-white" />
           </div>
           
           <div className="space-y-4 mb-12">
             <Badge className="bg-white/10 text-white font-black uppercase tracking-widest text-[10px] px-4 py-1">
               Module 1 Complete
             </Badge>
             <h3 className="text-4xl md:text-5xl font-black uppercase tracking-tight">Identity Mastered</h3>
           </div>
           
           <div className="bg-white/10 backdrop-blur-md rounded-[2rem] p-8 mb-12 border border-white/20 flex flex-col items-center gap-6 max-w-lg">
              <div className="flex items-center gap-4 text-secondary font-black uppercase tracking-[0.3em] text-sm">
                <Coffee className="h-6 w-6" /> 5-Minute Transition Break
              </div>
              <p className="text-blue-50 text-sm leading-relaxed font-medium">
                Professional evolution requires reflection. Please take 5 minutes to reflect on your current visibility strategy before proceeding to Module 2.
              </p>
           </div>

           <div className="flex flex-col sm:flex-row gap-6">
             <Button className="bg-secondary text-secondary-foreground font-black uppercase tracking-widest rounded-full px-12 h-16 text-sm shadow-2xl shadow-secondary/30 hover:scale-105 active:scale-95 transition-all">
               Proceed to Module 2 <ChevronRight className="ml-2 h-5 w-5" />
             </Button>
             <Button onClick={handleRestart} variant="outline" className="text-white border-white/30 hover:bg-white/10 font-black uppercase tracking-widest rounded-full px-10 h-16 text-sm">
               Review Module 1
             </Button>
           </div>
        </div>
      )}
    </div>
  );
}
