import type { Metadata } from 'next';
import Link from 'next/link';
import { projects } from '@/data/projects';
import ProjectImage from '../components/ProjectImage';

export const metadata: Metadata = {
  title: 'פרויקטים נבחרים',
  description:
    'תיק עבודות: פלטפורמות SaaS, מערכות ניהול, מערכות תומכות החלטה ודשבורדי BI — פיתוח תוכנה, אופטימיזציה וניתוח נתונים.',
  openGraph: { title: 'פרויקטים נבחרים | Lior Kima' },
};

export default function ProjectsPage() {
  return (
    <main className="py-10 md:py-16">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-6">
        <div className="mb-14 text-center">
          <h1 className="mb-4 text-3xl font-black text-slate-900 dark:text-white md:text-4xl">פרויקטים נבחרים</h1>
          <p className="mx-auto max-w-2xl text-base font-light text-slate-500 dark:text-slate-400 md:text-lg">
            פתרונות הנדסיים המשלבים פיתוח תוכנה, אופטימיזציה וניתוח נתונים מתקדם.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8 lg:grid-cols-3">
          {projects.map((project, i) => (
            <Link
              key={project.id}
              href={`/projects/${project.id}`}
              className="glass group flex flex-col overflow-hidden rounded-[2rem] transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-slate-200/70 bg-slate-100 dark:border-white/10 dark:bg-slate-900">
                <ProjectImage
                  image={project.cover}
                  fill
                  priority={i < 3}
                  sizes="(min-width: 1024px) 380px, (min-width: 768px) 50vw, 100vw"
                  className="transition-transform duration-700 group-hover:scale-105"
                />
              </div>

              <div className="flex flex-grow flex-col p-7 text-right">
                <span className="mb-3 text-[10px] font-black uppercase tracking-[0.18em] text-blue-600 dark:text-blue-400" dir="auto">
                  {project.stack.join(' | ')}
                </span>
                <h2 className="mb-3 text-xl font-black tracking-tight text-slate-900 transition-colors group-hover:text-blue-600 dark:text-white dark:group-hover:text-blue-400">
                  {project.title}
                </h2>
                <p className="mb-7 line-clamp-3 text-sm font-medium leading-relaxed text-slate-500 dark:text-slate-400">
                  {project.summary}
                </p>
                <div className="mt-auto flex items-center gap-3 text-xs font-black text-slate-900 transition-all group-hover:gap-5 dark:text-white">
                  <span className="tracking-widest">צפייה בפרויקט</span>
                  <span className="text-blue-600 dark:text-blue-400" aria-hidden="true">
                    ←
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
