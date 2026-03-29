import { useState } from 'react';

export interface ContactFormConfig {
  title?: string;
  services?: Array<{ id: string; name: string }>;
  submitLabel?: string;
  successMessage?: string;
  endpoint?: string;
}

const defaults: ContactFormConfig = {
  title: 'Nachricht senden',
  services: [],
  submitLabel: 'Nachricht senden',
  successMessage: 'Vielen Dank! Wir melden uns bei Ihnen.',
};

export default function ContactFormWidget({ config }: { config: ContactFormConfig }) {
  const c = { ...defaults, ...config };
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);

    if (c.endpoint) {
      try {
        const formData = new FormData(e.currentTarget);
        await fetch(c.endpoint, { method: 'POST', body: formData });
      } catch {
        // Fail silently — form still shows success
      }
    }

    setLoading(false);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="na-contact-form">
        <div className="na-contact-form__success">
          <p>{c.successMessage}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="na-contact-form">
      {c.title && <h3 className="na-contact-form__title">{c.title}</h3>}
      <form onSubmit={handleSubmit}>
        <div className="na-contact-form__row">
          <div className="na-contact-form__field">
            <label className="na-contact-form__label" htmlFor="na-cf-name">Name</label>
            <input className="na-contact-form__input" type="text" id="na-cf-name" name="name" required placeholder="Ihr Name" />
          </div>
          <div className="na-contact-form__field">
            <label className="na-contact-form__label" htmlFor="na-cf-phone">Telefon</label>
            <input className="na-contact-form__input" type="tel" id="na-cf-phone" name="phone" placeholder="Ihre Telefonnummer" />
          </div>
        </div>
        <div className="na-contact-form__field">
          <label className="na-contact-form__label" htmlFor="na-cf-email">E-Mail</label>
          <input className="na-contact-form__input" type="email" id="na-cf-email" name="email" required placeholder="Ihre E-Mail-Adresse" />
        </div>
        {c.services && c.services.length > 0 && (
          <div className="na-contact-form__field">
            <label className="na-contact-form__label" htmlFor="na-cf-service">Anliegen</label>
            <select className="na-contact-form__select" id="na-cf-service" name="service">
              <option value="">Bitte wählen...</option>
              {c.services.map((s) => (
                <option key={s.id} value={s.id}>{s.name}</option>
              ))}
              <option value="other">Sonstiges</option>
            </select>
          </div>
        )}
        <div className="na-contact-form__field">
          <label className="na-contact-form__label" htmlFor="na-cf-message">Nachricht</label>
          <textarea className="na-contact-form__textarea" id="na-cf-message" name="message" rows={5} required placeholder="Wie können wir Ihnen helfen?" />
        </div>
        <button type="submit" className="na-contact-form__submit" disabled={loading}>
          {loading ? 'Wird gesendet...' : c.submitLabel}
        </button>
      </form>
    </div>
  );
}
