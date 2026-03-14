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
      embedTitle = '📝 Professional Review Submitted';
      color = 0xffa500; // Orange for reviews
      break;
  }

  const fields = [
    { name: 'Student', value: `**${userName}**`, inline: true },
    { name: 'ID', value: `\`${userId}\``, inline: true },
  ];

  if (userEmail !== 'N/A') fields.push({ name: 'Email', value: `\`${userEmail}\``, inline: true });
  if (data.path) fields.push({ name: 'Location', value: `\`${data.path}\``, inline: false });
  if (data.courseId) fields.push({ name: 'Masterclass', value: data.courseId, inline: false });
  
  if (data.type === 'FEEDBACK' && data.metadata) {
    const stars = '⭐'.repeat(data.metadata.rating);
    fields.push({ name: 'Clinical Rating', value: `${stars} (${data.metadata.rating} / 5)`, inline: true });
    if (data.metadata.comment) {
      fields.push({ name: 'Professional Commentary', value: `> ${data.metadata.comment}`, inline: false });
    }
  } else {
    if (data.slideIndex) fields.push({ name: 'Current Slide', value: `${data.slideIndex}`, inline: true });
    if (data.duration) fields.push({ name: 'Visit Duration', value: `${(data.duration / 1000).toFixed(1)}s`, inline: true });
    if (data.moduleId) fields.push({ name: 'Module Unlocked', value: `M${data.moduleId}`, inline: true });
  }

  const embed = {
    title: embedTitle,
    color: color,
    fields: fields,
    timestamp: new Date().toISOString(),
    footer: { text: `Academy Intelligence Engine | ${userId}` }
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
