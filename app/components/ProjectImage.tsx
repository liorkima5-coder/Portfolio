'use client';

import Image from 'next/image';
import { useState } from 'react';
import type { ProjectImage as ProjectImageData } from '@/data/projects';

interface Props {
  image: ProjectImageData;
  sizes: string;
  priority?: boolean;
  /** fill: התמונה ממלאת מיכל עם יחס קבוע (כרטיסים). אחרת: גובה טבעי */
  fill?: boolean;
  className?: string;
}

// next/image עם גיבוי אלגנטי: אם התמונה לא נטענת מוצג משטח עם אייקון במקום תמונה שבורה.
export default function ProjectImage({ image, sizes, priority, fill, className = '' }: Props) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={image.alt}
        className={`flex items-center justify-center bg-gradient-to-br from-slate-100 to-slate-200 text-slate-400 dark:from-slate-800 dark:to-slate-900 dark:text-slate-600 ${
          fill ? 'absolute inset-0' : 'aspect-[16/10] w-full'
        }`}
      >
        <i className="fa-regular fa-image text-4xl" aria-hidden="true" />
      </div>
    );
  }

  return fill ? (
    <Image
      src={image.src}
      alt={image.alt}
      fill
      sizes={sizes}
      priority={priority}
      onError={() => setFailed(true)}
      className={`object-cover object-top ${className}`}
    />
  ) : (
    <Image
      src={image.src}
      alt={image.alt}
      width={image.width}
      height={image.height}
      sizes={sizes}
      priority={priority}
      onError={() => setFailed(true)}
      className={`h-auto w-full ${className}`}
    />
  );
}
