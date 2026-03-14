'use client';

import { useState, use, useEffect, useCallback, useMemo, useRef } from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { courses } from '@/lib/courses';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { SlidePlayer } from '@/components/SlidePlayer';
import { CountdownTimer } from '@/components/CountdownTimer';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { toast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';
import { 
  Clock, 
  BarChart, 
  ChevronRight, 
  CheckCircle2, 
  FileText,
  Award,
  Calendar,
  Target,
  BookOpen,
  Info,
  Layers,
  Sparkles,
  AlertCircle,
  Send,
  Check,
  ShieldCheck,
  Lock,
  Download,
  Loader2,
  BadgeCheck
} from 'lucide-react';
import { sendReservationToDiscord } from '@/app/actions/push-marketing';
import { useAcademyAuth } from '@/hooks/use-academy-auth';
import html2canvas from 'html2canvas';

export default function CoursePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const course = courses.find(c => c.id === id);
  const { isVerified, userData } = useAcademyAuth();
  
  const [isReserveOpen, setIsReserveOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isReserved, setIsReserved] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '' });
  const [unlockedModules, setUnlockedModules] = useState<number[]>([1]);
  const [isCourseComplete, setIsCourseComplete] = useState(false);
  const [isClaiming, setIsClaiming] = useState(false);
  const [hasClaimed, setHasClaimed] = useState(false);
  const [certMeta, setCertMeta] = useState<{ id: string; date: string } | null>(null);
  const certRef = useRef<HTMLDivElement>(null);

  // Initialize certificate meta on mount to avoid hydration mismatch
  useEffect(() => {
    setCertMeta({
      id: `FL-${new Date().getFullYear()}-OPT-${Math.floor(100 + Math.random() * 900)}`,
      date: new Date().toLocaleDateString('en-US', {
        month: 'long',
        day: 'numeric',
        year: 'numeric'
      })
    });
  }, []);

  const checkProgress = useCallback(() => {
    if (!course) return;
    const key = `academy-progress-${course.id}`;
    const progressData = JSON.parse(localStorage.getItem(key) || '{"unlocked": [1]}');
    setUnlockedModules(progressData.unlocked);

    // Check if course is actually completed
    const completionFlag = localStorage.getItem(`academy-completed-${course.id}`);
    if (completionFlag === "true") {
      setIsCourseComplete(true);
    }
  }, [course]);

  useEffect(() => {
    checkProgress();
    window.addEventListener('academy-progress-update', checkProgress);
    return () => window.removeEventListener('academy-progress-update', checkProgress);
  }, [checkProgress]);

  if (!course) {
    notFound();
  }

  const handleDownloadJpeg = async () => {
    if (!certRef.current) return;
    
    setIsClaiming(true);
    try {
      const canvas = await html2canvas(certRef.current, {
        scale: 3, // High quality scale
        useCORS: true,
        backgroundColor: '#fcfcfc',
        logging: false,
      });
      
      const link = document.createElement('a');
      link.download = `Focuslinks-Certificate-${userData?.name || 'Professional'}.jpg`;
      link.href = canvas.toDataURL('image/jpeg', 0.95);
      link.click();
      
      setHasClaimed(true);
      toast({
        title: "Certificate Downloaded",
        description: "Your professional high-quality credential has been saved.",
      });
    } catch (error) {
      console.error('JPEG Generation failed:', error);
      toast({
        variant: "destructive",
        title: "Generation Error",
        description: "Could not render high-quality image. Please try again.",
      });
    } finally {
      setIsClaiming(false);
    }
  };

  async function handleReservation(e: React.FormEvent) {
    e.preventDefault();
    setIsSubmitting(true);

    if (!("Notification" in window)) {
      toast({
        variant: "destructive",
        title: "Unsupported Browser",
        description: "Your browser doesn't support the Academy notification system.",
      });
      setIsSubmitting(false);
      return;
    }

    const permission = await Notification.requestPermission();
    
    if (permission !== "granted") {
      toast({
        variant: "destructive",
        title: "Permission Required",
        description: "Please enable notifications to secure your exclusive access.",
      });
      setIsSubmitting(false);
      return;
    }

    const notificationId = `focus-${Math.random().toString(36).substring(2, 9)}`;

    try {
      const registration = await navigator.serviceWorker.ready;
      let pushSubscription = null;
      
      try {
        pushSubscription = await registration.pushManager.getSubscription();
        if (!pushSubscription) {
          pushSubscription = await registration.pushManager.subscribe({
            userVisibleOnly: true,
          });
        }
      } catch (subErr) {
        console.warn("Remote push subscription pending:", subErr);
      }

      await sendReservationToDiscord({
        name: formData.name,
        email: formData.email,
        courseTitle: course.title,
        subscription: pushSubscription ? pushSubscription.toJSON() : null,
        notificationId: notificationId
      });

      setTimeout(async () => {
        setIsSubmitting(false);
        setIsReserved(true);
        
        const title = "Focuslinks Academy 🎓";
        const options = {
          body: `SPOT SECURED: Your exclusive access for "${course.title}" is confirmed. Check back March 28!`,
          icon: "https://picsum.photos/seed/focus-logo/256/256",
          badge: "https://picsum.photos/seed/focus-badge/128/128",
          tag: "academy-launch-reservation",
          requireInteraction: true,
          data: {
            url: window.location.origin + '/courses',
            notificationId: notificationId
          }
        };

        if (registration && 'showNotification' in registration) {
          await registration.showNotification(title, options);
        } else {
          new Notification(title, options);
        }

        toast({
          title: "Exclusive Access Verified!",
          description: "Welcome to the Exclusive Intake.",
        });
      }, 3000);

    } catch (err) {
      setIsSubmitting(false);
      toast({
        variant: "destructive",
        title: "Connection Failed",
        description: "Could not sync with Academy marketing servers.",
      });
    }
  }

  const studentName = userData?.name || 'Verified Professional';
  const completionDate = certMeta?.date || '...';
  const credentialId = certMeta?.id || '...';

  return (
    <div className="flex flex-col min-h-screen bg-slate-50/50">
      {/* Hidden Certificate Template for JPEG Capture */}
      <div style={{ position: 'absolute', left: '-9999px', top: '-9999px' }}>
        <div 
          ref={certRef} 
          className="certificate" 
          style={{ 
            width: '1280px', 
            height: '720px', 
            backgroundColor: '#fcfcfc', 
            position: 'relative', 
            overflow: 'hidden', 
            display: 'flex',
            fontFamily: "'Montserrat', sans-serif"
          }}
        >
          {/* Certificate Inline Styles for Capture */}
          <style>{`
            @import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@300;400;500;700;800&family=Cinzel:wght@600;700&display=swap');
            .cert-color-bar {
              position: absolute;
              left: 0;
              top: 0;
              width: 12px;
              height: 100%;
              background: linear-gradient(to bottom, #0050d2 0%, #0050d2 60%, #D4AF37 60%, #D4AF37 100%);
              z-index: 10;
            }
            .cert-graphic-container {
              position: absolute;
              right: 0;
              top: 0;
              width: 50%;
              height: 100%;
              overflow: hidden;
              z-index: 1;
            }
            .cert-circle-1 {
              position: absolute;
              top: -100px;
              right: -150px;
              width: 600px;
              height: 600px;
              border-radius: 50%;
              background: linear-gradient(135deg, rgba(0, 80, 210, 0.05), rgba(0, 80, 210, 0));
              border: 2px solid rgba(0, 80, 210, 0.1);
            }
            .cert-circle-2 {
              position: absolute;
              bottom: -200px;
              right: 100px;
              width: 700px;
              height: 700px;
              border-radius: 50%;
              border: 4px solid rgba(212, 175, 55, 0.1);
            }
            .cert-circle-3 {
              position: absolute;
              top: 50%;
              right: -50px;
              transform: translateY(-50%);
              width: 400px;
              height: 400px;
              border-radius: 50%;
              background: rgba(0, 80, 210, 0.02);
              border: 1px dashed rgba(18, 18, 18, 0.1);
            }
            .cert-content {
              padding: 70px 80px 70px 100px;
              width: 100%;
              height: 100%;
              box-sizing: border-box;
              position: relative;
              z-index: 2;
              display: flex;
              flex-direction: column;
            }
            .cert-logo {
              font-size: 34px;
              letter-spacing: -1px;
              line-height: 1;
              display: flex;
              flex-direction: column;
            }
            .cert-logo-text { display: flex; }
            .cert-focus { color: #0050d2; font-weight: 800; }
            .cert-links { color: #121212; font-weight: 800; }
            .cert-academy {
              color: #D4AF37;
              font-size: 13px;
              font-weight: 700;
              letter-spacing: 5px;
              text-transform: uppercase;
              margin-top: 6px;
              margin-left: 2px;
            }
            .cert-label-small {
              font-size: 16px;
              color: #0050d2;
              text-transform: uppercase;
              letter-spacing: 4px;
              font-weight: 700;
              margin-bottom: 10px;
            }
            .cert-title {
              font-family: 'Cinzel', serif;
              font-size: 56px;
              font-weight: 700;
              color: #121212;
              line-height: 1;
              margin-bottom: 30px;
            }
            .cert-presented {
              font-size: 14px;
              color: #666;
              text-transform: uppercase;
              letter-spacing: 2px;
              margin-bottom: 15px;
            }
            .cert-name {
              font-size: 48px;
              font-weight: 800;
              color: #0050d2;
              margin-bottom: 25px;
              border-bottom: 2px solid rgba(0, 80, 210, 0.2);
              padding-bottom: 10px;
              display: inline-block;
              min-width: 500px;
            }
            .cert-reason {
              font-size: 16px;
              color: #444;
              font-weight: 400;
              margin-bottom: 10px;
            }
            .cert-course-title {
              font-size: 30px;
              font-weight: 800;
              color: #121212;
              line-height: 1.3;
              max-width: 800px;
              margin-top: 5px;
            }
            .cert-course-subtitle {
              font-weight: 400;
              color: #555;
            }
            .cert-footer {
              margin-top: auto;
              display: flex;
              justify-content: space-between;
              align-items: flex-end;
              border-top: 1px solid rgba(0,0,0,0.08);
              padding-top: 30px;
            }
            .cert-credential-grid {
              display: flex;
              gap: 60px;
            }
            .cert-cred-item { display: flex; flex-direction: column; }
            .cert-cred-label {
              font-size: 10px;
              color: #888;
              text-transform: uppercase;
              letter-spacing: 2px;
              font-weight: 600;
              margin-bottom: 5px;
            }
            .cert-cred-value {
              font-size: 16px;
              color: #121212;
              font-weight: 700;
            }
            .cert-seal {
              width: 90px;
              height: 90px;
              background: #121212;
              border-radius: 8px;
              transform: rotate(45deg);
              display: flex;
              justify-content: center;
              align-items: center;
              box-shadow: 0 15px 30px rgba(0,0,0,0.2);
              margin-right: 30px;
              margin-bottom: 10px;
            }
            .cert-seal-inner {
              transform: rotate(-45deg);
              color: #D4AF37;
              text-align: center;
              line-height: 1.2;
            }
            .cert-seal-inner .fa { font-size: 28px; font-weight: 800; }
            .cert-seal-inner .yr { font-size: 10px; letter-spacing: 2px; }
            .cert-learn-more {
              position: absolute;
              top: 70px;
              right: 80px;
              font-size: 14px;
              color: #666;
              font-weight: 500;
              background: rgba(0, 80, 210, 0.05);
              padding: 10px 20px;
              border-radius: 30px;
              border: 1px solid rgba(0, 80, 210, 0.1);
            }
            .cert-learn-more strong { color: #0050d2; font-weight: 700; }
          `}</style>
          <div className="cert-color-bar"></div>
          <div className="cert-graphic-container">
            <div className="cert-circle-1"></div>
            <div className="cert-circle-2"></div>
            <div className="cert-circle-3"></div>
          </div>
          <div className="cert-content">
            <div className="cert-logo">
              <div className="cert-logo-text">
                <span className="cert-focus">Focus</span><span className="cert-links">links</span>
              </div>
              <div className="cert-academy">Academy</div>
            </div>
            <div className="cert-learn-more">
              Learn more at <strong>focuslinks.in</strong>
            </div>
            <div className="cert-label-small">Official Credential</div>
            <div className="cert-title">Certificate of Completion</div>
            <div className="cert-presented">Awarded To</div>
            <div className="cert-name">{studentName}</div>
            <div className="cert-reason">For demonstrating expertise and completing the masterclass:</div>
            <div className="cert-course-title">
              {course.title.split(': ')[0]}:<br />
              <span className="cert-course-subtitle">{course.title.split(': ')[1] || ''}</span>
            </div>
            <div className="cert-footer">
              <div className="cert-credential-grid">
                <div className="cert-cred-item">
                  <span className="cert-cred-label">Date of Completion</span>
                  <span className="cert-cred-value">{completionDate}</span>
                </div>
                <div className="cert-cred-item">
                  <span className="cert-cred-label">Issuing Authority</span>
                  <span className="cert-cred-value" style={{ color: '#0050d2' }}>Focuslinks Academy</span>
                </div>
                <div className="cert-cred-item">
                  <span className="cert-cred-label">Credential ID</span>
                  <span className="cert-cred-value">{credentialId}</span>
                </div>
              </div>
              <div className="cert-seal">
                <div className="cert-seal-inner">
                  <div className="fa">FA</div>
                  <div className="yr">CERT</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Course",
          "name": course.title,
          "description": course.shortDescription,
          "provider": {
            "@type": "Organization",
            "name": "Focuslinks Academy",
            "sameAs": "https://focuslinks.in"
          },
          "courseCode": course.id,
          "educationalLevel": course.level,
          "abstract": course.shortDescription,
          "hasCourseInstance": {
            "@type": "CourseInstance",
            "courseMode": "Online",
            "duration": "PT1H",
            "courseWorkload": "PT1H"
          }
        }) }}
      />
      
      <section className="bg-primary pt-12 pb-24 px-4 md:px-8 border-b border-primary/10">
        <div className="container mx-auto">
          <div className="flex items-center gap-2 text-sm text-blue-100/60 mb-8">
            <Link href="/" className="hover:text-white transition-colors font-bold uppercase tracking-widest text-[10px]">Home</Link>
            <ChevronRight className="h-3 w-3" />
            <Link href="/courses" className="hover:text-white transition-colors font-bold uppercase tracking-widest text-[10px]">Courses</Link>
            <ChevronRight className="h-3 w-3" />
            <span className="text-white font-black truncate uppercase tracking-widest text-[10px]">{course.title}</span>
          </div>

          <div className="max-w-4xl space-y-6">
            <div className="flex flex-wrap gap-3">
              <Badge className="bg-secondary text-secondary-foreground font-black tracking-widest text-[10px] px-4 py-1 uppercase">
                MASTERCLASS
              </Badge>
              <Badge variant="outline" className="border-blue-400/30 text-blue-100 font-bold uppercase tracking-[0.2em] text-[10px]">
                EXCLUSIVE ACCESS
              </Badge>
            </div>
            
            <h1 className="text-3xl md:text-5xl lg:text-6xl font-black text-white leading-[1.1] uppercase tracking-tighter">
              {course.title}
            </h1>
            
            <p className="text-lg md:text-xl text-blue-100/80 font-medium leading-relaxed max-w-2xl">
              {course.shortDescription}
            </p>

            <div className="flex flex-wrap items-center gap-6 pt-4 border-t border-white/10">
              <div className="flex items-center gap-2 text-white/70 text-xs font-black uppercase tracking-widest">
                <Clock className="h-4 w-4 text-secondary" /> {course.duration}
              </div>
              <div className="flex items-center gap-2 text-white/70 text-xs font-black uppercase tracking-widest">
                <BarChart className="h-4 w-4 text-secondary" /> {course.level} Level
              </div>
              <div className="flex items-center gap-2 text-white/70 text-xs font-black uppercase tracking-widest">
                <Award className="h-4 w-4 text-secondary" /> Professional Certification
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="container mx-auto px-4 md:px-8 -mt-12 pb-24 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-8 space-y-8 w-full min-w-0">
            <div className="w-full shadow-2xl rounded-[2.5rem] overflow-hidden bg-black border-4 border-white">
              <SlidePlayer courseId={course.id} />
            </div>

            <Tabs defaultValue="overview" className="w-full">
              <TabsList className="bg-white p-1 rounded-2xl border shadow-sm h-14 md:h-16 w-full grid grid-cols-3 mb-6 overflow-hidden">
                <TabsTrigger value="overview" className="rounded-xl font-black uppercase tracking-widest text-[9px] md:text-xs data-[state=active]:bg-primary data-[state=active]:text-white">
                  <Info className="h-3.5 w-3.5 mr-2" /> Overview
                </TabsTrigger>
                <TabsTrigger value="curriculum" className="rounded-xl font-black uppercase tracking-widest text-[9px] md:text-xs data-[state=active]:bg-primary data-[state=active]:text-white">
                  <Layers className="h-3.5 w-3.5 mr-2" /> Curriculum
                </TabsTrigger>
                <TabsTrigger value="outcomes" className="rounded-xl font-black uppercase tracking-widest text-[9px] md:text-xs data-[state=active]:bg-primary data-[state=active]:text-white">
                  <Target className="h-3.5 w-3.5 mr-2" /> Outcomes
                </TabsTrigger>
              </TabsList>

              <TabsContent value="overview" className="space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-500">
                <div className="bg-white p-8 md:p-12 rounded-[2.5rem] border border-primary/5 shadow-xl space-y-10">
                  <div className="space-y-6">
                    <h2 className="text-2xl md:text-3xl font-black text-primary uppercase tracking-tighter italic">Webinar Overview</h2>
                    <div className="space-y-4 text-muted-foreground text-base md:text-lg leading-relaxed font-medium">
                      {course.longDescription.split('\n\n').map((paragraph, idx) => (
                        <p key={idx}>{paragraph}</p>
                      ))}
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="p-8 rounded-3xl bg-slate-50 border border-primary/5 space-y-4">
                      <div className="h-12 w-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary">
                        <Target className="h-6 w-6" />
                      </div>
                      <h3 className="font-black text-primary uppercase text-sm tracking-tight">Strategic Objective</h3>
                      <p className="text-sm text-muted-foreground">Transform clinical expertise into professional authority and clear identity.</p>
                    </div>
                    <div className="p-8 rounded-3xl bg-slate-50 border border-primary/5 space-y-4">
                      <div className="h-12 w-12 rounded-2xl bg-secondary/10 flex items-center justify-center text-secondary">
                        <BookOpen className="h-6 w-6" />
                      </div>
                      <h3 className="font-black text-primary uppercase text-sm tracking-tight">Clinical Evidence</h3>
                      <p className="text-sm text-muted-foreground">Built on real-world clinical data and professional positioning research.</p>
                    </div>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="curriculum" className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-500">
                {course.curriculum.map((item, i) => {
                  const isUnlocked = unlockedModules.includes(i + 1);
                  return (
                    <div key={i} className={cn(
                      "p-6 md:p-8 rounded-[2rem] border transition-all",
                      !isUnlocked ? 'bg-muted/40 border-dashed opacity-60' : 'bg-white border-primary/10 shadow-lg'
                    )}>
                      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                        <div className="flex items-start gap-5">
                          <div className={cn(
                            "h-14 w-14 rounded-2xl flex items-center justify-center font-black text-lg",
                            !isUnlocked ? 'bg-muted text-muted-foreground' : 'bg-primary text-white'
                          )}>
                            {!isUnlocked ? <Lock className="h-6 w-6" /> : (i + 1)}
                          </div>
                          <div className="space-y-1">
                            <span className="text-[9px] font-black uppercase tracking-[0.2em] text-secondary">{item.duration}</span>
                            <h3 className="font-black text-lg uppercase tracking-tighter text-primary">{item.title}</h3>
                            <p className="text-sm text-muted-foreground">{item.description}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </TabsContent>

              <TabsContent value="outcomes" className="space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-500">
                <div className="flex flex-col gap-8">
                  <div className="bg-slate-900 text-white p-8 md:p-12 rounded-[2.5rem] shadow-2xl space-y-8 w-full">
                    <div className="space-y-2">
                      <Badge className="bg-secondary text-secondary-foreground font-black text-[10px] tracking-widest uppercase">Verified Outcomes</Badge>
                      <h2 className="text-3xl md:text-4xl font-black uppercase tracking-tighter text-white">Learning <span className="text-secondary italic">Outcomes</span></h2>
                      <p className="text-blue-100/60 text-xs font-bold uppercase tracking-wider">By the end of this webinar, participants will be able to:</p>
                    </div>
                    <div className="grid grid-cols-1 gap-4">
                      {course.objectives.map((obj, i) => {
                        const [title, description] = obj.split(': ');
                        return (
                          <div key={i} className="flex flex-col gap-3 p-6 rounded-3xl bg-white/5 border border-white/10 hover:border-secondary/30 transition-colors group">
                            <div className="flex items-center gap-3">
                              <div className="h-10 w-10 rounded-xl bg-secondary/10 flex items-center justify-center text-secondary group-hover:scale-110 transition-transform">
                                <CheckCircle2 className="h-5 w-5" />
                              </div>
                              <span className="text-sm font-black text-secondary uppercase tracking-tight italic">{title}</span>
                            </div>
                            {description && <span className="text-xs font-medium text-slate-300 leading-relaxed">{description}</span>}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                  
                  <div className="bg-white p-8 md:p-12 rounded-[2.5rem] border border-primary/10 shadow-xl space-y-8 w-full">
                    <div className="flex flex-col md:flex-row items-start gap-8">
                      <div className="h-24 w-24 md:h-32 md:w-32 rounded-[2rem] bg-primary/5 flex items-center justify-center text-primary shrink-0 border border-primary/10">
                        <Award className="h-12 w-12 md:h-16 md:w-16" />
                      </div>
                      <div className="space-y-6 flex-grow">
                        <div className="space-y-2">
                          <h3 className="font-black text-2xl md:text-3xl text-primary uppercase tracking-tighter italic">Professional Certification</h3>
                          <p className="text-sm md:text-lg text-muted-foreground font-medium leading-relaxed max-w-2xl">
                            Upon successful completion of all modules, you are eligible for the <strong>Focuslinks Academy Verified Certificate</strong>. This documents your mastery of professional positioning and identity strategy.
                          </p>
                        </div>
                        
                        <div className="pt-2">
                          {!hasClaimed ? (
                            <div className="flex flex-col gap-4">
                              <Button 
                                onClick={handleDownloadJpeg}
                                disabled={!isCourseComplete || isClaiming}
                                className={cn(
                                  "h-16 px-10 rounded-2xl text-base font-black uppercase tracking-widest transition-all",
                                  isCourseComplete 
                                    ? "bg-secondary text-secondary-foreground hover:bg-secondary/90 shadow-xl shadow-secondary/20" 
                                    : "bg-muted text-muted-foreground cursor-not-allowed border border-dashed border-muted-foreground/20"
                                )}
                              >
                                {isClaiming ? (
                                  <>Generating High-Res JPEG... <Loader2 className="ml-2 h-5 w-5 animate-spin" /></>
                                ) : isCourseComplete ? (
                                  <>Claim My Certificate <Award className="ml-2 h-5 w-5" /></>
                                ) : (
                                  <>Complete All Modules to Unlock <Lock className="ml-2 h-4 w-4" /></>
                                )}
                              </Button>
                              {!userData && (
                                <p className="text-[10px] font-black text-muted-foreground uppercase tracking-widest text-center md:text-left">
                                  Requirement: Professional Identity Verification Required
                                </p>
                              )}
                              {isVerified && !isCourseComplete && (
                                <p className="text-[10px] font-black text-secondary uppercase tracking-widest text-center md:text-left flex items-center gap-1">
                                  <BadgeCheck className="h-3 w-3" /> Status: Progress Recorded
                                </p>
                              )}
                            </div>
                          ) : (
                            <div className="p-6 rounded-2xl bg-emerald-50 border border-emerald-100 flex items-center justify-between gap-4 animate-in fade-in slide-in-from-left-4 duration-500">
                              <div className="flex items-center gap-4">
                                <div className="h-12 w-12 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center">
                                  <Check className="h-6 w-6 stroke-[3px]" />
                                </div>
                                <div className="space-y-0.5">
                                  <p className="text-sm font-black text-emerald-900 uppercase tracking-tight">Course Completed</p>
                                  <p className="text-xs font-medium text-emerald-700">Certificate has been downloaded for your records.</p>
                                </div>
                              </div>
                              <Button 
                                size="sm" 
                                variant="outline" 
                                onClick={handleDownloadJpeg}
                                className="border-emerald-200 text-emerald-700 hover:bg-emerald-100 font-black uppercase tracking-widest text-[10px]"
                              >
                                Redownload JPEG <Download className="ml-2 h-3 w-3" />
                              </Button>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                    <div className="pt-8 border-t border-slate-100 flex items-center justify-center md:justify-start gap-3 text-[10px] md:text-xs font-black uppercase tracking-[0.3em] text-secondary italic">
                      <ShieldCheck className="h-5 w-5" /> Global Recognition Verified
                    </div>
                  </div>
                </div>
              </TabsContent>
            </Tabs>
          </div>

          <div className="lg:col-span-4 space-y-6 w-full">
            <div className="sticky top-24 space-y-6">
              <Card className="shadow-2xl border-primary/10 overflow-hidden rounded-[2.5rem] bg-white">
                <CardHeader className="bg-primary text-white p-10 text-center space-y-4">
                  <div className="text-[10px] font-black text-blue-200 uppercase tracking-[0.3em]">Exclusive Access Offer</div>
                  <div className="text-5xl font-black text-secondary uppercase italic">Free</div>
                  <div className="pt-6 border-t border-white/10">
                    <p className="text-[9px] uppercase font-black text-secondary mb-3 tracking-[0.2em]">Launch Countdown</p>
                    <CountdownTimer />
                  </div>
                </CardHeader>
                <CardContent className="p-10 space-y-8">
                  <div className="bg-amber-50 border border-amber-200 p-4 rounded-2xl flex items-start gap-3">
                    <AlertCircle className="h-5 w-5 text-amber-600 shrink-0" />
                    <p className="text-[10px] font-bold text-amber-900 leading-relaxed uppercase tracking-tight">
                      Limited Time: Free access ends soon. Course moves to paid section after March 28 launch. 
                      <span className="block mt-1 font-black underline italic">First come, first served.</span>
                    </p>
                  </div>

                  <div className="space-y-5">
                    {[
                      { icon: <Award className="h-4 w-4" />, label: "Certification", val: "Professional" },
                      { icon: <Calendar className="h-4 w-4" />, label: "Starts On", val: "March 28, 2026" },
                      { icon: <FileText className="h-4 w-4" />, label: "Resource Kit", val: "Included" }
                    ].map((item, idx) => (
                      <div key={idx} className="flex items-center justify-between text-sm">
                        <span className="text-muted-foreground flex items-center gap-3 font-bold">
                          <span className="text-secondary">{item.icon}</span> {item.label}
                        </span>
                        <span className="font-black text-primary uppercase text-[10px] tracking-widest">{item.val}</span>
                      </div>
                    ))}
                  </div>
                  
                  <Dialog open={isReserveOpen} onOpenChange={setIsReserveOpen}>
                    <DialogTrigger asChild>
                      <Button className="w-full bg-secondary text-secondary-foreground hover:bg-secondary/90 h-16 rounded-2xl text-base shadow-xl font-black uppercase tracking-widest transition-transform hover:scale-[1.02]">
                        Secure Exclusive Access
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="sm:max-w-[425px] rounded-[2rem]">
                      {!isReserved ? (
                        <>
                          <DialogHeader className="space-y-3">
                            <DialogTitle className="text-2xl font-black text-primary uppercase tracking-tighter italic">Secure Exclusive Access</DialogTitle>
                            <DialogDescription className="text-muted-foreground font-medium">
                              Register to secure free access for the exclusive class before the March 28 launch. We'll notify you as soon as the doors open.
                            </DialogDescription>
                          </DialogHeader>
                          <form onSubmit={handleReservation} className="space-y-6 py-4">
                            <div className="space-y-4">
                              <div className="space-y-2">
                                <Label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Full Name</Label>
                                <Input 
                                  placeholder="Dr. Jane Doe" 
                                  required 
                                  className="h-12 rounded-xl border-primary/10 bg-slate-50 font-bold"
                                  value={formData.name}
                                  onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                                />
                              </div>
                              <div className="space-y-2">
                                <Label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Professional Email</Label>
                                <Input 
                                  type="email" 
                                  placeholder="jane@clinic.com" 
                                  required 
                                  className="h-12 rounded-xl border-primary/10 bg-slate-50 font-bold"
                                  value={formData.email}
                                  onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                                />
                              </div>
                            </div>
                            <Button type="submit" disabled={isSubmitting} className="w-full h-14 bg-primary text-white font-black uppercase tracking-widest rounded-xl">
                              {isSubmitting ? "Syncing Identity..." : "Confirm My Access"} <Send className="ml-2 h-4 w-4" />
                            </Button>
                          </form>
                        </>
                      ) : (
                        <div className="py-12 text-center space-y-6">
                          <div className="h-20 w-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4 animate-in zoom-in duration-500">
                            <Check className="h-10 w-10 stroke-[3px]" />
                          </div>
                          <div className="space-y-2">
                            <h3 className="text-2xl font-black text-primary uppercase tracking-tighter italic">Access Secured</h3>
                            <p className="text-muted-foreground font-medium">
                              You are now a verified exclusive member. 
                              <span className="block mt-2 font-bold text-secondary">A test alert has been sent to your browser.</span>
                            </p>
                          </div>
                        </div>
                      )}
                    </DialogContent>
                  </Dialog>
                  
                  <p className="text-[9px] font-black uppercase tracking-widest text-center text-muted-foreground/40">
                    Verified Optometrist Education <br /> Secured by Focuslinks Academy
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
