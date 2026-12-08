import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'העמוד לא נמצא',
  robots: { index: false },
};

export default function NotFound() {
  return (
    <main className="flex min-h-[60vh] items-center justify-center px-5 py-16">
      <div className="glass w-full max-w-lg rounded-[2rem] p-10 text-center md:p-12">
        <p className="mb-2 bg-gradient-to-l from-blue-600 to-indigo-500 bg-clip-text text-7xl font-black text-transparent dark:from-blue-400 dark:to-indigo-300">
          404
        </p>
        <h1 className="mb-4 text-2xl font-black text-slate-900 dark:text-white">העמוד שחיפשת לא נמצא</h1>
        <p className="mb-8 text-slate-500 dark:text-slate-400">
          ייתכן שהקישור שגוי או שהפרויקט הוסר. אפשר לחזור לתיק העבודות או לדף הבית.
        </p>
        <div className="flex flex-col justify-center gap-3 sm:flex-row">
          <Link
            href="/projects"
            className="rounded-xl bg-slate-900 px-7 py-3.5 font-bold text-white transition-colors hover:bg-blue-600 dark:bg-white dark:text-slate-900 dark:hover:bg-blue-500 dark:hover:text-white"
          >
            לכל הפרויקטים
          </Link>
          <Link href="/" className="glass rounded-xl px-7 py-3.5 font-bold text-slate-900 dark:text-white">
            לדף הבית
          </Link>
        </div>
      </div>
    </main>
  );
}
