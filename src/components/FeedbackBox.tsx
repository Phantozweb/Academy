'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Star, Send, CheckCircle2, Loader2, Lock } from 'lucide-react';
import { trackAcademyEvent } from '@/app/actions/collectfa';
import { useAcademyAuth } from '@/hooks/use-academy-auth';
import { cn } from '@/lib/utils';
import { toast } from '@/hooks/use-toast';

export function FeedbackBox({ courseId }: { courseId: string }) {
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [comment, setComment] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const { isVerified, userData } = useAcademyAuth();

  const isExpanded = rating > 0 && isVerified;

  const handleStarClick = (star: number) => {
    if (!isVerified) {
      toast({
        variant: "destructive",
        title: "Verification Required",
        description: "Please verify your Academy access to provide professional feedback.",
      });
      return;
    }
    setRating(star);
  };

  const handleSubmit = async () => {
    if (rating === 0) return;

    setIsSubmitting(true);
    try {
      await trackAcademyEvent({
        type: 'FEEDBACK',
        courseId,
        metadata: {
          rating,
          comment
        }
      }, userData);
      
      setIsSubmitted(true);
      toast({
        title: "Professional Perspective Recorded",
        description: "Your insights have been securely transmitted to the Academy board.",
      });
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Transmission Error",
        description: "Could not sync feedback. Please try again later.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSubmitted) {
    return (
      <div className="bg-emerald-50 border border-emerald-100 p-6 rounded-[1.5rem] text-center space-y-3 animate-in fade-in zoom-in duration-500 shadow-sm">
        <div className="h-10 w-10 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
          <CheckCircle2 className="h-5 w-5" />
        </div>
        <div className="space-y-0.5">
          <h3 className="font-black text-emerald-900 uppercase text-xs tracking-tight italic">Feedback Received</h3>
          <p className="text-[10px] text-emerald-700 font-medium uppercase tracking-widest">Thank you for contributing to clinical excellence.</p>
        </div>
      </div>
    );
  }

  return (
    <div className={cn(
      "bg-white border border-primary/5 shadow-xl transition-all duration-500 ease-in-out overflow-hidden relative w-full",
      isExpanded ? "p-8 rounded-[2rem] space-y-6" : "p-6 rounded-[1.5rem]"
    )}>
      <div className={cn(
        "flex flex-col items-center gap-4 text-center",
        isExpanded && "md:flex-row md:items-center md:justify-between md:text-left"
      )}>
        <div className="space-y-1">
          <div className="flex items-center justify-center md:justify-start gap-2">
            <h3 className={cn("font-black text-primary uppercase tracking-tighter italic", isExpanded ? "text-xl" : "text-base")}>
              Rate this Masterclass
            </h3>
            {!isVerified && <Lock className="h-4 w-4 text-muted-foreground/30" />}
          </div>
          {!isExpanded && (
            <p className="text-[10px] text-muted-foreground font-bold uppercase tracking-widest">
              {isVerified ? "Contribute your professional perspective" : "Verify ID to provide feedback"}
            </p>
          )}
        </div>
        
        <div className="flex items-center gap-2">
          {[1, 2, 3, 4, 5].map((star) => (
            <button
              key={star}
              onMouseEnter={() => setHover(star)}
              onMouseLeave={() => setHover(0)}
              onClick={() => handleStarClick(star)}
              className={cn(
                "p-1 transition-all focus:outline-none",
                !isVerified ? "cursor-not-allowed opacity-40" : "hover:scale-110 active:scale-95"
              )}
            >
              <Star 
                className={cn(
                  "h-10 w-10 md:h-12 md:w-12 transition-colors",
                  (hover || rating) >= star 
                    ? "fill-secondary text-secondary" 
                    : "text-slate-100 fill-slate-50"
                )} 
              />
            </button>
          ))}
        </div>
      </div>

      {isExpanded && (
        <div className="space-y-4 animate-in slide-in-from-top-4 fade-in duration-500">
          <div className="space-y-2">
            <label className="text-[9px] font-black uppercase tracking-widest text-muted-foreground ml-1">
              Professional Commentary (Encrypted Transmission)
            </label>
            <Textarea 
              placeholder="Share your clinical assessment or strategic feedback on this module..."
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              className="min-h-[140px] rounded-xl border-2 border-slate-50 bg-slate-50 focus:bg-white transition-all font-medium text-xs md:text-sm p-4 resize-none shadow-inner"
            />
          </div>
          
          <div className="flex flex-col gap-3">
            <Button 
              onClick={handleSubmit}
              disabled={isSubmitting}
              className="w-full h-14 bg-primary text-white hover:bg-primary/90 font-black uppercase tracking-widest rounded-xl shadow-lg transition-all"
            >
              {isSubmitting ? (
                <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Transmitting...</>
              ) : (
                <>Submit Secure Review <Send className="ml-2 h-4 w-4" /></>
              )}
            </Button>
            <button 
              onClick={() => { setRating(0); setComment(''); }}
              className="text-[10px] text-center text-muted-foreground hover:text-primary uppercase font-black tracking-widest transition-colors py-2"
            >
              Discard and Collapse
            </button>
          </div>
        </div>
      )}

      {isExpanded && (
        <div className="pt-4 border-t border-slate-50 flex flex-col md:flex-row items-center justify-center gap-3">
           <div className="flex items-center gap-2">
             <div className="h-2 w-2 rounded-full bg-secondary animate-pulse" />
             <p className="text-[9px] text-muted-foreground uppercase font-black tracking-widest italic opacity-60">
               Authenticated Session
             </p>
           </div>
           <span className="hidden md:inline text-slate-200">|</span>
           <p className="text-[9px] text-muted-foreground uppercase font-black tracking-widest italic opacity-60">
             Linked to Verified ID: {userData?.membershipId}
           </p>
        </div>
      )}
    </div>
  );
}
