import { site } from './site';

const endpoint = import.meta.env.VITE_CONTACT_ENDPOINT;

/**
 * Single exit point for contact form data. Point VITE_CONTACT_ENDPOINT at a form service
 * or an Odoo CRM webhook to receive JSON; without it the visitor's email app is opened.
 * Resolves to 'sent' or 'mail', and throws when delivery fails.
 */
export async function sendInquiry({ name, phone, email, message }, subject) {
  if (!endpoint) {
    const body = [name, phone, email, '', message].filter((line) => line !== undefined).join('\n');
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    return 'mail';
  }

  const response = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({ name, phone, email, message }),
  });
  if (!response.ok) throw new Error(`Inquiry failed with status ${response.status}`);
  return 'sent';
}
