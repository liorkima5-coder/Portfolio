import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'תחומי התמחות',
  description:
    'דיגיטציה של תהליכים עסקיים, אופטימיזציה וניהול נתונים (BI) ופיתוח מערכות Web בהתאמה אישית לארגונים.',
  openGraph: { title: 'תחומי התמחות | Lior Kima' },
};

const expertise = [
  {
    title: 'דיגיטציה של תהליכים עסקיים',
    desc: 'זיהוי צווארי בקבוק בארגון והטמעת פתרונות טכנולוגיים שמחליפים עבודה ידנית. המטרה: חיסכון במשאבים, צמצום טעויות אנוש ושיפור השליטה הארגונית.',
    icon: 'fa-sliders',
  },
  {
    title: 'אופטימיזציה וניהול נתונים (BI)',
    desc: 'הפיכת נתונים גולמיים לכלי ניהול ויזואליים. יצירת דשבורדים עסקיים ומערכות תומכות החלטה לשיפור היעילות התפעולית וזיהוי מגמות בזמן אמת.',
    icon: 'fa-chart-pie',
  },
  {
    title: 'פיתוח מערכות WEB בהתאמה אישית',
    desc: 'בניית פלטפורמות דיגיטליות מתקדמות המותאמות במדויק לצרכי הארגון. התמקדות בפתרונות יציבים, מאובטחים ובעלי ביצועים גבוהים, המאפשרים גמישות תפעולית מקסימלית.',
    icon: 'fa-code',
  },
];

export default function ExpertisePage() {
  return (
    <main className="py-10 md:py-16">
      <div className="mx-auto max-w-7xl px-5 sm:px-6">
        <div className="mb-14 text-center">
          <h1 className="mb-4 text-4xl font-black text-slate-900 dark:text-white md:text-5xl">תחומי התמחות</h1>
          <div className="mx-auto h-1.5 w-16 rounded-full bg-blue-600" />
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-8">
          {expertise.map((item) => (
            <div
              key={item.title}
              className="glass group rounded-[2rem] p-8 text-center transition-all duration-300 hover:-translate-y-1 md:p-10"
            >
              <div className="mx-auto mb-8 flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-600/10 text-2xl text-blue-600 transition-colors duration-300 group-hover:bg-blue-600 group-hover:text-white dark:text-blue-400">
                <i className={`fa-solid ${item.icon}`} aria-hidden="true" />
              </div>
              <h2 className="mb-5 text-2xl font-bold leading-tight text-slate-900 dark:text-white">{item.title}</h2>
              <p className="font-light leading-relaxed text-slate-500 dark:text-slate-400">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
