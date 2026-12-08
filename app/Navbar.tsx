'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Logo from './components/Logo';
import ThemeToggle from './components/ThemeToggle';

const navItems = [
  { href: '/', label: 'ראשי', icon: 'fa-house' },
  { href: '/expertise', label: 'התמחות', icon: 'fa-layer-group' },
  { href: '/projects', label: 'פרויקטים', icon: 'fa-briefcase' },
  { href: '/contact', label: 'צור קשר', icon: 'fa-paper-plane' },
];

export default function Navbar() {
  const pathname = usePathname() || '';
  const isActive = (href: string) => (href === '/' ? pathname === '/' : pathname.startsWith(href));

  return (
    <>
      {/* דסקטופ: לוגו בימין, ניווט צף במרכז, החלפת מצב בשמאל — מאוזן וסימטרי */}
      <header className="fixed inset-x-0 top-5 z-[100] hidden px-6 md:block lg:px-10">
        <div className="mx-auto grid max-w-[1400px] grid-cols-[1fr_auto_1fr] items-center gap-4">
          <div className="flex justify-start">
            <Logo className="glass rounded-2xl px-4 py-2.5" />
          </div>

          <nav aria-label="ניווט ראשי" className="glass flex items-center gap-1 rounded-2xl p-1.5">
            {navItems.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? 'page' : undefined}
                  className={`rounded-xl px-5 py-2.5 text-sm font-semibold transition-all duration-300 lg:px-6 ${
                    active
                      ? 'bg-slate-900 text-white shadow-md dark:bg-white dark:text-slate-900'
                      : 'text-slate-500 hover:bg-slate-900/5 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-white/10 dark:hover:text-white'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex justify-end">
            <ThemeToggle />
          </div>
        </div>
      </header>

      {/* מובייל: Top Bar קומפקטי */}
      <header className="fixed inset-x-3 top-3 z-[100] md:hidden">
        <div className="glass flex items-center justify-between rounded-2xl !bg-white/[0.97] py-1.5 pe-1.5 ps-4 dark:!bg-slate-900/[0.97]">
          <Logo />
          <ThemeToggle className="h-10 w-10 !border-transparent !bg-transparent !shadow-none" />
        </div>
      </header>

      {/* מובייל: בר ניווט תחתון בסגנון אפליקציה */}
      <nav
        aria-label="ניווט ראשי"
        className="glass fixed inset-x-4 bottom-4 z-[100] rounded-3xl !bg-white/[0.97] p-1.5 shadow-lg md:hidden dark:!bg-slate-900/[0.97]"
        style={{ marginBottom: 'env(safe-area-inset-bottom)' }}
      >
        <ul className="grid grid-cols-4 gap-1">
          {navItems.map((item) => {
            const active = isActive(item.href);
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={active ? 'page' : undefined}
                  className={`flex flex-col items-center gap-1 rounded-2xl py-2 text-[11px] font-semibold transition-colors ${
                    active
                      ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900'
                      : 'text-slate-500 active:bg-slate-900/5 dark:text-slate-400 dark:active:bg-white/10'
                  }`}
                >
                  <i className={`fa-solid ${item.icon} text-base`} aria-hidden="true" />
                  <span>{item.label}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </>
  );
}
