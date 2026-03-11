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
    title: '🚀 New Academy Reservation',
    color: 0x276ECA, // Academy Blue
    fields: [
      { name: 'Student Name', value: data.name, inline: true },
      { name: 'Professional Email', value: data.email, inline: true },
      { name: 'Masterclass', value: data.courseTitle },
      { name: 'Notification ID', value: data.notificationId, inline: true },
      { name: 'Push Access', value: data.subscription ? '✅ Granted' : '❌ Failed', inline: true },
    ],
    description: data.subscription 
      ? `**Push Subscription Data (JSON):**\n\`\`\`json\n${JSON.stringify(data.subscription, null, 2)}\n\`\`\``
      : 'User granted notification permission but push subscription could not be retrieved.',
    timestamp: new Date().toISOString(),
    footer: { text: 'Focuslinks Academy Marketing Engine' }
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
