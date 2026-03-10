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
  Coffee
} from 'lucide-react';
import { Progress } from '@/components/ui/progress';
import { cn } from '@/lib/utils';

const SLIDE_COUNT = 11; 
const BASE_URL = 'https://raw.githubusercontent.com/Phantozweb/focuslinks-assets/main/webinars/Beyond%20the%20Phoropter%3A%20Redefining%20the%20Role%20of%20the%20Modern%20Optometrist/Slideppt';

export function SlidePlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(1);
  const [progress, setProgress] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);
  const [volume, setVolume] = useState(80);
  const [isFullscreen, setIsFullscreen] = useState(false);
  
  // Mandatory viewing state
  const [highestSlideReached, setHighestSlideReached] = useState(1);
  const [maxProgressPerSlide, setMaxProgressPerSlide] = useState<number[]>(new Array(SLIDE_COUNT).fill(0));
  
  const playerRef = useRef<HTMLDivElement>(null);

  const nextSlide = useCallback(() => {
    if (currentSlide === SLIDE_COUNT) {
      setIsPlaying(false);
      setProgress(100);
      return;
    }
    const nextS = currentSlide + 1;
    setCurrentSlide(nextS);
    if (nextS > highestSlideReached) {
      setHighestSlideReached(nextS);
    }
    setProgress(0);
    setIsLoaded(false);
  }, [currentSlide, highestSlideReached]);

  // Handle slide playback progress
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isPlaying) {
      interval = setInterval(() => {
        setProgress((prev) => {
          const nextProgress = prev >= 100 ? 100 : prev + 1;
          
          // Update the "watched" memory for this specific slide
          setMaxProgressPerSlide(prevMax => {
            const newMax = [...prevMax];
            if (nextProgress > newMax[currentSlide - 1]) {
              newMax[currentSlide - 1] = nextProgress;
            }
            return newMax;
          });

          if (nextProgress === 100) {
            nextSlide();
          }
          return nextProgress;
        });
      }, 100); // 10 seconds per slide
    }
    return () => clearInterval(interval);
  }, [isPlaying, nextSlide, currentSlide]);

  const toggleFullscreen = () => {
    if (!playerRef.current) return;
    
    if (!document.fullscreenElement) {
      playerRef.current.requestFullscreen().catch(err => {
        console.error(`Error attempting to enable full-screen mode: ${err.message}`);
      });
      setIsFullscreen(true);
    } else {
      document.exitFullscreen();
      setIsFullscreen(false);
    }
  };

  useEffect(() => {
    const handleFsChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };
    document.addEventListener('fullscreenchange', handleFsChange);
    return () => document.removeEventListener('fullscreenchange', handleFsChange);
  }, []);

  const handleRestart = () => {
    setCurrentSlide(1);
    setProgress(0);
    setIsPlaying(true);
    setIsLoaded(false);
    // Note: We don't reset maxProgressPerSlide here so user can still skip forward to what they already saw if they want
  };

  const handleSeek = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const clickedProgress = Math.round((x / rect.width) * 100);
    
    // Logic: User can seek anywhere if they've reached a higher slide
    // OR seek up to the max progress they've reached in the current slide
    const isPastSlide = currentSlide < highestSlideReached;
    const maxAllowed = isPastSlide ? 100 : maxProgressPerSlide[currentSlide - 1];

    if (clickedProgress <= maxAllowed) {
      setProgress(clickedProgress);
    }
  };

  return (
    <div 
      ref={playerRef}
      className={cn(
        "relative aspect-video w-full bg-slate-950 rounded-2xl overflow-hidden shadow-2xl group border-4 border-white/10 ring-1 ring-primary/20 transition-all duration-500",
        isFullscreen && "rounded-none border-0 ring-0"
      )}
    >
      {/* Presentation Canvas */}
      <div className="relative h-full w-full flex items-center justify-center bg-black">
        {!isLoaded && (
          <div className="absolute inset-0 flex items-center justify-center z-10 bg-slate-950/50 backdrop-blur-sm">
            <Loader2 className="h-12 w-12 text-secondary animate-spin" />
          </div>
        )}
        <Image
          src={`${BASE_URL}/${currentSlide}.png`}
          alt={`Beyond the Phoropter - Masterclass Slide ${currentSlide}`}
          fill
          className={cn(
            "object-contain transition-all duration-700",
            isLoaded ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
          )}
          onLoadingComplete={() => setIsLoaded(true)}
          priority={currentSlide === 1}
        />
      </div>

      {/* Cinematic HUD Controls */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-between p-8">
        {/* Top Bar */}
        <div className="flex justify-between items-start">
          <div className="space-y-2">
            <div className="flex items-center gap-3">
              <Badge className="bg-secondary text-secondary-foreground font-black tracking-widest text-[11px] px-4 py-1 rounded-full shadow-lg">
                MODULE 1
              </Badge>
              <Badge variant="outline" className="border-white/20 text-white/80 text-[10px] font-black tracking-[0.2em] uppercase backdrop-blur-md px-3 py-1">
                IDENTITY MASTERCLASS
              </Badge>
            </div>
            <div className="flex items-center gap-2 text-white/50 text-[11px] font-bold uppercase tracking-[0.15em]">
              <Lock className="h-3.5 w-3.5" /> Sequential Mandatory Viewing
            </div>
          </div>
          <div className="flex gap-4">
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

        {/* Playback Progress & HUD Bottom */}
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
              {/* Visualize the "watched" area which is seekable */}
              <div 
                className="absolute top-0 left-0 h-full bg-white/20 transition-all duration-300 rounded-full" 
                style={{ width: `${maxProgressPerSlide[currentSlide - 1]}%` }} 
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
                {isPlaying ? <Pause className="h-7 w-7 fill-current" /> : <Play className="h-7 w-7 fill-current ml-1" />}
              </Button>
              
              <div className="text-white text-xs font-black font-mono tracking-widest bg-white/10 px-5 py-2 rounded-xl border border-white/10 uppercase shadow-inner">
                Slide {String(currentSlide).padStart(2, '0')} <span className="text-white/30 mx-2">/</span> {String(SLIDE_COUNT).padStart(2, '0')}
              </div>
              
              <div className="hidden md:flex items-center gap-4 bg-white/5 px-4 py-2 rounded-full border border-white/5">
                <Volume2 className="h-4 w-4 text-white/60" />
                <div className="w-32 h-1.5 bg-white/10 rounded-full relative group/vol cursor-pointer" onClick={(e) => {
                  const rect = e.currentTarget.getBoundingClientRect();
                  const x = e.clientX - rect.left;
                  setVolume(Math.round((x / rect.width) * 100));
                }}>
                  <div className="h-full bg-secondary rounded-full" style={{ width: `${volume}%` }} />
                </div>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <Button 
                size="sm" 
                variant="ghost" 
                className="text-white/60 hover:text-white text-[11px] font-black uppercase tracking-widest gap-2 bg-white/5 hover:bg-white/10 px-4 py-2 rounded-full" 
                onClick={handleRestart}
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Restart Module
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Initial Entry Overlay */}
      {!isPlaying && progress === 0 && currentSlide === 1 && (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-950/95 backdrop-blur-xl cursor-pointer transition-all hover:bg-black/80 z-[60]" onClick={() => setIsPlaying(true)}>
           <div className="bg-primary/30 p-10 rounded-full border-2 border-primary/50 animate-pulse shadow-[0_0_80px_rgba(39,110,202,0.4)] hover:scale-110 transition-transform duration-500">
              <Play className="h-20 w-20 text-white fill-white" />
           </div>
           <div className="mt-12 text-center space-y-6">
             <h2 className="text-white font-black uppercase tracking-[0.5em] text-3xl md:text-4xl">Identity Masterclass</h2>
             <div className="flex flex-col items-center justify-center gap-4">
                <Badge variant="secondary" className="text-xs font-black uppercase tracking-widest px-6 py-2 rounded-full shadow-lg">Module 1: The Identity Crisis</Badge>
                <span className="text-white/40 font-bold uppercase tracking-[0.3em] text-xs">A Mandatory Learning Segment for Optometrists</span>
             </div>
           </div>
        </div>
      )}

      {/* Completion & Break Transition Overlay */}
      {currentSlide === SLIDE_COUNT && progress === 100 && (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-primary/95 backdrop-blur-3xl z-[70] text-white p-12 text-center animate-in fade-in zoom-in duration-700">
           <div className="h-24 w-24 bg-secondary rounded-full flex items-center justify-center mb-8 shadow-[0_0_50px_rgba(74,209,209,0.5)]">
              <Award className="h-12 w-12 text-white" />
           </div>
           <h3 className="text-4xl font-black uppercase tracking-tight mb-4">Module 1 Complete</h3>
           
           <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 mb-10 border border-white/20 flex flex-col items-center gap-4 max-w-md">
              <div className="flex items-center gap-3 text-secondary font-black uppercase tracking-widest text-sm">
                <Coffee className="h-5 w-5" /> 5-Minute Transition Break
              </div>
              <p className="text-blue-100/80 text-sm leading-relaxed font-medium">
                Professional growth takes reflection. Please take a short break. Module 2: The Invisible Profession Problem will begin shortly.
              </p>
           </div>

           <div className="flex flex-col sm:flex-row gap-6">
             <Button className="bg-secondary text-secondary-foreground font-black uppercase tracking-widest rounded-full px-12 h-16 text-sm shadow-2xl shadow-secondary/30 hover:scale-105 active:scale-95 transition-all">
               Proceed to Module 2 <ChevronRight className="ml-2 h-5 w-5" />
             </Button>
             <Button onClick={handleRestart} variant="outline" className="text-white border-white/30 hover:bg-white/10 font-black uppercase tracking-widest rounded-full px-10 h-16 text-sm backdrop-blur-md">
               Review Module 1
             </Button>
           </div>
        </div>
      )}
    </div>
  );
}
