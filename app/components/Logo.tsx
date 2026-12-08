import Image from 'next/image';
import Link from 'next/link';

// שתי גרסאות שקופות של הלוגו: כהה למצב בהיר ולבנה למצב כהה — ניגודיות מלאה בשני המצבים.
export default function Logo({ className = '' }: { className?: string }) {
  return (
    <Link href="/" aria-label="Lior Kima — לדף הבית" className={`inline-flex items-center gap-2.5 ${className}`}>
      <Image src="/logo-mark-light.png" alt="" width={849} height={563} priority className="h-8 w-auto dark:hidden" />
      <Image src="/logo-mark-dark.png" alt="" width={849} height={563} priority className="hidden h-8 w-auto dark:block" />
      <span className="text-sm font-bold uppercase tracking-tight text-slate-900 dark:text-white" dir="ltr">
        Lior Kima
      </span>
    </Link>
  );
}
