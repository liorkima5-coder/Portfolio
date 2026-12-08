import './globals.css';
import type { Metadata, Viewport } from 'next';
import { Rubik } from 'next/font/google';
import Navbar from './Navbar';
import ContactLinks from './components/ContactLinks';
import { ThemeProvider, themeInitScript } from './components/ThemeProvider';

const rubik = Rubik({ subsets: ['hebrew', 'latin'], variable: '--font-rubik', display: 'swap' });

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://portfolio-lior-kima.vercel.app';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Lior Kima | Data Scientist & BI Developer',
    template: '%s | Lior Kima',
  },
  description:
    'ליאור קימה — Data Scientist & BI Developer. פתרונות Data ו-BI מקצה לקצה: דשבורדים, מערכות תומכות החלטה ופיתוח מערכות Web לארגונים.',
  openGraph: {
    type: 'website',
    locale: 'he_IL',
    siteName: 'Lior Kima',
    title: 'Lior Kima | Data Scientist & BI Developer',
    description: 'פתרונות Data ו-BI מקצה לקצה, מערכות תומכות החלטה ופיתוח מערכות Web.',
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f8fafc' },
    { media: '(prefers-color-scheme: dark)', color: '#020617' },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="he" dir="rtl" className={rubik.variable} suppressHydrationWarning>
      <head>
        {/* קובע מצב כהה/בהיר לפני הציור הראשון — מונע הבהוב */}
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        {/* FontAwesome לאייקונים בכל האתר */}
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css"
          crossOrigin="anonymous"
          referrerPolicy="no-referrer"
        />
      </head>
      <body className="relative min-h-dvh overflow-x-clip bg-slate-50 font-sans text-slate-900 antialiased transition-colors duration-300 dark:bg-slate-950 dark:text-slate-100">
        <ThemeProvider>
          {/* הילות תאורה עדינות ברקע */}
          <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
            <div className="absolute -top-40 right-[-10%] h-[34rem] w-[34rem] rounded-full bg-blue-400/20 blur-3xl dark:bg-blue-600/15" />
            <div className="absolute top-1/3 left-[-15%] h-[30rem] w-[30rem] rounded-full bg-indigo-300/20 blur-3xl dark:bg-indigo-500/10" />
            <div className="absolute bottom-[-20%] right-1/4 h-[26rem] w-[26rem] rounded-full bg-sky-200/30 blur-3xl dark:bg-sky-500/10" />
          </div>

          <Navbar />

          {/* pt: מרווח מהניווט העליון */}
          <div className="pt-24 md:pt-32">{children}</div>

          {/* pb-28 במובייל: שהבר התחתון לא יסתיר תוכן */}
          <footer className="mx-auto mt-8 max-w-5xl px-6 pb-28 md:mt-20 md:pb-0">
            <div className="flex flex-col items-center gap-5 border-t border-slate-200/80 py-10 text-center dark:border-white/10">
              <ContactLinks size="sm" />
              <p className="text-sm text-slate-400 dark:text-slate-500" dir="ltr">
                © {new Date().getFullYear()} Lior Kima. Engineering & Development Solutions.
              </p>
            </div>
          </footer>
        </ThemeProvider>
      </body>
    </html>
  );
}
