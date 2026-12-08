import { contactLinks } from '@/data/contact';

const brandHover: Record<string, string> = {
  whatsapp: 'hover:text-[#25D366]',
  phone: 'hover:text-blue-600 dark:hover:text-blue-400',
  email: 'hover:text-rose-500',
  linkedin: 'hover:text-[#0A66C2] dark:hover:text-[#5aa2e8]',
  github: 'hover:text-slate-900 dark:hover:text-white',
};

export default function ContactLinks({ size = 'lg', className = '' }: { size?: 'sm' | 'lg'; className?: string }) {
  const box = size === 'lg' ? 'h-14 w-14 rounded-2xl text-xl' : 'h-10 w-10 rounded-xl text-base';

  return (
    <ul className={`flex flex-wrap items-center justify-center gap-3 ${className}`}>
      {contactLinks.map((link) => (
        <li key={link.id}>
          <a
            href={link.href}
            aria-label={link.label}
            title={link.label}
            {...(link.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            className={`glass inline-flex ${box} items-center justify-center text-slate-500 transition-all duration-300 hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 dark:text-slate-400 ${brandHover[link.id] ?? ''}`}
          >
            <i className={link.icon} aria-hidden="true" />
          </a>
        </li>
      ))}
    </ul>
  );
}
