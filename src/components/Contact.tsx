import { useState, type FormEvent, type ReactNode } from 'react';
import { copy } from '../content';
import { emptyBooking, eventTypes, packageNames } from '../content/booking';
import { contact } from '../content/site';
import { directChat, enquiryChat, MESSAGE_LIMIT, studioToday, validateEnquiry, type Enquiry } from '../lib/whatsapp';
import { useWhatsAppDraft, WhatsAppRecovery } from './WhatsAppActions';

const initial: Enquiry = { ...emptyBooking, name: '', phone: '', email: '', message: '' };
const fields = ['name', 'eventType', 'package', 'date', 'location', 'phone', 'email', 'message'] as const;
type FieldName = (typeof fields)[number];
type Errors = Partial<Record<FieldName, string>>;

function EnquiryField({ name, label, error, children }: {
  name: FieldName;
  label: string;
  error?: string;
  children: ReactNode;
}) {
  return (
    <div className={`theki-field${name === 'message' ? ' theki-message' : ''}`}>
      <label htmlFor={`enquiry-${name}`}>{label}</label>
      {children}
      <p className="theki-field-error" id={`enquiry-${name}-error`} aria-live="polite">{error}</p>
    </div>
  );
}

export default function Contact() {
  const [values, setValues] = useState(initial);
  const [errors, setErrors] = useState<Errors>({});
  const { draft, opening, open, clear } = useWhatsAppDraft();

  function bind(field: FieldName) {
    return {
      id: `enquiry-${field}`, name: field, value: values[field],
      'aria-invalid': Boolean(errors[field]),
      'aria-describedby': [errors[field] && `enquiry-${field}-error`, field === 'message' && 'enquiry-counter'].filter(Boolean).join(' ') || undefined,
      onBlur: () => setErrors((previous) => ({ ...previous, [field]: validateEnquiry(field, values[field]) })),
      onChange: (event: { currentTarget: { value: string } }) => {
        const { value } = event.currentTarget;
        setValues((previous) => ({ ...previous, [field]: value }));
        if (errors[field]) setErrors((previous) => ({ ...previous, [field]: validateEnquiry(field, value) }));
        if (draft) clear();
      },
    };
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const next = Object.fromEntries(fields.map((field) => [field, validateEnquiry(field, values[field])])) as Errors;
    setErrors(next);
    const first = fields.find((field) => next[field]);
    if (first) {
      document.getElementById(`enquiry-${first}`)?.focus();
      return;
    }
    open(enquiryChat(values, window.location.host));
  }

  return (
    <section id="contact" className="theki-studio theki-section theki-contact" aria-labelledby="contact-heading">
      <div className="theki-wrap theki-contact-grid">
        <div className="theki-contact-intro">
          <p className="theki-badge">Contact</p>
          <h2 id="contact-heading" tabIndex={-1}>{copy.contactHeading}</h2>
          <p>Share the details here, then send your enquiry to us in WhatsApp.</p>
          <p className="theki-meta">{contact.location}</p>
        </div>
        <div>
          <form aria-label="Enquiry form" className="theki-contact-form" noValidate onSubmit={submit}>
            <fieldset>
              <EnquiryField name="name" label="Full name" error={errors.name}>
                <input {...bind('name')} autoComplete="name" maxLength={80} required />
              </EnquiryField>
              <EnquiryField name="eventType" label="Shoot type" error={errors.eventType}>
                <select {...bind('eventType')} required><option value="">Select a shoot</option>{eventTypes.map((type) => <option key={type}>{type}</option>)}</select>
              </EnquiryField>
              <EnquiryField name="package" label="Package (optional)" error={errors.package}>
                <select {...bind('package')}><option value="">Not sure yet</option>{packageNames.map((name) => <option key={name}>{name}</option>)}</select>
              </EnquiryField>
              <EnquiryField name="date" label="Event date" error={errors.date}>
                <input {...bind('date')} type="date" min={studioToday()} max="9999-12-31" required />
              </EnquiryField>
              <EnquiryField name="location" label="Venue or city" error={errors.location}>
                <input {...bind('location')} autoComplete="address-level2" maxLength={100} required />
              </EnquiryField>
              <EnquiryField name="phone" label="Phone or WhatsApp number (optional)" error={errors.phone}>
                <input {...bind('phone')} type="tel" autoComplete="tel" maxLength={30} />
              </EnquiryField>
              <EnquiryField name="email" label="Email (optional)" error={errors.email}>
                <input {...bind('email')} type="email" autoComplete="email" maxLength={100} />
              </EnquiryField>
              <EnquiryField name="message" label="Message (optional)" error={errors.message}>
                <textarea {...bind('message')} rows={4} maxLength={MESSAGE_LIMIT} />
                <span id="enquiry-counter" className="theki-counter" aria-live={values.message.length >= MESSAGE_LIMIT - 20 ? 'polite' : 'off'}>{values.message.length} / {MESSAGE_LIMIT}</span>
              </EnquiryField>
              <button type="submit" className="theki-button theki-send-button" disabled={opening}>{opening ? 'Opening WhatsApp…' : 'Continue to WhatsApp'}</button>
            </fieldset>
            {draft && (
              <>
                <WhatsAppRecovery key={draft.primary} draft={draft} />
                <button type="button" className="theki-text-action" disabled={opening} onClick={() => {
                  setValues(initial);
                  setErrors({});
                  clear();
                  document.getElementById('enquiry-name')?.focus();
                }}>Send another enquiry</button>
              </>
            )}
          </form>
          <div className="theki-contact-actions" aria-label="Direct contact">
            <a className="theki-button" href={directChat.primary} target="_blank" rel="noopener noreferrer">WhatsApp <span aria-hidden="true">↗</span></a>
            <a className="theki-button" href={contact.phoneHref}>Call {contact.phone}</a>
            <a className="theki-button" href={`mailto:${contact.email}`}>{contact.email}</a>
          </div>
        </div>
      </div>
    </section>
  );
}
