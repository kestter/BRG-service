import { useState } from 'react';
import { trackEvent } from '../config/analytics';
import { sendInquiry } from '../config/inquiry';
import { useLanguage } from '../hooks/useLanguage';
import Button from './Button';
import './ContactForm.css';

const fields = [
  { name: 'name', autoComplete: 'name', required: true, isValid: (value) => value.length > 0 },
  { name: 'phone', type: 'tel', autoComplete: 'tel', required: true, isValid: (value) => /^\+?[\d\s()-]{6,20}$/.test(value) },
  { name: 'email', type: 'email', autoComplete: 'email', isValid: (value) => !value || /^\S+@\S+\.\S+$/.test(value) },
  { name: 'message', multiline: true, required: true, isValid: (value) => value.length > 0 },
];

export default function ContactForm() {
  const { t } = useLanguage();
  const text = t.contact.form;
  const [invalidFields, setInvalidFields] = useState([]);
  const [status, setStatus] = useState('idle'); // idle | sending | sent | mail | failed

  const onSubmit = async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const values = Object.fromEntries(
      Array.from(new FormData(form), ([name, value]) => [name, value.trim()]),
    );
    const invalid = fields.filter(({ name, isValid }) => !isValid(values[name])).map(({ name }) => name);

    setInvalidFields(invalid);
    if (invalid.length > 0) {
      setStatus('idle');
      form.elements[invalid[0]].focus();
      return;
    }

    setStatus('sending');
    try {
      const result = await sendInquiry(values, text.mailSubject);
      setStatus(result);
      trackEvent('generate_lead', { method: result });
      if (result === 'sent') form.reset();
    } catch {
      setStatus('failed');
    }
  };

  const clearError = (event) => {
    const { name } = event.target;
    setInvalidFields((current) => current.filter((field) => field !== name));
  };

  return (
    <form className="contact-form" noValidate onSubmit={onSubmit} onChange={clearError}>
      {fields.map(({ name, type = 'text', autoComplete, required, multiline }) => {
        const Control = multiline ? 'textarea' : 'input';
        const isInvalid = invalidFields.includes(name);
        return (
          <div key={name} className="contact-form__field">
            <label htmlFor={`contact-${name}`}>{text[name]}</label>
            <Control
              id={`contact-${name}`}
              name={name}
              type={multiline ? undefined : type}
              rows={multiline ? 4 : undefined}
              autoComplete={autoComplete}
              required={required}
              aria-invalid={isInvalid}
              aria-describedby={isInvalid ? `contact-${name}-error` : undefined}
            />
            {isInvalid && (
              <p id={`contact-${name}-error`} className="contact-form__error">
                {text.errors[name]}
              </p>
            )}
          </div>
        );
      })}
      <div className="contact-form__footer">
        <Button type="submit" disabled={status === 'sending'}>
          {status === 'sending' ? text.sending : text.submit}
        </Button>
        <p className="contact-form__status" role="status">
          {text.results[status]}
        </p>
      </div>
    </form>
  );
}
