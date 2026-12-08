import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getProject, projects } from '@/data/projects';
import ProjectImage from '../../components/ProjectImage';

type Props = { params: Promise<{ id: string }> };

// כל הפרויקטים נבנים מראש כעמודים סטטיים; id אחר מחזיר 404
export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const project = getProject(id);
  if (!project) return { title: 'הפרויקט לא נמצא' };

  return {
    title: project.title,
    description: project.summary,
    alternates: { canonical: `/projects/${project.id}` },
    openGraph: {
      title: `${project.title} | Lior Kima`,
      description: project.summary,
      url: `/projects/${project.id}`,
      images: [{ url: project.cover.src, width: project.cover.width, height: project.cover.height, alt: project.cover.alt }],
    },
  };
}

function TaskList({ tasks }: { tasks: string[] }) {
  return (
    <ul className="space-y-5">
      {tasks.map((task) => (
        <li key={task} className="flex items-start gap-4">
          <i className="fa-solid fa-circle-check mt-1.5 shrink-0 text-blue-600 dark:text-blue-400" aria-hidden="true" />
          <span className="text-base leading-relaxed text-slate-700 dark:text-slate-300 md:text-lg">{task}</span>
        </li>
      ))}
    </ul>
  );
}

export default async function ProjectPage({ params }: Props) {
  const { id } = await params;
  const project = getProject(id);
  if (!project) notFound();

  return (
    <main className="px-5 py-8 sm:px-6 md:py-12">
      <div className="mx-auto max-w-4xl">
        <Link
          href="/projects"
          className="group mb-10 inline-flex items-center gap-2 font-bold text-blue-600 dark:text-blue-400"
        >
          <i className="fa-solid fa-chevron-right transition-transform group-hover:translate-x-1" aria-hidden="true" />
          <span>חזרה לפרויקטים</span>
        </Link>

        <span className="mb-4 block text-xs font-black uppercase tracking-[0.18em] text-blue-600 dark:text-blue-400" dir="auto">
          {project.stack.join(' | ')}
        </span>
        <h1 className="mb-5 text-3xl font-black leading-tight tracking-tight text-slate-900 dark:text-white md:text-5xl">
          {project.title}
        </h1>
        <p className="mb-10 text-lg font-medium leading-relaxed text-slate-500 dark:text-slate-400 md:text-xl">
          {project.description}
        </p>

        {project.isMulti ? (
          project.projects.map((sub) => (
            <section
              key={sub.title}
              className="mb-16 border-b border-slate-200/80 pb-14 last:border-0 dark:border-white/10"
            >
              <h2 className="mb-6 text-2xl font-black text-slate-900 dark:text-white md:text-3xl">{sub.title}</h2>
              <div className="glass mb-8 overflow-hidden rounded-3xl p-1.5">
                <div className="overflow-hidden rounded-[1.3rem] bg-white">
                  <ProjectImage image={sub.image} sizes="(min-width: 896px) 880px, 100vw" />
                </div>
              </div>
              <div className="glass rounded-3xl p-6 md:p-8">
                <h3 className="mb-6 flex items-center gap-3 text-xl font-bold text-slate-900 dark:text-white">
                  <i className="fa-solid fa-list-check text-blue-600 dark:text-blue-400" aria-hidden="true" />
                  היבטים מקצועיים בביצוע
                </h3>
                <TaskList tasks={sub.tasks} />
                <a
                  href={sub.pdf}
                  download
                  className="mt-8 inline-flex items-center gap-3 rounded-xl bg-slate-900 px-7 py-3.5 text-sm font-black text-white transition-all hover:bg-blue-600 dark:bg-white dark:text-slate-900 dark:hover:bg-blue-500 dark:hover:text-white"
                >
                  <i className="fa-solid fa-file-pdf" aria-hidden="true" />
                  הורדת ניתוח פרויקט מלא
                </a>
              </div>
            </section>
          ))
        ) : (
          <>
            <div className="glass mb-10 overflow-hidden rounded-[2rem] p-1.5">
              <div className="overflow-hidden rounded-[1.6rem]">
                <ProjectImage image={project.fullImage ?? project.cover} priority sizes="(min-width: 896px) 880px, 100vw" />
              </div>
            </div>

            <div className="glass rounded-[2rem] p-6 md:p-12">
              <h2 className="mb-8 flex items-center gap-4 text-2xl font-black text-slate-900 dark:text-white">
                <i className="fa-solid fa-gears text-blue-600 dark:text-blue-400" aria-hidden="true" />
                מתודולוגיה וביצוע הנדסי
              </h2>
              <TaskList tasks={project.tasks} />
              <div className="mt-12 text-center">
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-4 rounded-2xl bg-slate-900 px-8 py-5 text-lg font-black text-white shadow-xl shadow-slate-900/10 transition-all hover:bg-blue-600 dark:bg-white dark:text-slate-900 dark:hover:bg-blue-500 dark:hover:text-white sm:w-auto sm:px-14 md:text-xl"
                >
                  כניסה לפרויקט אונליין
                  <i className="fa-solid fa-arrow-up-right-from-square text-sm" aria-hidden="true" />
                </a>
              </div>
            </div>
          </>
        )}
      </div>
    </main>
  );
}
