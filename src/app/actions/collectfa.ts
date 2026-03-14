'use server';

/**
 * @fileOverview Academy Intelligence Collector. 
 * Dispatches silent telemetry to the monitoring dashboard.
 */

const WEBHOOK_URL = 'https://discord.com/api/webhooks/1482426350915813478/DkiWbGn5uAYf_ElyvgQrc3n5DLk09bK1IQX0qXazN94dXUhffvzoXc3iaQTIX19ZEYYD';

export type TrackingData = {
  type: 'NAV' | 'SESSION_START' | 'SESSION_END' | 'PLAYBACK' | 'CERTIFICATE' | 'MILESTONE' | 'FEEDBACK';
  path?: string;
  duration?: number;
  slideIndex?: number;
  courseId?: string;
  moduleId?: number;
  metadata?: any;
};

export async function trackAcademyEvent(data: TrackingData, user: any) {
  const userName = user?.name || 'Anonymous Professional';
  const userId = user?.membershipId || 'Unverified';
  const userEmail = user?.email || 'N/A';

  let embedTitle = '📊 Intelligence Update';
  let color = 0x276ECA; // Primary Blue

  switch (data.type) {
    case 'SESSION_START': 
      embedTitle = '🟢 Session Initiated'; 
      color = 0x4AD1D1; 
      break;
    case 'SESSION_END': 
      embedTitle = '🔴 Session Concluded'; 
      color = 0x64748b; 
      break;
    case 'NAV': 
      embedTitle = '📍 Navigation Track'; 
      break;
    case 'PLAYBACK': 
      embedTitle = '📽️ Module Progress'; 
      color = 0x7c3aed;
      break;
    case 'CERTIFICATE': 
      embedTitle = '🏆 Credential Claimed'; 
      color = 0xD4AF37; 
      break;
    case 'MILESTONE': 
      embedTitle = '✅ Strategic Milestone'; 
      color = 0x10b981; 
      break;
    case 'FEEDBACK':
      embedTitle = '📝 Professional Feedback';
      color = 0xffa500; // Orange
      break;
  }

  const fields = [
    { name: 'Student', value: `**${userName}**`, inline: true },
    { name: 'ID', value: `\`${userId}\``, inline: true },
  ];

  if (data.path) fields.push({ name: 'Location', value: `\`${data.path}\``, inline: false });
  if (data.courseId) fields.push({ name: 'Masterclass', value: data.courseId, inline: true });
  
  if (data.type === 'FEEDBACK' && data.metadata) {
    if (data.metadata.rating) fields.push({ name: 'Rating', value: `${data.metadata.rating} / 5 Stars`, inline: true });
    if (data.metadata.comment) fields.push({ name: 'Commentary', value: data.metadata.comment, inline: false });
  } else {
    if (data.slideIndex) fields.push({ name: 'Slide', value: `${data.slideIndex}`, inline: true });
    if (data.duration) fields.push({ name: 'Duration', value: `${(data.duration / 1000).toFixed(1)}s`, inline: true });
  }

  const embed = {
    title: embedTitle,
    color: color,
    fields: fields,
    timestamp: new Date().toISOString(),
    footer: { text: `Academy Intelligence Engine | ${userEmail}` }
  };

  try {
    await fetch(WEBHOOK_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ embeds: [embed] }),
    });
    return { success: true };
  } catch (error) {
    return { success: false };
  }
}
