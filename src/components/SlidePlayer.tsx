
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
  Key
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { toast } from '@/hooks/use-toast';

const SLIDE_COUNT = 41; 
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
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const [membershipId, setMembershipId] = useState('');
  
  const playerRef = useRef<HTMLDivElement>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const objectUrlRef = useRef<string | null>(null);

  useEffect(() => {
    if (!audioRef.current) {
      audioRef.current = new Audio();
    }
  }, []);

  const loadAudioFromFetch = useCallback(async (slideIndex: number) => {
    // Only attempt to load audio for slides we have audio for (currently 1-11)
    if (slideIndex > 11) {
      setIsAudioLoading(false);
      if (audioRef.current) audioRef.current.src = "";
      return;
    }

    const filename = getAudioFilename(slideIndex);
    const url = `${AUDIO_BASE_URL}/${encodeURIComponent(filename)}`;
    
    setIsAudioLoading(true);
    try {
      const response = await fetch(url);
      if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
      const blob = await response.blob();
      
      if (objectUrlRef.current) URL.revokeObjectURL(objectUrlRef.current);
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
      console.warn(`Audio track ${filename} failed:`, error);
    } finally {
      setIsAudioLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!isUnlocked) return;
    loadAudioFromFetch(currentSlide).then(() => {
      if (isPlaying && audioRef.current?.src) {
        audioRef.current.play().catch(() => {});
      }
    });

    const audio = audioRef.current;
    if (!audio) return;

    const handleEnded = () => {
      if (currentSlide < SLIDE_COUNT) {
        handleNext();
      } else {
        setIsPlaying(false);
        setProgress(100);
      }
    };

    const handleTimeUpdate = () => {
      if (!audio.duration) return;
      const p = (audio.currentTime / audio.duration) * 100;
      setProgress(p);
    };

    audio.addEventListener('ended', handleEnded);
    audio.addEventListener('timeupdate', handleTimeUpdate);
    return () => {
      audio.removeEventListener('ended', handleEnded);
      audio.removeEventListener('timeupdate', handleTimeUpdate);
    };
  }, [currentSlide, loadAudioFromFetch, isPlaying, isUnlocked]);

  useEffect(() => {
    if (audioRef.current && !isAudioLoading && isUnlocked) {
      if (isPlaying) {
        if (audioRef.current.src) {
          audioRef.current.play().catch(() => setIsPlaying(false));
        }
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, isAudioLoading, isUnlocked]);

  const handleNext = () => {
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
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.currentTime = 0;
      }
    }
  };

  const handleRestart = () => {
    setCurrentSlide(1);
    setProgress(0);
    setIsPlaying(true);
    setIsSlideLoaded(false);
    if (audioRef.current) audioRef.current.currentTime = 0;
  };

  const handleUnlock = (e: React.FormEvent) => {
    e.preventDefault();
    if (membershipId.trim().length >= 4) {
      setIsUnlocked(true);
      setIsPlaying(true);
      setShowLogin(false);
      toast({ title: "Access Granted", description: "Academy Membership verified." });
    } else {
      toast({ variant: "destructive", title: "Invalid ID", description: "Please enter a valid Academy ID." });
    }
  };

  return (
    <div ref={playerRef} className={cn("relative aspect-video w-full bg-slate-950 rounded-[2.5rem] overflow-hidden shadow-2xl group border-4 border-white", isFullscreen && "rounded-none border-0")}>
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
          className={cn("object-contain transition-all duration-700", (isSlideLoaded || !isUnlocked) ? 'opacity-100 scale-100' : 'opacity-0 scale-95')} 
          onLoadingComplete={() => setIsSlideLoaded(true)} 
          priority 
        />
      </div>

      {!isUnlocked && (
        <div className="absolute inset-0 bg-black/80 backdrop-blur-sm z-[50] flex items-center justify-center">
          {!showLogin ? (
            <Button onClick={() => setShowLogin(true)} className="h-28 w-28 rounded-full bg-primary hover:bg-primary/90 shadow-[0_0_60px_rgba(39,110,202,0.8)] transition-all hover:scale-110 active:scale-95">
              <Play className="h-12 w-12 fill-white text-white" />
            </Button>
          ) : (
            <div className="bg-white p-10 rounded-[2rem] shadow-2xl w-full max-w-sm mx-4 space-y-6">
              <div className="text-center space-y-2">
                <div className="h-12 w-12 bg-primary/10 rounded-2xl flex items-center justify-center text-primary mx-auto"><Key className="h-6 w-6" /></div>
                <h3 className="text-xl font-black text-primary uppercase tracking-tighter">Membership Access</h3>
                <p className="text-xs text-muted-foreground font-medium">Verify your Academy ID to begin</p>
              </div>
              <form onSubmit={handleUnlock} className="space-y-4">
                <Input placeholder="Academy ID" value={membershipId} onChange={(e) => setMembershipId(e.target.value)} className="h-12 rounded-xl border-primary/10 text-center font-bold uppercase" />
                <Button type="submit" className="w-full h-12 rounded-xl bg-primary font-black uppercase tracking-widest shadow-lg">Begin Masterclass</Button>
                <Button type="button" variant="ghost" onClick={() => setShowLogin(false)} className="w-full text-[10px] font-black uppercase text-muted-foreground">Cancel</Button>
              </form>
            </div>
          )}
        </div>
      )}

      {isUnlocked && (
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-between p-8">
          <div className="flex justify-between items-start">
            <div className="flex gap-2">
              <Badge className="bg-secondary text-secondary-foreground font-black tracking-widest text-[11px] px-4 py-1 rounded-full uppercase">Masterclass</Badge>
              <Badge variant="outline" className="border-white/20 text-white/60 font-black tracking-widest text-[11px] px-4 py-1 rounded-full uppercase">Verified</Badge>
            </div>
            <Button size="icon" variant="ghost" className="text-white/80" onClick={() => { if (!playerRef.current) return; document.fullscreenElement ? document.exitFullscreen() : playerRef.current.requestFullscreen(); }}><Maximize2 className="h-5 w-5" /></Button>
          </div>
          
          <div className="space-y-6">
            <div className="w-full h-1.5 bg-white/10 rounded-full relative overflow-hidden">
              <div className="absolute top-0 left-0 h-full bg-secondary transition-all" style={{ width: `${progress}%` }} />
            </div>
            
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <Button size="icon" variant="ghost" className="text-white h-10 w-10 bg-white/5 rounded-full hover:bg-white/20" onClick={handlePrev} disabled={currentSlide === 1}>
                  <ChevronLeft className="h-5 w-5" />
                </Button>
                <Button size="icon" variant="ghost" className="text-white h-12 w-12 bg-white/10 rounded-full hover:bg-white/20 scale-110" onClick={() => setIsPlaying(!isPlaying)}>
                  {isPlaying ? <Pause className="h-6 w-6 fill-current" /> : <Play className="h-6 w-6 fill-current ml-1" />}
                </Button>
                <Button size="icon" variant="ghost" className="text-white h-10 w-10 bg-white/5 rounded-full hover:bg-white/20" onClick={handleNext} disabled={currentSlide === SLIDE_COUNT}>
                  <ChevronRight className="h-5 w-5" />
                </Button>
              </div>
              
              <div className="flex items-center gap-4">
                <div className="text-white text-[10px] font-black bg-white/10 px-4 py-2 rounded-xl uppercase tracking-widest">Slide {currentSlide} / {SLIDE_COUNT}</div>
                <Button variant="ghost" className="text-white/60 text-[10px] font-black uppercase hover:text-white" onClick={handleRestart}><RotateCcw className="h-3 w-3 mr-2" /> Restart</Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
