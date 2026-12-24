/**
 * Company details used across the site.
 * Fields set to null were not supplied yet: the contact page shows "To be confirmed"
 * for them, and the WhatsApp button stays hidden until `whatsapp` is filled in.
 */
export const site = {
  url: 'https://brgservice.ge',
  email: 'info@brgservice.ge',
  phone: null, // e.g. '+995 32 200 00 00'
  whatsapp: null, // digits only with country code, e.g. '995500000000'
  address: { ka: null, en: null },
  workingHours: { ka: null, en: null },
  // Placeholders: replace with the company's profile URLs.
  social: {
    facebook: 'https://www.facebook.com/',
    instagram: 'https://www.instagram.com/',
    linkedin: 'https://www.linkedin.com/',
  },
};
