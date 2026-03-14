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
  RotateCcw,
  Loader2,
  ChevronLeft,
  ChevronRight,
  Award,
  Key,
  Lock,
  CheckCircle2,
  ArrowRight
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { toast } from '@/hooks/use-toast';

const SLIDE_COUNT = 41; 
const SLIDE_BASE_URL = 'https://raw.githubusercontent.com/Phantozweb/focuslinks-assets/main/webinars/Beyond%20the%20Phoropter%3A%20Redefining%20the%20Role%20of%20the%20Modern%20Optometrist/Slideppt';
const M1_AUDIO_BASE_URL = 'https://raw.githubusercontent.com/Phantozweb/focuslinks-assets/main/webinars/Beyond%20the%20Phoropter%3A%20Redefining%20the%20Role%20of%20the%20Modern%20Optometrist/module-1aud';
const COMMON_AUDIO_BASE_URL = 'https://raw.githubusercontent.com/Phantozweb/focuslinks-assets/main/webinars/Beyond%20the%20Phoropter%3A%20Redefining%20the%20Role%20of%20the%20Modern%20Optometrist/m2';

const MODULES = [
  { id: 1, start: 1, end: 11, title: "The Identity Crisis Behind the Phoropter" },
  { id: 2, start: 12, end: 21, title: "The Invisible Profession Problem" },
  { id: 3, start: 22, end: 31, title: "Building Professional Authority" },
  { id: 4, start: 32, end: 41, title: "Visibility Strategy for Optometrists" }
];

const getAudioConfig = (index: number) => {
  if (index <= 11) {
    let filename = '';
    switch(index) {
      case 1: filename = 'intro.wav'; break;
      case 2: filename = 'slide1.wav'; break;
      case 3: filename = 'slide 2.wav'; break; 
      case 4: filename = 'slide 3.wav'; break; 
      case 5: filename = 'Slide 4.wav'; break;
      case 6: filename = 'slide 5.wav'; break; 
      case 7: filename = 'slide 6.wav'; break; 
      case 8: filename = 'slide 7.wav'; break; 
      case 9: filename = 'slide8.wav'; break;
      case 10: filename = 'slide9.wav'; break;
      case 11: filename = 'Slide 10.wav'; break;
    }
    return { baseUrl: M1_AUDIO_BASE_URL, filename };
  }
  
  if (index >= 12 && index <= 21) {
    const trackNum = index - 11;
    return { baseUrl: COMMON_AUDIO_BASE_URL, filename: `m2-${trackNum}.wav` };
  }

  if (index >= 22 && index <= 31) {
    const trackNum = index - 21;
    return { baseUrl: COMMON_AUDIO_BASE_URL, filename: `m3-${trackNum}.wav` };
  }

  if (index >= 32 && index <= 41) {
    const trackNum = index - 31;
    return { baseUrl: COMMON_AUDIO_BASE_URL, filename: `m4-${trackNum}.wav` };
  }

  return null;
};

interface SlidePlayerProps {
  courseId?: string;
}

export function SlidePlayer({ courseId = 'course-1' }: SlidePlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(1);
  const [progress, setProgress] = useState(0);
  const [isSlideLoaded, setIsSlideLoaded] = useState(false);
  const [isAudioLoading, setIsAudioLoading] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const [membershipId, setMembershipId] = useState('');
  const [showModuleBreak, setShowModuleBreak] = useState(false);
  
  const playerRef = useRef<HTMLDivElement>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const cacheRef = useRef<Map<number, string>>(new Map());

  // Initialize Audio
  useEffect(() => {
    if (!audioRef.current) {
      audioRef.current = new Audio();
      audioRef.current.preload = "auto";
    }
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.src = "";
      }
      cacheRef.current.forEach(url => URL.revokeObjectURL(url));
    };
  }, []);

  const currentModule = MODULES.find(m => currentSlide >= m.start && currentSlide <= m.end) || MODULES[0];

  const updateProgress = useCallback((moduleId: number) => {
    const key = `academy-progress-${courseId}`;
    const progressData = JSON.parse(localStorage.getItem(key) || '{"unlocked": [1]}');
    if (!progressData.unlocked.includes(moduleId)) {
      progressData.unlocked.push(moduleId);
      localStorage.setItem(key, JSON.stringify(progressData));
      window.dispatchEvent(new Event('academy-progress-update'));
    }
  }, [courseId]);

  // Fast Audio Loading with Pre-fetching
  const loadAudio = useCallback(async (slideIndex: number, isPreload = false) => {
    if (cacheRef.current.has(slideIndex)) {
      if (!isPreload && audioRef.current) {
        audioRef.current.src = cacheRef.current.get(slideIndex)!;
      }
      return;
    }

    const config = getAudioConfig(slideIndex);
    if (!config) return;

    const url = `${config.baseUrl}/${encodeURIComponent(config.filename)}`;
    
    try {
      const response = await fetch(url);
      if (!response.ok) throw new Error();
      const blob = await response.blob();
      const localUrl = URL.createObjectURL(blob);
      cacheRef.current.set(slideIndex, localUrl);

      if (!isPreload && audioRef.current) {
        audioRef.current.src = localUrl;
        audioRef.current.load();
      }
    } catch (e) {
      console.warn(`Audio skipped for ${slideIndex}`);
    }
  }, []);

  // Preload Next Assets
  useEffect(() => {
    if (!isUnlocked || showModuleBreak) return;

    const nextSlide = currentSlide + 1;
    if (nextSlide <= SLIDE_COUNT) {
      loadAudio(nextSlide, true);
      const img = new window.Image();
      img.src = `${SLIDE_BASE_URL}/${nextSlide}.png`;
    }
  }, [currentSlide, isUnlocked, showModuleBreak, loadAudio]);

  // Main Audio Control Effect
  useEffect(() => {
    if (!isUnlocked || showModuleBreak) return;
    
    setIsAudioLoading(!cacheRef.current.has(currentSlide));
    
    loadAudio(currentSlide).then(() => {
      setIsAudioLoading(false);
      if (isPlaying && audioRef.current) {
        audioRef.current.play().catch(() => setIsPlaying(false));
      }
    });

    const audio = audioRef.current;
    if (!audio) return;

    const handleEnded = () => handleNext();
    const handleTimeUpdate = () => {
      if (audio.duration) setProgress((audio.currentTime / audio.duration) * 100);
    };

    audio.addEventListener('ended', handleEnded);
    audio.addEventListener('timeupdate', handleTimeUpdate);
    return () => {
      audio.removeEventListener('ended', handleEnded);
      audio.removeEventListener('timeupdate', handleTimeUpdate);
    };
  }, [currentSlide, isUnlocked, showModuleBreak, isPlaying, loadAudio]);

  // Play/Pause State Sync
  useEffect(() => {
    if (audioRef.current && isUnlocked && !showModuleBreak && !isAudioLoading) {
      if (isPlaying) {
        audioRef.current.play().catch(() => setIsPlaying(false));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, isUnlocked, showModuleBreak, isAudioLoading]);

  const handleNext = () => {
    if (currentSlide === currentModule.end && currentSlide < SLIDE_COUNT) {
      setIsPlaying(false);
      setShowModuleBreak(true);
      // Unlock next module in progress
      updateProgress(currentModule.id + 1);
      return;
    }

    if (currentSlide < SLIDE_COUNT) {
      setCurrentSlide(prev => prev + 1);
      setProgress(0);
      setIsSlideLoaded(false);
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.currentTime = 0;
      }
    } else {
      setIsPlaying(false);
      setProgress(100);
      toast({ title: "Masterclass Complete", description: "All modules finished!" });
    }
  };

  const handlePrev = () => {
    if (currentSlide > 1) {
      setCurrentSlide(prev => prev - 1);
      setProgress(0);
      setIsSlideLoaded(false);
      setShowModuleBreak(false);
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.currentTime = 0;
      }
    }
  };

  const handleContinue = () => {
    setShowModuleBreak(false);
    setCurrentSlide(prev => prev + 1);
    setIsPlaying(true);
    setIsSlideLoaded(false);
    setProgress(0);
  };

  const handleRestart = () => {
    setCurrentSlide(1);
    setProgress(0);
    setIsPlaying(true);
    setIsSlideLoaded(false);
    setShowModuleBreak(false);
  };

  const handleUnlock = (e: React.FormEvent) => {
    e.preventDefault();
    if (membershipId.trim().length >= 4) {
      setIsUnlocked(true);
      setIsPlaying(true);
      setShowLogin(false);
      toast({ title: "Access Granted", description: "Course unlocked." });
    } else {
      toast({ variant: "destructive", title: "Invalid ID" });
    }
  };

  return (
    <div ref={playerRef} className={cn("relative aspect-video w-full bg-slate-950 rounded-[2.5rem] overflow-hidden shadow-2xl group border-4 border-white", isFullscreen && "rounded-none border-0")}>
      <div className="relative h-full w-full flex items-center justify-center bg-black">
        {(!isSlideLoaded || (isAudioLoading && isPlaying)) && isUnlocked && !showModuleBreak && (
          <div className="absolute inset-0 flex items-center justify-center z-10 bg-slate-950/50 backdrop-blur-sm">
            <Loader2 className="h-10 w-10 text-secondary animate-spin" />
          </div>
        )}
        <Image 
          src={`${SLIDE_BASE_URL}/${currentSlide}.png`} 
          alt={`Slide ${currentSlide}`} 
          fill 
          className={cn("object-contain transition-opacity duration-300", isSlideLoaded ? 'opacity-100' : 'opacity-0')} 
          onLoadingComplete={() => setIsSlideLoaded(true)} 
          priority 
        />
      </div>

      {!isUnlocked && (
        <div className="absolute inset-0 bg-black/80 backdrop-blur-sm z-[50] flex items-center justify-center">
          {!showLogin ? (
            <Button onClick={() => setShowLogin(true)} className="h-20 w-20 md:h-28 md:w-28 rounded-full bg-primary hover:bg-primary/90 shadow-[0_0_60px_rgba(39,110,202,0.8)] transition-all hover:scale-110">
              <Play className="h-8 w-8 md:h-12 md:w-12 fill-white text-white" />
            </Button>
          ) : (
            <div className="bg-white p-8 rounded-[2rem] shadow-2xl w-full max-w-sm mx-4 space-y-6">
              <div className="text-center space-y-2">
                <div className="h-12 w-12 bg-primary/10 rounded-2xl flex items-center justify-center text-primary mx-auto">
                  <Key className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-black text-primary uppercase tracking-tighter">Identity Verified</h3>
                <p className="text-xs text-muted-foreground font-medium">Enter Academy ID to begin learning</p>
              </div>
              <form onSubmit={handleUnlock} className="space-y-4">
                <Input placeholder="Academy ID" value={membershipId} onChange={(e) => setMembershipId(e.target.value)} className="h-12 rounded-xl border-primary/10 text-center font-bold" />
                <Button type="submit" className="w-full h-12 rounded-xl bg-primary font-black uppercase tracking-widest">Access Modules</Button>
                <Button type="button" variant="ghost" onClick={() => setShowLogin(false)} className="w-full text-[10px] font-black uppercase text-muted-foreground">Cancel</Button>
              </form>
            </div>
          )}
        </div>
      )}

      {showModuleBreak && isUnlocked && (
        <div className="absolute inset-0 bg-slate-900/95 backdrop-blur-md z-[45] flex items-center justify-center p-6">
          <div className="max-w-md w-full text-center space-y-4">
            <div className="space-y-3">
              <div className="h-12 w-12 bg-secondary/20 rounded-full flex items-center justify-center mx-auto text-secondary border border-secondary/30">
                <CheckCircle2 className="h-6 w-6" />
              </div>
              <div className="space-y-1">
                <Badge variant="outline" className="text-secondary border-secondary/30 uppercase tracking-[0.2em] text-[10px] font-black">Module Complete</Badge>
                <h2 className="text-xl md:text-2xl font-black text-white uppercase tracking-tighter leading-tight italic">
                  Level Complete. <br /> <span className="text-secondary">Unlock Next Phase?</span>
                </h2>
              </div>
            </div>

            <div className="p-4 rounded-[1.5rem] bg-white/5 border border-white/10 text-left space-y-1">
              <div className="flex items-center gap-2">
                <div className="h-5 w-5 bg-primary rounded flex items-center justify-center text-white text-[8px] font-black italic">NEXT</div>
                <span className="text-[10px] font-black uppercase tracking-widest text-blue-200/60">Coming Up</span>
              </div>
              <h3 className="text-sm md:text-base font-black text-white uppercase tracking-tight truncate">
                {MODULES[currentModule.id]?.title || "Course Final"}
              </h3>
            </div>

            <Button onClick={handleContinue} className="w-full h-12 bg-secondary text-secondary-foreground rounded-2xl text-sm font-black uppercase tracking-widest shadow-xl">
              Next Module <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </div>
      )}

      {isUnlocked && !showModuleBreak && (
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-4 md:p-8">
          <div className="flex justify-between items-start">
            <div className="flex flex-col gap-1">
              <div className="flex gap-2">
                <Badge className="bg-secondary text-secondary-foreground font-black tracking-widest text-[9px] px-3 py-0.5 rounded-full">MOD {currentModule.id}</Badge>
                <Badge variant="outline" className="border-white/20 text-white/60 font-black tracking-widest text-[9px] px-3 py-0.5 rounded-full">4K STREAM</Badge>
              </div>
            </div>
            <Button size="icon" variant="ghost" className="text-white/80 h-8 w-8" onClick={() => { if (!playerRef.current) return; document.fullscreenElement ? document.exitFullscreen() : playerRef.current.requestFullscreen(); }}>
              <Maximize2 className="h-4 w-4" />
            </Button>
          </div>
          
          <div className="space-y-4">
            <div className="w-full h-1 bg-white/10 rounded-full relative overflow-hidden">
              <div className="absolute top-0 left-0 h-full bg-secondary transition-all duration-300" style={{ width: `${progress}%` }} />
            </div>
            
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <Button size="icon" variant="ghost" className="text-white h-10 w-10 bg-white/5 rounded-full" onClick={handlePrev} disabled={currentSlide === 1}>
                  <ChevronLeft className="h-5 w-5" />
                </Button>
                <Button size="icon" variant="ghost" className="text-white h-12 w-12 bg-white/10 rounded-full hover:scale-105" onClick={() => setIsPlaying(!isPlaying)}>
                  {isPlaying ? <Pause className="h-6 w-6 fill-current" /> : <Play className="h-6 w-6 fill-current ml-1" />}
                </Button>
                <Button size="icon" variant="ghost" className="text-white h-10 w-10 bg-white/5 rounded-full" onClick={handleNext} disabled={currentSlide === SLIDE_COUNT}>
                  <ChevronRight className="h-5 w-5" />
                </Button>
              </div>
              
              <div className="flex items-center gap-4">
                <div className="text-white text-[10px] font-black bg-white/10 px-4 py-2 rounded-xl uppercase tracking-widest italic">Slide {currentSlide} / {SLIDE_COUNT}</div>
                <Button variant="ghost" className="text-white/60 text-[10px] font-black uppercase hover:text-white hidden sm:flex" onClick={handleRestart}>
                  <RotateCcw className="h-3 w-3 mr-2" /> Restart
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}