'use client';

import { useState, useEffect } from 'react';

export function CountdownTimer() {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });

  useEffect(() => {
    const targetDate = new Date('March 28, 2026 00:00:00').getTime();

    const interval = setInterval(() => {
      const now = new Date().getTime();
      const difference = targetDate - now;

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((difference % (1000 * 60)) / 1000)
        });
      }
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const TimerBox = ({ label, value }: { label: string, value: number }) => (
    <div className="flex flex-col items-center bg-primary p-3 rounded-xl min-w-[70px] shadow-lg border border-white/10">
      <span className="text-2xl font-bold text-white leading-none">{String(value).padStart(2, '0')}</span>
      <span className="text-[10px] text-blue-100 uppercase font-bold tracking-widest mt-1">{label}</span>
    </div>
  );

  return (
    <div className="flex gap-2 justify-center">
      <TimerBox label="Days" value={timeLeft.days} />
      <TimerBox label="Hrs" value={timeLeft.hours} />
      <TimerBox label="Min" value={timeLeft.minutes} />
      <TimerBox label="Sec" value={timeLeft.seconds} />
    </div>
  );
}
