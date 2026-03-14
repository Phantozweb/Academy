'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Star, Send, CheckCircle2, Loader2 } from 'lucide-react';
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
  const { userData, isVerified } = useAcademyAuth();

  const handleSubmit = async () => {
    if (rating === 0) {
      toast({
        variant: "destructive",
        title: "Rating Required",
        description: "Please provide a clinical rating before submitting.",
      });
      return;
    }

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
        title: "Feedback Recorded",
        description: "Your professional perspective has been shared with the Academy.",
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
      <div className="bg-emerald-50 border border-emerald-100 p-8 rounded-[2rem] text-center space-y-4 animate-in fade-in zoom-in duration-500">
        <div className="h-16 w-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
          <CheckCircle2 className="h-8 w-8" />
        </div>
        <div className="space-y-1">
          <h3 className="font-black text-emerald-900 uppercase tracking-tight italic">Feedback Received</h3>
          <p className="text-sm text-emerald-700 font-medium">Thank you for contributing to clinical excellence.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white p-8 md:p-10 rounded-[2.5rem] border border-primary/5 shadow-xl space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1">
          <h3 className="text-xl font-black text-primary uppercase tracking-tighter italic">Professional Review</h3>
          <p className="text-xs text-muted-foreground font-medium uppercase tracking-widest">Rate your clinical experience with this module</p>
        </div>
        
        <div className="flex items-center gap-1">
          {[1, 2, 3, 4, 5].map((star) => (
            <button
              key={star}
              onMouseEnter={() => setHover(star)}
              onMouseLeave={() => setHover(0)}
              onClick={() => setRating(star)}
              className="p-1 transition-transform hover:scale-125 focus:outline-none"
            >
              <Star 
                className={cn(
                  "h-8 w-8 transition-colors",
                  (hover || rating) >= star 
                    ? "fill-secondary text-secondary" 
                    : "text-slate-200 fill-slate-50"
                )} 
              />
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-4">
        <div className="space-y-2">
          <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground ml-1">Comments or Clinical Insights (Optional)</label>
          <Textarea 
            placeholder="Share your thoughts on the professional positioning strategy..."
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            className="min-h-[120px] rounded-2xl border-2 border-slate-50 bg-slate-50 focus:bg-white transition-all font-medium text-sm p-5 resize-none"
          />
        </div>
        
        <Button 
          onClick={handleSubmit}
          disabled={isSubmitting || rating === 0}
          className="w-full h-14 bg-primary text-white hover:bg-primary/90 font-black uppercase tracking-widest rounded-2xl shadow-xl shadow-primary/10 transition-all active:scale-95"
        >
          {isSubmitting ? (
            <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Recording Review...</>
          ) : (
            <>Submit Professional Review <Send className="ml-2 h-4 w-4" /></>
          )}
        </Button>
      </div>

      <p className="text-[9px] text-center text-muted-foreground uppercase font-black tracking-widest italic border-t pt-6 opacity-40">
        Your feedback helps redefine modern optometry education.
      </p>
    </div>
  );
}
