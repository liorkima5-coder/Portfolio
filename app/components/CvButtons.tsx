import { cvFiles } from '@/data/contact';

export default function CvButtons({ className = '' }: { className?: string }) {
  return (
    <div className={`grid w-full grid-cols-1 gap-3 sm:grid-cols-2 ${className}`}>
      {cvFiles.map((cv, i) => (
        <a
          key={cv.id}
          href={cv.href}
          download
          lang={cv.lang}
          className={`flex items-center justify-center gap-3 rounded-2xl px-6 py-4 text-base font-bold transition-all duration-300 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-slate-950 ${
            i === 0
              ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/20 hover:bg-blue-700'
              : 'glass text-slate-900 hover:border-blue-500/50 dark:text-white'
          }`}
        >
          <i className="fa-solid fa-file-arrow-down" aria-hidden="true" />
          <span dir={cv.lang === 'en' ? 'ltr' : 'rtl'}>{cv.label}</span>
        </a>
      ))}
    </div>
  );
}
