'use client';

import { useRef, useState } from 'react';
import { CONTACT_FORM_ENDPOINT } from '@/data/contact';

type Status = 'idle' | 'sending' | 'success' | 'error';
type Field = 'name' | 'phone' | 'email' | 'message';
type Errors = Partial<Record<Field, string>>;

function sanitizePhone(raw: string): string {
  return raw.replace(/[\u200E\u200F\u202A-\u202E\u2066-\u2069]/g, '').trim();
}

function validate(data: FormData): Errors {
  const errors: Errors = {};
  const name = String(data.get('name') ?? '').trim();
  const phone = sanitizePhone(String(data.get('phone') ?? ''));
  const email = String(data.get('email') ?? '').trim();
  const message = String(data.get('message') ?? '').trim();
  const phoneDigits = phone.replace(/\D/g, '');

  if (name.length < 2) errors.name = 'נא להזין שם מלא';
  if (!/^[\d\s()+-]+$/.test(phone) || phoneDigits.length < 9 || phoneDigits.length > 13)
    errors.phone = 'נא להזין מספר טלפון תקין';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) errors.email = 'נא להזין כתובת אימייל תקינה';
  if (message.length < 5) errors.message = 'נא לכתוב כמה מילים על הפנייה';
  return errors;
}

const inputBase =
  'w-full rounded-xl border bg-white/80 p-4 text-slate-900 outline-none transition-all placeholder:text-slate-400 focus:ring-2 focus:ring-blue-500 dark:bg-slate-950/60 dark:text-white';

function ErrorText({ field, message }: { field: Field; message?: string }) {
  if (!message) return null;
  return (
    <p id={`${field}-error`} className="mt-1.5 text-sm font-medium text-red-500">
      {message}
    </p>
  );
}

export default function ContactForm() {
  const [status, setStatus] = useState<Status>('idle');
  const [errors, setErrors] = useState<Errors>({});
  const formRef = useRef<HTMLFormElement>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!formRef.current || status === 'sending') return;

    const formData = new FormData(formRef.current);
    const found = validate(formData);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      formRef.current.querySelector<HTMLElement>(`[name="${Object.keys(found)[0]}"]`)?.focus();
      return;
    }

    setStatus('sending');
    try {
      const payload = new URLSearchParams();
      payload.append('name', String(formData.get('name') ?? '').trim());
      payload.append('phone', sanitizePhone(String(formData.get('phone') ?? '')));
      payload.append('email', String(formData.get('email') ?? '').trim());
      payload.append('message', String(formData.get('message') ?? '').trim());

      const response = await fetch(CONTACT_FORM_ENDPOINT, {
        method: 'POST',
        body: payload,
      });
      if (!response.ok) throw new Error(`Server responded with ${response.status}`);

      const body = await response.text();
      let json: { result?: string; error?: string } | null = null;
      try {
        json = JSON.parse(body);
      } catch {
        /* תשובה שאינה JSON — מספיק שה-status תקין */
      }
      if (json?.result === 'error') throw new Error(json.error || 'Apps Script returned an error');

      setStatus('success');
      formRef.current?.reset();
      setTimeout(() => setStatus('idle'), 4000);
    } catch (error) {
      console.error('Contact form error:', error);
      setStatus('error');
      setTimeout(() => setStatus('idle'), 4000);
    }
  };

  const fieldClass = (field: Field) =>
    `${inputBase} ${errors[field] ? 'border-red-400 dark:border-red-500/70' : 'border-slate-200 dark:border-white/10'}`;

  const clearError = (field: Field) => {
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const labelClass = 'mb-2 me-1 block text-sm font-bold text-slate-700 dark:text-slate-300';

  return (
    <form ref={formRef} name="submit-to-google-sheet" onSubmit={handleSubmit} noValidate className="space-y-6 text-right">
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <div>
          <label htmlFor="name" className={labelClass}>
            שם מלא
          </label>
          <input
            id="name"
            type="text"
            name="name"
            required
            autoComplete="name"
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? 'name-error' : undefined}
            onChange={() => clearError('name')}
            className={fieldClass('name')}
          />
          <ErrorText field="name" message={errors.name} />
        </div>
        <div>
          <label htmlFor="phone" className={labelClass}>
            מספר טלפון
          </label>
          <input
            id="phone"
            type="tel"
            name="phone"
            required
            inputMode="tel"
            autoComplete="tel"
            dir="ltr"
            aria-invalid={!!errors.phone}
            aria-describedby={errors.phone ? 'phone-error' : undefined}
            onChange={() => clearError('phone')}
            className={`${fieldClass('phone')} text-right`}
          />
          <ErrorText field="phone" message={errors.phone} />
        </div>
      </div>

      <div>
        <label htmlFor="email" className={labelClass}>
          כתובת אימייל
        </label>
        <input
          id="email"
          type="email"
          name="email"
          required
          autoComplete="email"
          dir="ltr"
          aria-invalid={!!errors.email}
          aria-describedby={errors.email ? 'email-error' : undefined}
          onChange={() => clearError('email')}
          className={`${fieldClass('email')} text-right`}
        />
        <ErrorText field="email" message={errors.email} />
      </div>

      <div>
        <label htmlFor="message" className={labelClass}>
          איך אוכל לעזור?
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          required
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? 'message-error' : undefined}
          onChange={() => clearError('message')}
          className={fieldClass('message')}
        />
        <ErrorText field="message" message={errors.message} />
      </div>

      <button
        type="submit"
        disabled={status === 'sending'}
        className={`w-full rounded-xl py-4 text-lg font-bold transition-all disabled:cursor-wait disabled:opacity-80 ${
          status === 'success'
            ? 'bg-emerald-600 text-white'
            : status === 'error'
              ? 'bg-red-500 text-white'
              : 'bg-slate-900 text-white shadow-lg hover:bg-blue-600 dark:bg-white dark:text-slate-900 dark:hover:bg-blue-500 dark:hover:text-white'
        }`}
      >
        {status === 'idle' && 'שליחת פנייה'}
        {status === 'sending' && 'שולח...'}
        {status === 'success' && 'הפרטים נשלחו בהצלחה'}
        {status === 'error' && 'שגיאה בשליחה, נסו שוב'}
      </button>
      <p role="status" aria-live="polite" className="sr-only">
        {status === 'success' ? 'הפרטים נשלחו בהצלחה' : status === 'error' ? 'שגיאה בשליחה' : ''}
      </p>
    </form>
  );
}
