'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { useAcademyAuth } from '@/hooks/use-academy-auth';
import { trackAcademyEvent } from '@/app/actions/collectfa';
import { 
  Play, 
  Pause, 
  Maximize2, 
  Loader2,
  ChevronLeft,
  ChevronRight,
  Key,
  CheckCircle2,
  ArrowRight,
  Volume2,
  VolumeX,
  RotateCcw,
  ExternalLink,
  User,
  ShieldCheck,
  Clock,
  Minimize2
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { toast } from '@/hooks/use-toast';

const SLIDE_COUNT = 41; 
const SLIDE_BASE_URL = 'https://raw.githubusercontent.com/Phantozweb/focuslinks-assets/main/webinars/Beyond%20the%20Phoropter%3A%20Redefining%20the%20Role%20of%20the%20Modern%20Optometrist/Slideppt';
const M1_AUDIO_BASE_URL = 'https://raw.githubusercontent.com/Phantozweb/focuslinks-assets/main/webinars/Beyond%20the%20Phoropter%3A%20Redefining%20the%20Role%20of%20the%20Modern%20Optometrist/module-1aud';
const COMMON_AUDIO_BASE_URL = 'https://raw.githubusercontent.com/Phantozweb/focuslinks-assets/main/webinars/Beyond%20the%20Phoropter%3A%20Redefining%20the%20Role%20of%20the%20Modern%20Optometrist/m2';

const MODULES = [
  { id: 1, start: 1, end: 11, title: "The Identity Crisis Behind the Phoropter", totalDuration: "15:00" },
  { id: 2, start: 12, end: 21, title: "The Invisible Profession Problem", totalDuration: "15:00" },
  { id: 3, start: 22, end: 31, title: "Building Professional Authority", totalDuration: "15:00" },
  { id: 4, start: 32, end: 41, title: "Visibility Strategy for Optometrists", totalDuration: "15:00" }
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
  courseId: string;
}

export function SlidePlayer({ courseId }: SlidePlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(1);
  const [progress, setProgress] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [totalDuration, setTotalDuration] = useState(0);
  const [isSlideLoaded, setIsSlideLoaded] = useState(false);
  const [isAudioLoading, setIsAudioLoading] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const [membershipId, setMembershipId] = useState('');
  const [showModuleBreak, setShowModuleBreak] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [isSlideFinished, setIsSlideFinished] = useState(false);
  
  const { isVerified, verify, isLoading: isAuthLoading, userData } = useAcademyAuth();
  const isUnlocked = isVerified;

  const playerRef = useRef<HTMLDivElement>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const cacheRef = useRef<Map<number, string>>(new Map());
  const slideStartTime = useRef(Date.now());

  // Tracking: Slide Change
  useEffect(() => {
    if (isUnlocked && !showModuleBreak) {
      trackAcademyEvent({ 
        type: 'PLAYBACK', 
        courseId, 
        slideIndex: currentSlide,
        path: `/courses/${courseId}` 
      }, userData);
      slideStartTime.current = Date.now();
    }
  }, [currentSlide, isUnlocked, courseId, userData]);

  // Fullscreen event listeners
  useEffect(() => {
    const handleFullscreenChange = () => {
      const doc = document as any;
      setIsFullscreen(!!(
        document.fullscreenElement || 
        doc.webkitFullscreenElement || 
        doc.mozFullScreenElement || 
        doc.msFullscreenElement
      ));
    };

    document.addEventListener('fullscreenchange', handleFullscreenChange);
    document.addEventListener('webkitfullscreenchange', handleFullscreenChange);
    document.addEventListener('mozfullscreenchange', handleFullscreenChange);
    document.addEventListener('MSFullscreenChange', handleFullscreenChange);

    return () => {
      document.removeEventListener('fullscreenchange', handleFullscreenChange);
      document.removeEventListener('webkitfullscreenchange', handleFullscreenChange);
      document.removeEventListener('mozfullscreenchange', handleFullscreenChange);
      document.removeEventListener('MSFullscreenChange', handleFullscreenChange);
    };
  }, []);

  // Load saved progress on mount
  useEffect(() => {
    const savedSlide = localStorage.getItem(`academy-slide-progress-${courseId}`);
    if (savedSlide) {
      setCurrentSlide(parseInt(savedSlide, 10));
    }
  }, [courseId]);

  // Save progress whenever slide changes
  useEffect(() => {
    localStorage.setItem(`academy-slide-progress-${courseId}`, currentSlide.toString());
    window.dispatchEvent(new Event('academy-progress-update'));
  }, [currentSlide, courseId]);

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
      
      // Tracking: Milestone reached
      trackAcademyEvent({ 
        type: 'MILESTONE', 
        courseId, 
        moduleId: moduleId - 1,
        path: `/courses/${courseId}`
      }, userData);
    }
  }, [courseId, userData]);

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

  useEffect(() => {
    if (!isUnlocked || showModuleBreak) return;

    const nextSlide = currentSlide + 1;
    if (nextSlide <= SLIDE_COUNT) {
      loadAudio(nextSlide, true);
      const img = new window.Image();
      img.src = `${SLIDE_BASE_URL}/${nextSlide}.png`;
    }
  }, [currentSlide, isUnlocked, showModuleBreak, loadAudio]);

  useEffect(() => {
    if (!isUnlocked || showModuleBreak) return;
    
    setIsAudioLoading(!cacheRef.current.has(currentSlide));
    setIsSlideFinished(false);
    
    loadAudio(currentSlide).then(() => {
      setIsAudioLoading(false);
      if (isPlaying && audioRef.current) {
        audioRef.current.play().catch(() => setIsPlaying(false));
      }
    });

    const audio = audioRef.current;
    if (!audio) return;

    const handleEnded = () => {
      setIsSlideFinished(true);
      
      if (currentSlide === SLIDE_COUNT) {
        localStorage.setItem(`academy-completed-${courseId}`, "true");
        window.dispatchEvent(new Event('academy-progress-update'));
        toast({ title: "Masterclass Complete", description: "You have finished all clinical modules." });
        setIsPlaying(false);
        
        // Tracking: Masterclass Complete
        trackAcademyEvent({ 
          type: 'MILESTONE', 
          courseId, 
          moduleId: 4, 
          path: `/courses/${courseId}`
        }, userData);
      } else {
        if (currentSlide === currentModule.end) {
          setIsPlaying(false);
          setShowModuleBreak(true);
          updateProgress(currentModule.id + 1);
        } else {
          setCurrentSlide(prev => prev + 1);
          setProgress(0);
          setIsSlideLoaded(false);
        }
      }
    };

    const handleTimeUpdate = () => {
      if (audio.duration) {
        setProgress((audio.currentTime / audio.duration) * 100);
        setCurrentTime(audio.currentTime);
      }
    };
    const handleLoadedMetadata = () => {
      setTotalDuration(audio.duration);
    };

    audio.addEventListener('ended', handleEnded);
    audio.addEventListener('timeupdate', handleTimeUpdate);
    audio.addEventListener('loadedmetadata', handleLoadedMetadata);
    return () => {
      audio.removeEventListener('ended', handleEnded);
      audio.removeEventListener('timeupdate', handleTimeUpdate);
      audio.removeEventListener('loadedmetadata', handleLoadedMetadata);
    };
  }, [currentSlide, isUnlocked, showModuleBreak, isPlaying, loadAudio, courseId, currentModule.end, currentModule.id, updateProgress]);

  useEffect(() => {
    if (audioRef.current && isUnlocked && !showModuleBreak) {
      if (isPlaying) {
        audioRef.current.play().catch(() => setIsPlaying(false));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, isUnlocked, showModuleBreak]);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.muted = isMuted;
    }
  }, [isMuted]);

  const handleNext = () => {
    if (!isSlideFinished && currentSlide < SLIDE_COUNT) {
      toast({
        variant: "destructive",
        title: "Clinical Protocol",
        description: "Please complete the current module before proceeding.",
      });
      return;
    }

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

  const handleSkipBack = () => {
    if (audioRef.current) {
      audioRef.current.currentTime = Math.max(0, audioRef.current.currentTime - 10);
    }
  };

  const handleContinue = () => {
    setShowModuleBreak(false);
    setCurrentSlide(prev => prev + 1);
    setIsPlaying(true);
    setIsSlideLoaded(false);
    setProgress(0);
  };

  const handleUnlock = async (e: React.FormEvent) => {
    e.preventDefault();
    const success = await verify(membershipId);
    if (success) {
      if (audioRef.current) {
        audioRef.current.load();
      }
      setIsPlaying(true);
      setShowLogin(false);
      toast({ title: "Access Verified", description: `Exclusive Masterclass unlocked.` });
      
      // Tracking: Manual Verification
      trackAcademyEvent({ type: 'NAV', metadata: { action: 'manual_verification', membershipId } }, userData);
    } else {
      toast({ variant: "destructive", title: "Invalid Membership ID", description: "Profile could not be verified." });
    }
  };

  const toggleFullscreen = async (e?: React.MouseEvent) => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }
    
    if (!playerRef.current) return;
    
    const doc = document as any;
    const element = playerRef.current as any;
    
    try {
      if (!doc.fullscreenElement && !doc.webkitFullscreenElement && !doc.mozFullScreenElement && !doc.msFullscreenElement) {
        if (element.requestFullscreen) {
          await element.requestFullscreen();
        } else if (element.webkitRequestFullscreen) {
          await element.webkitRequestFullscreen();
        } else if (element.mozRequestFullScreen) {
          await element.mozRequestFullScreen();
        } else if (element.msRequestFullscreen) {
          await element.msRequestFullscreen();
        }
      } else {
        if (document.exitFullscreen) {
          await document.exitFullscreen();
        } else if (doc.webkitExitFullscreen) {
          await doc.webkitExitFullscreen();
        } else if (doc.mozCancelFullScreen) {
          await doc.mozCancelFullScreen();
        } else if (doc.msExitFullscreen) {
          await doc.msExitFullscreen();
        }
      }
    } catch (err) {
      console.error('Fullscreen toggle failed:', err);
    }
  };

  return (
    <div 
      ref={playerRef} 
      className={cn(
        "relative aspect-video w-full bg-slate-950 overflow-hidden shadow-2xl group transition-all duration-300",
        isFullscreen ? "h-screen w-screen rounded-none border-0 z-[9999]" : "rounded-[2.5rem] border-4 border-white"
      )}
    >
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

      {!isUnlocked && (
        <div className="absolute inset-0 bg-slate-950 z-[60] flex flex-col items-center justify-center p-4 text-center overflow-y-auto">
          {!showLogin ? (
            <div className="flex flex-col items-center justify-center space-y-4 md:space-y-8 animate-in fade-in zoom-in duration-700 max-w-lg w-full">
              <span className="text-[10px] md:text-xs font-black uppercase tracking-[0.4em] text-secondary">
                ACADEMY ACCESS
              </span>
              
              <div 
                className="h-20 w-20 md:h-28 md:w-28 bg-primary text-white rounded-full flex items-center justify-center shadow-[0_0_50px_rgba(39,110,202,0.4)] border-4 border-white cursor-pointer hover:scale-110 transition-transform" 
                onClick={() => setShowLogin(true)}
              >
                <Play className="h-8 w-8 md:h-12 md:w-12 fill-current translate-x-1" />
              </div>
              
              <p className="text-blue-100/60 text-[9px] md:text-[11px] font-black uppercase tracking-[0.2em] leading-relaxed px-4">
                Reclaim your identity. <span className="text-secondary">Build your authority.</span>
              </p>
            </div>
          ) : (
            <div className="bg-white p-4 md:p-8 rounded-[1.5rem] md:rounded-[2.5rem] shadow-2xl w-full max-w-[280px] sm:max-w-sm mx-auto space-y-3 md:space-y-6 animate-in slide-in-from-bottom-10 duration-500 overflow-hidden">
              <div className="text-center space-y-2 md:space-y-3">
                <div className="h-8 w-8 md:h-10 md:w-10 bg-primary rounded-xl md:rounded-2xl flex items-center justify-center text-white mx-auto shadow-lg">
                  <ShieldCheck className="h-4 w-4 md:h-5 md:w-5" />
                </div>
                <div className="space-y-1">
                  <h3 className="text-base md:text-xl font-black text-primary uppercase tracking-tighter italic text-center">Identity Verification</h3>
                  <p className="text-[7px] md:text-[9px] text-muted-foreground font-black uppercase tracking-widest text-center">Enter Membership ID</p>
                </div>
              </div>
              <form onSubmit={handleUnlock} className="space-y-2 md:space-y-4">
                <div className="space-y-2">
                  <Input 
                    placeholder="IN2025..." 
                    autoFocus
                    disabled={isAuthLoading}
                    value={membershipId} 
                    onChange={(e) => setMembershipId(e.target.value)} 
                    className="h-8 md:h-10 rounded-xl border-2 border-primary/10 text-center font-black text-xs md:text-base bg-slate-50 focus:border-primary transition-all" 
                  />
                  <Button 
                    type="submit" 
                    disabled={isAuthLoading}
                    className="w-full h-8 md:h-10 rounded-xl bg-primary text-white font-black uppercase tracking-widest text-[8px] md:text-[10px] shadow-lg shadow-primary/20"
                  >
                    {isAuthLoading ? <><Loader2 className="mr-2 h-3 w-3 animate-spin" /> Verifying...</> : "Verify Access"}
                  </Button>
                </div>
              </form>
            </div>
          )}
        </div>
      )}

      {showModuleBreak && isUnlocked && (
        <div className="absolute inset-0 bg-slate-900 z-[55] flex items-center justify-center p-4">
          <div className="max-w-md w-full text-center space-y-4 md:space-y-6 animate-in zoom-in duration-500">
            <div className="space-y-2 md:space-y-3">
              <div className="h-12 w-12 md:h-16 md:w-16 bg-secondary/20 rounded-full flex items-center justify-center mx-auto text-secondary border-2 border-secondary/30">
                <CheckCircle2 className="h-6 w-6 md:h-8 md:w-8" />
              </div>
              <div className="space-y-1">
                <Badge className="bg-secondary text-secondary-foreground font-black tracking-widest text-[8px] md:text-[9px] px-3 py-0.5 rounded-full uppercase">Module Complete</Badge>
                <h2 className="text-xl md:text-4xl font-black text-white uppercase tracking-tighter leading-tight italic">
                  Strategic Milestone <br /> <span className="text-secondary">Achieved</span>
                </h2>
              </div>
            </div>

            <div className="p-4 md:p-6 rounded-[1.5rem] md:rounded-[2rem] bg-white/5 border border-white/10 text-left space-y-1 md:space-y-2">
              <div className="flex items-center gap-2">
                <span className="text-[8px] md:text-[10px] font-black uppercase tracking-widest text-blue-200/60">Professional Recognition</span>
              </div>
              <h3 className="text-base md:text-xl font-black text-white uppercase tracking-tight italic truncate">
                {userData?.name || 'Verified Member'}
              </h3>
              <p className="text-[8px] md:text-[10px] text-muted-foreground uppercase tracking-widest font-medium">Ready for {MODULES[currentModule.id]?.title || "Course Finalization"}</p>
            </div>

            <Button onClick={handleContinue} className="w-full h-12 md:h-16 bg-secondary text-secondary-foreground hover:bg-secondary/90 rounded-xl md:rounded-2xl text-xs md:text-base font-black uppercase tracking-widest shadow-2xl transition-all hover:scale-[1.02]">
              Next Phase <ArrowRight className="ml-2 h-4 w-4 md:h-5 md:w-5" />
            </Button>
          </div>
        </div>
      )}

      {isUnlocked && !showModuleBreak && (
        <div 
          className={cn(
            "absolute inset-0 z-50 transition-opacity duration-300 pointer-events-none group-hover:pointer-events-auto",
            isPlaying ? "opacity-0 group-hover:opacity-100" : "opacity-100"
          )}
        >
          <div className="absolute top-0 left-0 w-full p-4 md:p-8 flex justify-between items-start bg-gradient-to-b from-black/80 to-transparent">
            <div className="flex flex-col gap-1 md:gap-2 text-left">
              <div className="flex gap-2">
                <Badge className="bg-primary text-white font-black tracking-widest text-[7px] md:text-[10px] px-2 md:px-3 py-0.5 rounded-full uppercase">Module {currentModule.id}</Badge>
                <span className="text-[7px] md:text-[10px] text-white/40 font-black uppercase flex items-center gap-1">
                  <User className="h-2 w-2" /> {userData?.name}
                </span>
              </div>
              <h4 className="text-white font-black uppercase text-[8px] md:text-xs tracking-tighter italic drop-shadow-md truncate max-w-[200px] md:max-w-none">
                {currentModule.title}
              </h4>
            </div>
            <Button 
              size="icon" 
              variant="ghost" 
              className="text-white/60 hover:text-white hover:bg-white/10 h-8 w-8 md:h-10 md:w-10 rounded-full pointer-events-auto" 
              onClick={(e) => toggleFullscreen(e)}
            >
              {isFullscreen ? <Minimize2 className="h-4 w-4 md:h-5 md:w-5" /> : <Maximize2 className="h-4 w-4 md:h-5 md:w-5" />}
            </Button>
          </div>

          <div className="absolute inset-0 flex items-center justify-center">
            <Button 
              size="icon" 
              className="h-14 w-14 md:h-24 md:w-24 rounded-full bg-primary text-white border-4 border-white shadow-2xl pointer-events-auto hover:scale-105 transition-transform"
              onClick={(e) => {
                e.stopPropagation();
                setIsPlaying(!isPlaying);
              }}
            >
              {isPlaying ? <Pause className="h-6 w-6 md:h-10 md:w-10 fill-current" /> : <Play className="h-6 w-6 md:h-10 md:w-10 fill-current ml-1" />}
            </Button>
          </div>
          
          <div className="absolute bottom-0 left-0 w-full p-2 md:p-8 space-y-2 md:space-y-4 bg-slate-900/90 md:bg-slate-900 pointer-events-auto">
            <div className="relative w-full h-1 md:h-2 bg-white/20 rounded-full overflow-hidden">
              <div 
                className="absolute top-0 left-0 h-full bg-secondary transition-all duration-300" 
                style={{ width: `${progress}%` }} 
              />
            </div>
            
            <div className="flex flex-row items-center justify-between gap-2 md:gap-4">
              <div className="flex items-center gap-2 md:gap-4">
                <Button size="icon" variant="ghost" className="text-white bg-white/5 hover:bg-white/10 h-8 w-8 md:h-12 md:w-12 rounded-lg md:rounded-xl" onClick={handlePrev} disabled={currentSlide === 1}>
                  <ChevronLeft className="h-4 w-4 md:h-6 md:w-6" />
                </Button>
                
                <div className="flex items-center gap-1">
                  <Button size="icon" variant="ghost" className="text-white/60 hover:text-white h-8 w-8" onClick={handleSkipBack}>
                    <RotateCcw className="h-4 w-4" />
                  </Button>
                </div>

                <Button size="icon" variant="ghost" className="text-white bg-white/5 hover:bg-white/10 h-8 w-8 md:h-12 md:w-12 rounded-lg md:rounded-xl" onClick={handleNext} disabled={currentSlide === SLIDE_COUNT || (!isSlideFinished && !isPlaying)}>
                  <ChevronRight className="h-4 w-4 md:h-6 md:w-6" />
                </Button>
                
                <div className="h-6 md:h-10 w-[1px] bg-white/10 mx-1 md:mx-2 hidden sm:block" />
                
                <Button size="icon" variant="ghost" className="text-white/80 hover:text-white h-8 w-8 md:h-12 md:w-12 hidden sm:flex" onClick={() => setIsMuted(!isMuted)}>
                  {isMuted ? <VolumeX className="h-4 w-4 md:h-5 md:w-5" /> : <Volume2 className="h-4 w-4 md:h-5 md:w-5" />}
                </Button>
              </div>
              
              <div className="flex items-center">
                <div className="text-white text-[7px] md:text-[10px] font-black bg-white/10 px-3 md:px-5 py-1.5 md:py-2 rounded-lg md:rounded-xl uppercase tracking-[0.1em] md:tracking-[0.2em] italic border border-white/5 flex items-center gap-1.5 md:gap-3">
                  <Clock className="h-2 w-2 md:h-3 md:w-3 text-secondary" />
                  <span className="text-secondary hidden xs:inline">Module Duration</span>
                  <span className="opacity-40 hidden xs:inline">/</span>
                  <span>{currentModule.totalDuration}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
