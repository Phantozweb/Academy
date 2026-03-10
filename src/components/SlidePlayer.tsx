'use client';

import { useState, useEffect, useCallback } from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { 
  Play, 
  Pause, 
  ChevronLeft, 
  ChevronRight, 
  Maximize2, 
  Volume2,
  Settings,
  RotateCcw
} from 'lucide-react';
import { Progress } from '@/components/ui/progress';

const SLIDE_COUNT = 5; // Adjust based on available assets
const BASE_URL = 'https://raw.githubusercontent.com/Phantozweb/focuslinks-assets/main/webinars/Beyond%20the%20Phoropter%3A%20Redefining%20the%20Role%20of%20the%20Modern%20Optometrist/Slideppt';

export function SlidePlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(1);
  const [progress, setProgress] = useState(0);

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
          return prev + 2; // Speed of progress bar
        });
      }, 100);
    }
    return () => clearInterval(interval);
  }, [isPlaying, nextSlide]);

  return (
    <div className="relative aspect-video w-full bg-black rounded-2xl overflow-hidden shadow-2xl group border-4 border-white/10">
      {/* The "Video" Layer */}
      <div className="relative h-full w-full">
        <Image
          src={`${BASE_URL}/${currentSlide}.png`}
          alt={`Slide ${currentSlide}`}
          fill
          className="object-contain"
          priority
        />
      </div>

      {/* Overlay UI */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        {/* Top bar */}
        <div className="absolute top-0 left-0 right-0 p-4 flex justify-between items-center">
          <Badge className="bg-secondary text-secondary-foreground font-bold">PREVIEW MODE</Badge>
          <div className="flex gap-2 text-white">
            <Settings className="h-5 w-5 cursor-pointer hover:text-secondary" />
          </div>
        </div>

        {/* Center Play/Pause */}
        <div className="absolute inset-0 flex items-center justify-center">
          <Button 
            size="icon" 
            variant="ghost" 
            className="h-20 w-20 rounded-full bg-white/20 backdrop-blur-md hover:bg-white/40 text-white"
            onClick={() => setIsPlaying(!isPlaying)}
          >
            {isPlaying ? <Pause className="h-10 w-10 fill-current" /> : <Play className="h-10 w-10 fill-current ml-1" />}
          </Button>
        </div>

        {/* Bottom Controls */}
        <div className="absolute bottom-0 left-0 right-0 p-6 space-y-4">
          <Progress value={progress} className="h-1.5 bg-white/20" />
          
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-4">
                <Button size="icon" variant="ghost" className="text-white hover:text-secondary" onClick={prevSlide}>
                  <ChevronLeft className="h-6 w-6" />
                </Button>
                <Button size="icon" variant="ghost" className="text-white hover:text-secondary" onClick={nextSlide}>
                  <ChevronRight className="h-6 w-6" />
                </Button>
              </div>
              <div className="text-white text-sm font-bold font-mono">
                SLIDE {currentSlide} / {SLIDE_COUNT}
              </div>
              <div className="flex items-center gap-2 text-white/60">
                <Volume2 className="h-5 w-5" />
                <div className="w-16 h-1 bg-white/20 rounded-full overflow-hidden">
                  <div className="w-2/3 h-full bg-white"></div>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <Button size="icon" variant="ghost" className="text-white hover:text-secondary" onClick={() => { setCurrentSlide(1); setProgress(0); }}>
                <RotateCcw className="h-5 w-5" />
              </Button>
              <Button size="icon" variant="ghost" className="text-white hover:text-secondary">
                <Maximize2 className="h-5 w-5" />
              </Button>
            </div>
          </div>
        </div>
      </div>

      {!isPlaying && progress === 0 && currentSlide === 1 && (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/40 backdrop-blur-[2px] cursor-pointer" onClick={() => setIsPlaying(true)}>
           <div className="bg-white/10 p-6 rounded-full border border-white/20 animate-pulse">
              <Play className="h-12 w-12 text-white fill-white" />
           </div>
           <p className="mt-4 text-white font-bold uppercase tracking-widest text-sm">Tap to Watch Slide Deck</p>
        </div>
      )}
    </div>
  );
}

import { Badge } from '@/components/ui/badge';
