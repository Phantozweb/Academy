'use client';

import { useState, useEffect, useCallback } from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Play, 
  Pause, 
  ChevronLeft, 
  ChevronRight, 
  Maximize2, 
  Volume2,
  Settings,
  RotateCcw,
  Loader2
} from 'lucide-react';
import { Progress } from '@/components/ui/progress';

const SLIDE_COUNT = 11; // Updated to 11 slides for the first module
const BASE_URL = 'https://raw.githubusercontent.com/Phantozweb/focuslinks-assets/main/webinars/Beyond%20the%20Phoropter%3A%20Redefining%20the%20Role%20of%20the%20Modern%20Optometrist/Slideppt';

export function SlidePlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(1);
  const [progress, setProgress] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev === SLIDE_COUNT ? 1 : prev + 1));
    setProgress(0);
  }, []);

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev === 1 ? SLIDE_COUNT : prev - 1));
    setProgress(0);
  }, []);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isPlaying) {
      interval = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 100) {
            nextSlide();
            return 0;
          }
          return prev + 1.5; // Adjusted speed for better pacing with 11 slides
        });
      }, 100);
    }
    return () => clearInterval(interval);
  }, [isPlaying, nextSlide]);

  return (
    <div className="relative aspect-video w-full bg-slate-950 rounded-2xl overflow-hidden shadow-2xl group border-4 border-white/10 ring-1 ring-primary/20">
      {/* The "Video" Layer */}
      <div className="relative h-full w-full flex items-center justify-center">
        {!isLoaded && (
          <div className="absolute inset-0 flex items-center justify-center z-10 bg-slate-950">
            <Loader2 className="h-8 w-8 text-primary animate-spin" />
          </div>
        )}
        <Image
          src={`${BASE_URL}/${currentSlide}.png`}
          alt={`Beyond the Phoropter - Slide ${currentSlide}`}
          fill
          className={`object-contain transition-opacity duration-500 ${isLoaded ? 'opacity-100' : 'opacity-0'}`}
          onLoadingComplete={() => setIsLoaded(true)}
          priority={currentSlide === 1}
        />
      </div>

      {/* Overlay UI */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-black/30 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-between">
        {/* Top bar */}
        <div className="p-4 flex justify-between items-center bg-gradient-to-b from-black/60 to-transparent">
          <Badge className="bg-secondary text-secondary-foreground font-black tracking-widest text-[10px] px-3">
            MODULE PREVIEW
          </Badge>
          <div className="flex gap-4 text-white/80">
            <Settings className="h-4 w-4 cursor-pointer hover:text-secondary transition-colors" />
            <Maximize2 className="h-4 w-4 cursor-pointer hover:text-secondary transition-colors" />
          </div>
        </div>

        {/* Center Play/Pause Large Button */}
        <div className="flex items-center justify-center flex-grow">
          <Button 
            size="icon" 
            variant="ghost" 
            className="h-24 w-24 rounded-full bg-white/10 backdrop-blur-xl border border-white/20 hover:bg-white/20 text-white transition-all transform hover:scale-110 active:scale-95 shadow-2xl"
            onClick={() => setIsPlaying(!isPlaying)}
          >
            {isPlaying ? <Pause className="h-12 w-12 fill-current" /> : <Play className="h-12 w-12 fill-current ml-1" />}
          </Button>
        </div>

        {/* Bottom Controls */}
        <div className="p-6 space-y-4 bg-gradient-to-t from-black/80 to-transparent">
          <div className="relative group/progress">
            <Progress value={progress} className="h-1.5 bg-white/10 transition-all group-hover/progress:h-2" />
          </div>
          
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-2">
                <Button size="icon" variant="ghost" className="text-white hover:text-secondary h-8 w-8" onClick={prevSlide}>
                  <ChevronLeft className="h-5 w-5" />
                </Button>
                <Button 
                  size="icon" 
                  variant="ghost" 
                  className="text-white hover:text-secondary h-10 w-10 bg-white/5 rounded-full" 
                  onClick={() => setIsPlaying(!isPlaying)}
                >
                  {isPlaying ? <Pause className="h-5 w-5 fill-current" /> : <Play className="h-5 w-5 fill-current ml-0.5" />}
                </Button>
                <Button size="icon" variant="ghost" className="text-white hover:text-secondary h-8 w-8" onClick={nextSlide}>
                  <ChevronRight className="h-5 w-5" />
                </Button>
              </div>
              
              <div className="text-white text-xs font-black font-mono tracking-tighter bg-white/5 px-3 py-1.5 rounded-md border border-white/10">
                {String(currentSlide).padStart(2, '0')} <span className="text-white/30 mx-1">/</span> {SLIDE_COUNT}
              </div>
              
              <div className="hidden sm:flex items-center gap-3 text-white/60 hover:text-white transition-colors cursor-pointer group/vol">
                <Volume2 className="h-4 w-4" />
                <div className="w-20 h-1 bg-white/10 rounded-full overflow-hidden">
                  <div className="w-3/4 h-full bg-secondary group-hover/vol:bg-white transition-colors"></div>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <Button 
                size="sm" 
                variant="ghost" 
                className="text-white/60 hover:text-secondary text-[10px] font-bold uppercase tracking-widest gap-2" 
                onClick={() => { setCurrentSlide(1); setProgress(0); }}
              >
                <RotateCcw className="h-3 w-3" />
                Restart
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Initial Play Overlay */}
      {!isPlaying && progress === 0 && currentSlide === 1 && (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/60 backdrop-blur-sm cursor-pointer transition-all hover:bg-black/40" onClick={() => setIsPlaying(true)}>
           <div className="bg-primary/20 p-8 rounded-full border-2 border-primary/40 animate-pulse shadow-[0_0_50px_rgba(39,110,202,0.3)]">
              <Play className="h-16 w-16 text-white fill-white shadow-2xl" />
           </div>
           <div className="mt-6 text-center space-y-2">
             <p className="text-white font-black uppercase tracking-[0.3em] text-sm">Beyond the Phoropter</p>
             <p className="text-secondary font-bold uppercase tracking-widest text-[10px]">Watch Module 1 Preview</p>
           </div>
        </div>
      )}
    </div>
  );
}
