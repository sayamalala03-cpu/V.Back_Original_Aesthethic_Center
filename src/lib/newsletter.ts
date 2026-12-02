/**
 * NEWSLETTER INTEGRATION POINT
 *
 * No email service is connected yet, so nothing is stored or sent. The Journal form calls subscribe()
 * and shows an honest message from the result.
 *
 * To connect a real service (Mailchimp, ConvertKit, Brevo, a Supabase table, ...):
 *  1. Create a form or API endpoint with the service (never put a secret key in this front-end code).
 *  2. Replace the body below with a fetch() to that endpoint and return { ok: true } on success.
 *  3. Add the consent wording and a link to the Privacy Policy that the service requires.
 */
export type SubscribeResult = { ok: true } | { ok: false; reason: 'not-connected' | 'invalid' }

export async function subscribe(email: string): Promise<SubscribeResult> {
  if (!/^\S+@\S+\.\S+$/.test(email)) return { ok: false, reason: 'invalid' }
  return { ok: false, reason: 'not-connected' }
}
