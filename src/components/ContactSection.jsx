import { site } from '../config/site';
import { useLanguage } from '../hooks/useLanguage';
import ContactForm from './ContactForm';
import SocialLinks from './SocialLinks';
import './ContactSection.css';

/** Company details and contact form, shared by the homepage and the contact page. */
export default function ContactSection() {
  const { t, language } = useLanguage();
  const details = [
    { label: t.contact.email, value: site.email, href: `mailto:${site.email}` },
    { label: t.contact.phone, value: site.phone, href: `tel:${site.phone?.replace(/\s/g, '')}` },
    { label: t.contact.address, value: site.address[language] },
    { label: t.contact.hours, value: site.workingHours[language] },
  ];

  return (
    <section className="section section--stone">
      <div className="contact-section container">
        <div>
          <h2 className="contact-section__title">{t.contact.prompt}</h2>
          <p className="contact-section__text">{t.contact.invitation}</p>
          <dl className="contact-section__details">
            {details.map(({ label, value, href }) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd className={value ? '' : 'contact-section__pending'}>
                  {value && href ? <a href={href}>{value}</a> : (value ?? t.contact.pending)}
                </dd>
              </div>
            ))}
            <div>
              <dt>{t.contact.social}</dt>
              <dd>
                <SocialLinks />
              </dd>
            </div>
          </dl>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}
