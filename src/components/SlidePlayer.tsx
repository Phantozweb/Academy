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
  ArrowRight,
  Volume2,
  VolumeX,
  ShieldCheck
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
  const [isMuted, setIsMuted] = useState(false);
  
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
        audioRef.current.play().catch((e) => {
          console.warn("Autoplay blocked or failed:", e);
          setIsPlaying(false);
        });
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

  // Mute State Sync
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.muted = isMuted;
    }
  }, [isMuted]);

  const handleNext = () => {
    if (currentSlide === currentModule.end && currentSlide < SLIDE_COUNT) {
      setIsPlaying(false);
      setShowModuleBreak(true);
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
      if (audioRef.current) {
        audioRef.current.load();
      }
      setIsUnlocked(true);
      setIsPlaying(true);
      setShowLogin(false);
      toast({ title: "Founding Access Verified", description: "Strategic Masterclass unlocked." });
    } else {
      toast({ variant: "destructive", title: "Invalid Intake ID" });
    }
  };

  const toggleFullscreen = () => {
    if (!playerRef.current) return;
    if (document.fullscreenElement) {
      document.exitFullscreen();
      setIsFullscreen(false);
    } else {
      playerRef.current.requestFullscreen().then(() => setIsFullscreen(true));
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
      {/* Background / Slide Display */}
      <div className="relative h-full w-full flex items-center justify-center bg-black">
        {(!isSlideLoaded || (isAudioLoading && isPlaying)) && isUnlocked && !showModuleBreak && (
          <div className="absolute inset-0 flex items-center justify-center z-10 bg-slate-950/60 backdrop-blur-sm">
            <Loader2 className="h-10 w-10 text-secondary animate-spin" />
          </div>
        )}
        <Image 
          src={`${SLIDE_BASE_URL}/${currentSlide}.png`} 
          alt={`Focuslinks Slide ${currentSlide}`} 
          fill 
          className={cn("object-contain transition-opacity duration-500", isSlideLoaded ? 'opacity-100' : 'opacity-0')} 
          onLoadingComplete={() => setIsSlideLoaded(true)} 
          priority 
        />
      </div>

      {/* Lock / Login Overlay - SOLID UI */}
      {!isUnlocked && (
        <div className="absolute inset-0 bg-slate-950 z-[60] flex items-center justify-center p-4">
          {!showLogin ? (
            <div className="text-center space-y-8 animate-in fade-in zoom-in duration-500">
              <div 
                className="h-24 w-24 md:h-32 md:w-32 bg-primary text-white rounded-full flex items-center justify-center mx-auto shadow-[0_0_40px_rgba(39,110,202,0.6)] border-4 border-white cursor-pointer hover:scale-110 transition-transform" 
                onClick={() => setShowLogin(true)}
              >
                <Play className="h-10 w-10 md:h-14 md:w-14 fill-current translate-x-1" />
              </div>
              <div className="space-y-4">
                <Badge className="bg-secondary text-secondary-foreground uppercase tracking-[0.3em] text-[10px] md:text-xs font-black px-5 py-1.5 rounded-full border-none shadow-xl">
                  FOUNDING ACCESS
                </Badge>
                <div className="space-y-2">
                  <h2 className="text-3xl md:text-5xl font-black text-white uppercase tracking-tighter leading-none italic">
                    Academy <span className="text-secondary">Strategic Masterclass</span>
                  </h2>
                  <p className="text-blue-100/60 text-xs md:text-base font-black uppercase tracking-widest max-w-xl mx-auto leading-relaxed">
                    Reclaim your clinical identity. <span className="text-secondary">Build professional authority.</span> <br className="hidden md:block" /> Master professional visibility. All in one hour.
                  </p>
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-white p-8 md:p-12 rounded-[2.5rem] shadow-2xl w-full max-w-sm mx-4 space-y-8 animate-in slide-in-from-bottom-10 duration-500">
              <div className="text-center space-y-4">
                <div className="h-14 w-14 bg-primary rounded-2xl flex items-center justify-center text-white mx-auto shadow-lg">
                  <Key className="h-7 w-7" />
                </div>
                <div className="space-y-1">
                  <h3 className="text-2xl font-black text-primary uppercase tracking-tighter italic">Founding Intake</h3>
                  <p className="text-[10px] text-muted-foreground font-black uppercase tracking-widest">Verify Your Exclusive Access ID</p>
                </div>
              </div>
              <form onSubmit={handleUnlock} className="space-y-4">
                <Input 
                  placeholder="Verification ID" 
                  autoFocus
                  value={membershipId} 
                  onChange={(e) => setMembershipId(e.target.value)} 
                  className="h-14 rounded-2xl border-2 border-primary/10 text-center font-black text-lg bg-slate-50 focus:border-primary focus:bg-white transition-all" 
                />
                <Button type="submit" className="w-full h-14 rounded-2xl bg-primary hover:bg-primary/90 text-white font-black uppercase tracking-widest shadow-xl transition-all hover:scale-[1.02]">
                  Join Founding Class
                </Button>
                <Button type="button" variant="ghost" onClick={() => setShowLogin(false)} className="w-full text-[10px] font-black uppercase text-muted-foreground tracking-widest">
                  Back to Dashboard
                </Button>
              </form>
            </div>
          )}
        </div>
      )}

      {/* Module Complete Break */}
      {showModuleBreak && isUnlocked && (
        <div className="absolute inset-0 bg-slate-900 z-[55] flex items-center justify-center p-6">
          <div className="max-w-md w-full text-center space-y-6 animate-in zoom-in duration-500">
            <div className="space-y-3">
              <div className="h-16 w-16 bg-secondary/20 rounded-full flex items-center justify-center mx-auto text-secondary border-2 border-secondary/30">
                <CheckCircle2 className="h-8 w-8" />
              </div>
              <div className="space-y-1">
                <Badge className="bg-secondary text-secondary-foreground font-black tracking-widest text-[9px] px-3 py-0.5 rounded-full uppercase">Module Complete</Badge>
                <h2 className="text-2xl md:text-4xl font-black text-white uppercase tracking-tighter leading-tight italic">
                  Strategic Milestone <br /> <span className="text-secondary">Achieved</span>
                </h2>
              </div>
            </div>

            <div className="p-6 rounded-[2rem] bg-white/5 border border-white/10 text-left space-y-2">
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-black uppercase tracking-widest text-blue-200/60">Phase {currentModule.id + 1} Strategy</span>
              </div>
              <h3 className="text-lg md:text-xl font-black text-white uppercase tracking-tight italic truncate">
                {MODULES[currentModule.id]?.title || "Course Certification"}
              </h3>
            </div>

            <Button onClick={handleContinue} className="w-full h-16 bg-secondary text-secondary-foreground hover:bg-secondary/90 rounded-2xl text-base font-black uppercase tracking-widest shadow-2xl transition-all hover:scale-[1.02]">
              Next Phase <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>
        </div>
      )}

      {/* Interactive Controls Overlay */}
      {isUnlocked && !showModuleBreak && (
        <div 
          className={cn(
            "absolute inset-0 z-50 transition-opacity duration-300 pointer-events-none group-hover:pointer-events-auto",
            isPlaying ? "opacity-0 group-hover:opacity-100" : "opacity-100"
          )}
        >
          {/* Top Info Bar */}
          <div className="absolute top-0 left-0 w-full p-4 md:p-8 flex justify-between items-start bg-gradient-to-b from-black/80 to-transparent">
            <div className="flex flex-col gap-2">
              <div className="flex gap-2">
                <Badge className="bg-primary text-white font-black tracking-widest text-[8px] md:text-[10px] px-3 py-0.5 rounded-full uppercase">Module {currentModule.id}</Badge>
                <Badge className="bg-white/10 text-secondary border border-secondary/30 font-black tracking-widest text-[8px] md:text-[10px] px-3 py-0.5 rounded-full uppercase">FOUNDING ACCESS</Badge>
              </div>
              <h4 className="text-white font-black uppercase text-[10px] md:text-xs tracking-tighter italic drop-shadow-md">
                {currentModule.title}
              </h4>
            </div>
            <Button size="icon" variant="ghost" className="text-white/60 hover:text-white hover:bg-white/10 h-10 w-10 rounded-full" onClick={toggleFullscreen}>
              <Maximize2 className="h-5 w-5" />
            </Button>
          </div>

          {/* Central Play/Pause Toggle Feedback */}
          <div className="absolute inset-0 flex items-center justify-center">
            <Button 
              size="icon" 
              className="h-24 w-24 rounded-full bg-primary text-white border-4 border-white shadow-2xl pointer-events-auto hover:scale-105 transition-transform"
              onClick={() => setIsPlaying(!isPlaying)}
            >
              {isPlaying ? <Pause className="h-10 w-10 fill-current" /> : <Play className="h-10 w-10 fill-current ml-1" />}
            </Button>
          </div>
          
          {/* Control Strip */}
          <div className="absolute bottom-0 left-0 w-full p-4 md:p-8 space-y-4 bg-slate-900 pointer-events-auto">
            {/* Progress Scrubber */}
            <div className="relative w-full h-2 bg-white/20 rounded-full overflow-hidden cursor-pointer">
              <div 
                className="absolute top-0 left-0 h-full bg-secondary transition-all duration-300" 
                style={{ width: `${progress}%` }} 
              />
            </div>
            
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 md:gap-4">
                <Button size="icon" variant="ghost" className="text-white bg-white/5 hover:bg-white/10 h-10 w-10 md:h-12 md:w-12 rounded-xl" onClick={handlePrev} disabled={currentSlide === 1}>
                  <ChevronLeft className="h-6 w-6" />
                </Button>
                <Button size="icon" variant="ghost" className="text-white bg-white/5 hover:bg-white/10 h-10 w-10 md:h-12 md:w-12 rounded-xl" onClick={handleNext} disabled={currentSlide === SLIDE_COUNT}>
                  <ChevronRight className="h-6 w-6" />
                </Button>
                
                <div className="h-10 w-[1px] bg-white/10 mx-2 hidden md:block" />
                
                <Button size="icon" variant="ghost" className="text-white/80 hover:text-white h-10 w-10 md:h-12 md:w-12" onClick={() => setIsMuted(!isMuted)}>
                  {isMuted ? <VolumeX className="h-5 w-5" /> : <Volume2 className="h-5 w-5" />}
                </Button>
              </div>
              
              <div className="flex items-center gap-4">
                <div className="text-white text-[10px] font-black bg-white/10 px-5 py-2 rounded-xl uppercase tracking-[0.2em] italic border border-white/5">
                  FOUNDING ACCESS PHASE <span className="text-secondary">{currentSlide}</span> / {SLIDE_COUNT}
                </div>
                <Button variant="ghost" className="text-white/40 text-[10px] font-black uppercase hover:text-white hidden sm:flex tracking-widest" onClick={handleRestart}>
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
