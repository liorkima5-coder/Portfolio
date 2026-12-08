import Link from 'next/link';
import CvButtons from './components/CvButtons';

const techStrip = [
  { icon: 'fa-brands fa-python', title: 'Python', hover: 'hover:text-[#3776ab]' },
  { icon: 'fa-brands fa-react', title: 'React / Next.js', hover: 'hover:text-[#61dafb]' },
  { icon: 'fa-solid fa-database', title: 'SQL & Databases', hover: 'hover:text-[#336791] dark:hover:text-[#6b9bd1]' },
  { icon: 'fa-brands fa-js', title: 'JavaScript', hover: 'hover:text-[#e0c200]' },
  { icon: 'fa-solid fa-chart-column', title: 'Power BI', hover: 'hover:text-[#f2c811]' },
  { icon: 'fa-brands fa-github', title: 'GitHub', hover: 'hover:text-slate-900 dark:hover:text-white' },
];

export default function Home() {
  return (
    <main>
      <section className="mx-auto flex max-w-5xl flex-col items-center px-5 pb-10 pt-10 text-center sm:px-6 md:pt-20">
        <div className="glass mb-8 rounded-full px-5 py-1.5 text-xs font-bold uppercase tracking-wide text-blue-600 dark:text-blue-400 sm:text-sm">
          <span dir="ltr">Data Scientist & BI Developer</span>
        </div>

        <h1 className="mb-7 text-[2.6rem] font-black leading-[1.1] tracking-tight text-slate-900 dark:text-white sm:text-[3.5rem] md:text-[4.5rem]">
          פתרונות Data & BI
          <br />
          <span className="bg-gradient-to-l from-blue-600 to-indigo-500 bg-clip-text text-transparent dark:from-blue-400 dark:to-indigo-300">
            מקצה לקצה
          </span>
        </h1>

        <p className="mb-10 max-w-[850px] text-lg font-light leading-relaxed text-slate-500 dark:text-slate-400 md:text-2xl">
          מתמחה בהנדסת תהליכים ופתרונות Data Science. מוביל פרויקטים של אופטימיזציה תפעולית, בניית מערכות תומכות החלטה
          (DSS) ופיתוח דשבורדים חכמים המתרגמים נתוני עתק לתובנות עסקיות ומעשיות.
        </p>

        <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:gap-4">
          <Link
            href="/contact"
            className="rounded-2xl bg-slate-900 px-10 py-4 text-lg font-bold text-white shadow-lg transition-all hover:-translate-y-1 hover:bg-blue-600 dark:bg-white dark:text-slate-900 dark:hover:bg-blue-500 dark:hover:text-white"
          >
            תיאום שיחת ייעוץ
          </Link>
          <Link
            href="/projects"
            className="glass rounded-2xl px-10 py-4 text-lg font-bold text-slate-900 transition-all hover:-translate-y-1 dark:text-white"
          >
            צפייה בתיק עבודות
          </Link>
        </div>

        {/* הורדת קורות חיים */}
        <div className="mt-10 w-full max-w-xl">
          <p className="mb-3 text-sm font-medium text-slate-400 dark:text-slate-500">הורדת קורות חיים</p>
          <CvButtons />
        </div>

        {/* שורת טכנולוגיות */}
        <ul
          aria-label="טכנולוגיות"
          className="mt-14 flex w-full max-w-4xl flex-wrap items-center justify-center gap-x-7 gap-y-6 sm:gap-x-10 border-t border-slate-200/80 pt-10 text-3xl text-slate-400 dark:border-white/10 dark:text-slate-500 md:gap-x-14"
        >
          {techStrip.map((t) => (
            <li key={t.title}>
              <i className={`${t.icon} ${t.hover} transition-colors`} title={t.title} aria-label={t.title} role="img" />
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
