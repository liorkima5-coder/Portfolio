import type { Metadata } from 'next';
import ContactLinks from '../components/ContactLinks';
import CvButtons from '../components/CvButtons';
import ContactForm from './ContactForm';

export const metadata: Metadata = {
  title: 'צור קשר',
  description:
    'יצירת קשר עם ליאור קימה — WhatsApp, טלפון, אימייל ו-LinkedIn, טופס פנייה והורדת קורות חיים בעברית ובאנגלית.',
  openGraph: { title: 'צור קשר | Lior Kima' },
};

export default function ContactPage() {
  return (
    <main className="px-5 py-8 sm:px-6 md:py-14">
      <div className="mx-auto max-w-3xl">
        <div className="mb-10 text-center">
          <h1 className="mb-4 text-4xl font-black text-slate-900 dark:text-white">בואו נניע תהליכים</h1>
          <p className="text-lg font-light text-slate-500 dark:text-slate-400">
            אפשר ליצור קשר ישירות, להשאיר פרטים, או להוריד את קורות החיים שלי.
          </p>
        </div>

        <div className="glass rounded-[2rem] p-6 sm:p-8 md:p-12">
          {/* קישורים מהירים */}
          <section aria-labelledby="quick-contact" className="mb-10">
            <h2 id="quick-contact" className="mb-5 text-center text-sm font-bold tracking-widest text-slate-400 dark:text-slate-500">
              יצירת קשר מהירה
            </h2>
            <ContactLinks />
          </section>

          {/* קורות חיים */}
          <section aria-label="הורדת קורות חיים" className="mb-10">
            <CvButtons />
          </section>

          <div className="relative mb-10">
            <div className="absolute inset-0 flex items-center" aria-hidden="true">
              <div className="w-full border-t border-slate-200 dark:border-white/10" />
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="rounded-full bg-slate-50 px-4 font-medium tracking-widest text-slate-400 dark:bg-slate-900 dark:text-slate-500">
                או השאירו פנייה
              </span>
            </div>
          </div>

          {/* טופס מחובר ל-Google Sheets דרך Google Apps Script */}
          <ContactForm />
        </div>
      </div>
    </main>
  );
}
