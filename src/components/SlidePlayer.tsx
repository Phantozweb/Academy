'use client';

import { useState, useEffect, useCallback } from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Play, 
  Pause, 
  Maximize2, 
  Volume2,
  Settings,
  RotateCcw,
  Loader2,
  Lock,
  Info,
  Award
} from 'lucide-react';
import { Progress } from '@/components/ui/progress';

const SLIDE_COUNT = 11;
const BASE_URL = 'https://raw.githubusercontent.com/Phantozweb/focuslinks-assets/main/webinars/Beyond%20the%20Phoropter%3A%20Redefining%20the%20Role%20of%20the%20Modern%20Optometrist/Slideppt';

export function SlidePlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(1);
  const [progress, setProgress] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);
  const [volume, setVolume] = useState(80);

  const nextSlide = useCallback(() => {
    if (currentSlide === SLIDE_COUNT) {
      setIsPlaying(false);
      setProgress(100);
      return;
    }
    setCurrentSlide((prev) => prev + 1);
    setProgress(0);
  }, [currentSlide]);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isPlaying) {
      interval = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 100) {
            nextSlide();
            return 100;
          }
          // Approximately 10 seconds per slide for educational absorption
          return prev + 1; 
        });
      }, 100);
    }
    return () => clearInterval(interval);
  }, [isPlaying, nextSlide]);

  const handleRestart = () => {
    setCurrentSlide(1);
    setProgress(0);
    setIsPlaying(true);
  };

  return (
    <div className="relative aspect-video w-full bg-slate-950 rounded-2xl overflow-hidden shadow-2xl group border-4 border-white/10 ring-1 ring-primary/20">
      {/* Educational Image Layer */}
      <div className="relative h-full w-full flex items-center justify-center bg-black">
        {!isLoaded && (
          <div className="absolute inset-0 flex items-center justify-center z-10 bg-slate-950">
            <Loader2 className="h-8 w-8 text-primary animate-spin" />
          </div>
        )}
        <Image
          src={`${BASE_URL}/${currentSlide}.png`}
          alt={`Beyond the Phoropter - Slide ${currentSlide}`}
          fill
          className={`object-contain transition-opacity duration-700 ${isLoaded ? 'opacity-100' : 'opacity-0'}`}
          onLoadingComplete={() => setIsLoaded(true)}
          priority={currentSlide === 1}
        />
      </div>

      {/* Locked Control Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-between p-6">
        {/* Header Information */}
        <div className="flex justify-between items-start">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <Badge className="bg-secondary text-secondary-foreground font-black tracking-widest text-[10px] px-3">
                MODULE 1
              </Badge>
              <Badge variant="outline" className="border-white/20 text-white/60 text-[8px] font-bold">MANDATORY VIEWING</Badge>
            </div>
            <div className="flex items-center gap-2 text-white/60 text-[10px] font-bold uppercase tracking-tighter">
              <Lock className="h-3 w-3" /> Navigation Restricted for Certification
            </div>
          </div>
          <div className="flex gap-4 text-white/80">
            <Info className="h-4 w-4 cursor-pointer hover:text-secondary transition-colors" />
            <Settings className="h-4 w-4 cursor-pointer hover:text-secondary transition-colors" />
            <Maximize2 className="h-4 w-4 cursor-pointer hover:text-secondary transition-colors" />
          </div>
        </div>

        {/* Central Play/Pause Toggle */}
        <div className="flex items-center justify-center flex-grow">
          <Button 
            size="icon" 
            variant="ghost" 
            className="h-20 w-20 rounded-full bg-white/10 backdrop-blur-xl border border-white/20 hover:bg-white/20 text-white transition-all transform hover:scale-110 active:scale-95 shadow-2xl"
            onClick={() => setIsPlaying(!isPlaying)}
          >
            {isPlaying ? <Pause className="h-10 w-10 fill-current" /> : <Play className="h-10 w-10 fill-current ml-1" />}
          </Button>
        </div>

        {/* Playback Controls */}
        <div className="space-y-4">
          <div className="relative">
            <Progress value={progress} className="h-1 bg-white/10" />
            <div className="absolute top-0 left-0 h-1 bg-secondary shadow-[0_0_10px_rgba(74,209,209,0.5)] transition-all duration-300" style={{ width: `${progress}%` }} />
          </div>
          
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-6">
              <Button 
                size="icon" 
                variant="ghost" 
                className="text-white hover:text-secondary h-10 w-10 bg-white/5 rounded-full" 
                onClick={() => setIsPlaying(!isPlaying)}
              >
                {isPlaying ? <Pause className="h-5 w-5 fill-current" /> : <Play className="h-5 w-5 fill-current ml-0.5" />}
              </Button>
              
              <div className="text-white text-xs font-black font-mono tracking-tighter bg-white/5 px-3 py-1.5 rounded-md border border-white/10">
                SLIDE {String(currentSlide).padStart(2, '0')} <span className="text-white/30 mx-1">/</span> {SLIDE_COUNT}
              </div>
              
              <div className="hidden sm:flex items-center gap-3">
                <Volume2 className="h-4 w-4 text-white/60" />
                <div className="w-24 h-1 bg-white/10 rounded-full relative group/vol cursor-pointer" onClick={(e) => {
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
                className="text-white/60 hover:text-secondary text-[10px] font-bold uppercase tracking-widest gap-2" 
                onClick={handleRestart}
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
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/80 backdrop-blur-md cursor-pointer transition-all hover:bg-black/70 z-50" onClick={() => setIsPlaying(true)}>
           <div className="bg-primary/20 p-8 rounded-full border-2 border-primary/40 animate-pulse shadow-[0_0_50px_rgba(39,110,202,0.3)]">
              <Play className="h-16 w-16 text-white fill-white shadow-2xl" />
           </div>
           <div className="mt-8 text-center space-y-3">
             <p className="text-white font-black uppercase tracking-[0.4em] text-lg">Beyond the Phoropter</p>
             <div className="flex items-center justify-center gap-2">
                <Badge variant="secondary" className="text-[9px] font-bold uppercase tracking-widest px-2">Module 1</Badge>
                <span className="text-white/40 font-bold uppercase tracking-widest text-[10px]">The Identity Crisis</span>
             </div>
           </div>
        </div>
      )}

      {/* Completion Overlay */}
      {currentSlide === SLIDE_COUNT && progress === 100 && (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-primary/90 backdrop-blur-xl z-[60] text-white p-10 text-center animate-in fade-in zoom-in duration-500">
           <div className="h-20 w-20 bg-secondary rounded-full flex items-center justify-center mb-6 shadow-2xl">
              <Award className="h-10 w-10 text-white" />
           </div>
           <h3 className="text-3xl font-black uppercase tracking-tight mb-2">Module 1 Complete</h3>
           <p className="text-blue-100 max-w-md text-sm leading-relaxed mb-8">
             You have successfully viewed the "The Identity Crisis Behind the Phoropter". Enroll now to unlock Module 2 and complete your certification path.
           </p>
           <Button onClick={handleRestart} variant="secondary" className="font-bold uppercase tracking-widest rounded-full px-8 h-12">
             Replay Module 1
           </Button>
        </div>
      )}
    </div>
  );
}
