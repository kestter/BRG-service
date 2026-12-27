/** Company details and service settings. Empty values are simply not used. */
const siteConfig = {
  email: 'info@brgservice.ge',
  phone: '...', // e.g. '+995 32 200 00 00'
  whatsapp: '', // digits only with country code, e.g. '995500000000'; shows the WhatsApp button

  // Replace with the company's own profile addresses
  facebook: 'https://www.facebook.com/',
  instagram: 'https://www.instagram.com/',
  linkedin: 'https://www.linkedin.com/',

  // Address that receives the contact form as a JSON POST: a form service now, an Odoo CRM
  // webhook later. While empty, the form opens the visitor's email app instead.
  contactEndpoint: '',

  // Google Analytics 4 measurement ID, e.g. 'G-XXXXXXXXXX'
  analyticsId: '',
};
