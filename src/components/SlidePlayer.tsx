'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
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
  Sparkles,
  ShieldCheck
} from 'lucide-react';
import { cn } from '@/lib/utils';

const SLIDE_COUNT = 11; 
const SLIDE_BASE_URL = 'https://raw.githubusercontent.com/Phantozweb/focuslinks-assets/main/webinars/Beyond%20the%20Phoropter%3A%20Redefining%20the%20Role%20of%20the%20Modern%20Optometrist/Slideppt';
const AUDIO_BASE_URL = 'https://raw.githubusercontent.com/Phantozweb/focuslinks-assets/main/webinars/Beyond%20the%20Phoropter%3A%20Redefining%20the%20Role%20of%20the%20Modern%20Optometrist/module-1aud';

/**
 * Maps slide index to specific audio filenames from the repository.
 * Based on user instruction:
 * 1 -> intro.wav
 * 2 -> slide1.wav
 * 3 -> slide 2.wav
 * 4 -> slide 3.wav
 * 5 -> Slide 4.wav
 * 6 -> slide 5.wav
 * 7 -> slide 6.wav
 * 8 -> slide 7.wav
 * 9 -> slide8.wav
 * 10 -> slide9.wav
 * 11 -> Slide 10.wav
 */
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
  
  // Mandatory viewing state
  const [highestSlideReached, setHighestSlideReached] = useState(1);
  const [maxProgressPerSlide, setMaxProgressPerSlide] = useState<number[]>(new Array(SLIDE_COUNT).fill(0));
  
  const playerRef = useRef<HTMLDivElement>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const objectUrlRef = useRef<string | null>(null);

  // Initialize Audio Element
  useEffect(() => {
    if (!audioRef.current) {
      audioRef.current = new Audio();
    }
  }, []);

  /**
   * Fetches audio via the Fetch API to prevent continuous buffering.
   */
  const loadAudioFromFetch = useCallback(async (slideIndex: number) => {
    const filename = getAudioFilename(slideIndex);
    const url = `${AUDIO_BASE_URL}/${encodeURIComponent(filename)}`;
    
    setIsAudioLoading(true);

    try {
      const response = await fetch(url);
      if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
      
      const blob = await response.blob();
      
      // Clear previous local URL to free memory
      if (objectUrlRef.current) {
        URL.revokeObjectURL(objectUrlRef.current);
      }
      
      const localUrl = URL.createObjectURL(blob);
      objectUrlRef.current = localUrl;

      if (audioRef.current) {
        audioRef.current.src = localUrl;
        audioRef.current.load();
        
        // Wait for it to be ready
        await new Promise((resolve) => {
          const handler = () => {
            audioRef.current?.removeEventListener('canplaythrough', handler);
            resolve(true);
          };
          audioRef.current?.addEventListener('canplaythrough', handler);
          
          // Safety timeout
          setTimeout(resolve, 6000);
        });
      }
    } catch (error) {
      console.warn(`Audio track ${filename} could not be loaded:`, error);
    } finally {
      setIsAudioLoading(false);
    }
  }, []);

  // Handle slide transitions and progress tracking
  useEffect(() => {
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
  }, [currentSlide, loadAudioFromFetch, isPlaying, highestSlideReached]);

  // Handle Play/Pause Global State
  useEffect(() => {
    if (audioRef.current && !isAudioLoading) {
      if (isPlaying) {
        audioRef.current.play().catch(() => setIsPlaying(false));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, isAudioLoading]);

  // Handle Volume/Mute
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
    
    // Allow seeking back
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

  return (
    <div 
      ref={playerRef}
      className={cn(
        "relative aspect-video w-full bg-slate-950 rounded-3xl overflow-hidden shadow-2xl group border-4 border-white/10 transition-all duration-500",
        isFullscreen && "rounded-none border-0"
      )}
    >
      <div className="relative h-full w-full flex items-center justify-center bg-black">
        {(!isSlideLoaded || (isAudioLoading && isPlaying)) && (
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
            isSlideLoaded ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
          )}
          onLoadingComplete={() => setIsSlideLoaded(true)}
          priority
        />
      </div>

      {/* Control Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-between p-8">
        <div className="flex justify-between items-start">
          <div className="flex items-center gap-3">
            <Badge className="bg-secondary text-secondary-foreground font-black tracking-widest text-[11px] px-4 py-1 rounded-full shadow-lg">
              MODULE 1
            </Badge>
            <span className="text-white/60 text-[10px] font-black tracking-[0.2em] uppercase backdrop-blur-md px-3 py-1 border border-white/10 rounded-full">
              Identity Crisis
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

      {/* Start Screen - Enhanced Brand Presence */}
      {!isPlaying && progress === 0 && currentSlide === 1 && (
        <div 
          className="absolute inset-0 flex flex-col items-center justify-center bg-slate-950 cursor-pointer z-[60]" 
          onClick={() => setIsPlaying(true)}
        >
           {/* Background branding subtle element */}
           <div className="absolute inset-0 opacity-10 flex items-center justify-center overflow-hidden pointer-events-none">
              <span className="text-[20rem] font-black text-white/10 leading-none select-none">M1</span>
           </div>

           <div className="relative flex flex-col items-center space-y-12">
              <div className="bg-primary p-12 rounded-full shadow-[0_0_100px_rgba(39,110,202,0.5)] transition-transform hover:scale-105 active:scale-95 duration-500">
                <Play className="h-24 w-24 text-white fill-white" />
              </div>

              <div className="text-center space-y-6">
                 <div className="flex flex-col items-center gap-3">
                    <Badge className="bg-secondary text-secondary-foreground font-black tracking-[0.3em] uppercase text-xs px-6 py-2 rounded-full mb-2">
                      MODULE 1
                    </Badge>
                    <h2 className="text-white font-black uppercase tracking-[0.2em] text-4xl md:text-5xl leading-tight">
                       The Identity Crisis
                    </h2>
                    <p className="text-blue-100/40 font-bold uppercase tracking-[0.4em] text-[10px] md:text-xs">
                       BEYOND THE PHOROPTER MASTERCLASS SERIES
                    </p>
                 </div>
                 
                 <div className="pt-8 flex items-center justify-center gap-4 text-white/30">
                    <div className="h-px w-12 bg-white/10"></div>
                    <span className="text-[9px] font-black uppercase tracking-[0.5em]">Exclusive Optometry Content</span>
                    <div className="h-px w-12 bg-white/10"></div>
                 </div>
              </div>
           </div>

           {/* Academy Branding Footer */}
           <div className="absolute bottom-12 left-0 w-full flex justify-center">
              <div className="flex items-center gap-3 opacity-50">
                 <ShieldCheck className="h-5 w-5 text-secondary" />
                 <span className="text-[10px] font-black text-white uppercase tracking-[0.3em]">Verified Academy Enrollment</span>
              </div>
           </div>
        </div>
      )}

      {/* Completion Screen - 5 Minute Break Transition */}
      {currentSlide === SLIDE_COUNT && progress >= 99 && (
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
