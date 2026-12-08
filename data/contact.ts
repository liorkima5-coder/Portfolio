// פרטי קשר וקבצים להורדה — מקום אחד לעדכון.

export const contact = {
  name: 'ליאור קימה',
  nameEn: 'Lior Kima',
  phoneDisplay: '052-5759116',
  phoneIntl: '+972525759116',
  email: 'lior.kima5@gmail.com',
  linkedin: 'https://www.linkedin.com/in/lior-kima31/',
  github: 'https://github.com/liorkima5-coder',
} as const;

export interface ContactLink {
  id: string;
  label: string;
  href: string;
  /** מחלקות Font Awesome */
  icon: string;
  external: boolean;
}

export const contactLinks: ContactLink[] = [
  {
    id: 'whatsapp',
    label: 'WhatsApp',
    href: `https://wa.me/${contact.phoneIntl.replace('+', '')}`,
    icon: 'fa-brands fa-whatsapp',
    external: true,
  },
  { id: 'phone', label: 'חיוג ישיר', href: `tel:${contact.phoneIntl}`, icon: 'fa-solid fa-phone', external: false },
  { id: 'email', label: 'אימייל', href: `mailto:${contact.email}`, icon: 'fa-solid fa-envelope', external: false },
  { id: 'linkedin', label: 'LinkedIn', href: contact.linkedin, icon: 'fa-brands fa-linkedin-in', external: true },
  { id: 'github', label: 'GitHub', href: contact.github, icon: 'fa-brands fa-github', external: true },
];

export const cvFiles = [
  { id: 'he', label: 'קורות חיים (עברית)', href: '/Lior_Kima_CV_HE.pdf', lang: 'he' },
  { id: 'en', label: 'Resume (English)', href: '/Lior_Kima_CV_EN.pdf', lang: 'en' },
] as const;

/** כתובת ה-Web App של Google Apps Script שאליה נשלח טופס יצירת הקשר */
export const CONTACT_FORM_ENDPOINT =
  'https://script.google.com/macros/s/AKfycbw4Pk92yGelNebNThg_VYwov3Q1ESskGl_4GDwZ_icdXUsyWgRFNaLs1rsjmFQPKGVC/exec';
