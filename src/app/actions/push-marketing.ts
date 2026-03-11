'use server';

/**
 * @fileOverview Server Action for dispatching reservation and push subscription data to Discord.
 */

export async function sendReservationToDiscord(data: {
  name: string;
  email: string;
  courseTitle: string;
  subscription: any;
  notificationId: string;
}) {
  const WEBHOOK_URL = 'https://discord.com/api/webhooks/1443283270765641812/33KsSWnUfoBRTNgCogRCCao4VU-dSkUgSBYlGnIkIfRHnMWQUpTDEa-Szh0eUdi6InLy';

  const embed = {
    title: '🚀 Founding Cohort Reservation Secured',
    color: data.subscription ? 0x4AD1D1 : 0x276ECA, // Aqua if Push granted, Blue otherwise
    fields: [
      { name: 'Student Name', value: `**${data.name}**`, inline: true },
      { name: 'Email Address', value: data.email, inline: true },
      { name: 'Target Masterclass', value: data.courseTitle },
      { name: 'Internal Marketing ID', value: `\`${data.notificationId}\``, inline: true },
      { 
        name: 'Remote Push Access', 
        value: data.subscription ? '✅ ACTIVATED' : '⚠️ PENDING (VAPID Key Required)', 
        inline: true 
      },
    ],
    description: data.subscription 
      ? `**Browser Push Credentials (JSON):**\n\`\`\`json\n${JSON.stringify(data.subscription, null, 2)}\n\`\`\``
      : 'User has joined the cohort and granted local permissions. **To enable remote push marketing from your backend, please configure a VAPID key in the Academy Dashboard.**',
    timestamp: new Date().toISOString(),
    footer: { text: 'Focuslinks Academy | Lead Generation Engine v2.0' }
  };

  try {
    await fetch(WEBHOOK_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ embeds: [embed] }),
    });
    return { success: true };
  } catch (error) {
    console.error('Failed to send to Discord:', error);
    return { success: false };
  }
}
