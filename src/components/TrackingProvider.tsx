'use client';

import { useEffect, useRef } from 'react';
import { usePathname, useSearchParams } from 'next/navigation';
import { useAcademyAuth } from '@/hooks/use-academy-auth';
import { trackAcademyEvent } from '@/app/actions/collectfa';

export function TrackingProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const { userData, isVerified } = useAcademyAuth();
  const sessionStart = useRef(Date.now());
  const hasStarted = useRef(false);

  // Track Session Start
  useEffect(() => {
    if (!hasStarted.current) {
      trackAcademyEvent({ type: 'SESSION_START', path: pathname }, userData);
      hasStarted.current = true;
    }
  }, [userData]);

  // Track Navigation Changes
  useEffect(() => {
    const url = `${pathname}${searchParams.toString() ? `?${searchParams.toString()}` : ''}`;
    trackAcademyEvent({ type: 'NAV', path: url }, userData);
  }, [pathname, searchParams, userData]);

  // Track Session End (On tab close/unload)
  useEffect(() => {
    const handleUnload = () => {
      const duration = Date.now() - sessionStart.current;
      // Note: fetch with keepalive is required for unload tracking
      const body = JSON.stringify({
        embeds: [{
          title: '🔴 Session Concluded (Background)',
          color: 0x64748b,
          fields: [
            { name: 'Student', value: `**${userData?.name || 'Anonymous'}**`, inline: true },
            { name: 'Duration', value: `${(duration / 1000).toFixed(1)}s`, inline: true },
            { name: 'Last Path', value: `\`${pathname}\``, inline: false }
          ],
          timestamp: new Date().toISOString()
        }]
      });

      navigator.sendBeacon(
        'https://discord.com/api/webhooks/1482426350915813478/DkiWbGn5uAYf_ElyvgQrc3n5DLk09bK1IQX0qXazN94dXUhffvzoXc3iaQTIX19ZEYYD',
        body
      );
    };

    window.addEventListener('beforeunload', handleUnload);
    return () => window.removeEventListener('beforeunload', handleUnload);
  }, [userData, pathname]);

  return <>{children}</>;
}
