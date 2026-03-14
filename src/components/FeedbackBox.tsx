'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Star, Send, CheckCircle2, Loader2, ChevronDown } from 'lucide-react';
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
  const { userData } = useAcademyAuth();

  const isExpanded = rating > 0;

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
      <div className="bg-emerald-50 border border-emerald-100 p-6 rounded-[1.5rem] text-center space-y-3 animate-in fade-in zoom-in duration-500">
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
      "bg-white border border-primary/5 shadow-xl transition-all duration-500 ease-in-out overflow-hidden",
      isExpanded ? "p-8 rounded-[2rem] space-y-6" : "p-4 rounded-[1.2rem] flex items-center justify-between"
    )}>
      <div className={cn("flex items-center gap-4", isExpanded && "flex-col md:flex-row md:items-center justify-between w-full")}>
        <div className="space-y-0.5">
          <h3 className={cn("font-black text-primary uppercase tracking-tighter italic", isExpanded ? "text-xl" : "text-sm")}>
            Professional Review
          </h3>
          {!isExpanded && <p className="text-[9px] text-muted-foreground font-bold uppercase tracking-widest">Rate this module</p>}
        </div>
        
        <div className="flex items-center gap-0.5">
          {[1, 2, 3, 4, 5].map((star) => (
            <button
              key={star}
              onMouseEnter={() => setHover(star)}
              onMouseLeave={() => setHover(0)}
              onClick={() => setRating(star)}
              className="p-0.5 transition-transform hover:scale-110 focus:outline-none"
            >
              <Star 
                className={cn(
                  "transition-colors",
                  isExpanded ? "h-7 w-7" : "h-5 w-5",
                  (hover || rating) >= star 
                    ? "fill-secondary text-secondary" 
                    : "text-slate-200 fill-slate-50"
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
              Add Professional Commentary (Optional)
            </label>
            <Textarea 
              placeholder="Share your thoughts on the clinical strategy or module positioning..."
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              className="min-h-[100px] rounded-xl border-2 border-slate-50 bg-slate-50 focus:bg-white transition-all font-medium text-xs p-4 resize-none"
            />
          </div>
          
          <div className="flex flex-col gap-3">
            <Button 
              onClick={handleSubmit}
              disabled={isSubmitting}
              className="w-full h-12 bg-primary text-white hover:bg-primary/90 font-black uppercase tracking-widest rounded-xl shadow-lg transition-all"
            >
              {isSubmitting ? (
                <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Recording...</>
              ) : (
                <>Submit Feedback <Send className="ml-2 h-4 w-4" /></>
              )}
            </Button>
            <button 
              onClick={() => setRating(0)}
              className="text-[9px] text-center text-muted-foreground hover:text-primary uppercase font-black tracking-widest transition-colors"
            >
              Cancel Review
            </button>
          </div>
        </div>
      )}

      {isExpanded && (
        <p className="text-[8px] text-center text-muted-foreground uppercase font-black tracking-widest italic border-t pt-4 opacity-30">
          Your insights shape the future of optometry education.
        </p>
      )}
    </div>
  );
}
