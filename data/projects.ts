// מקור אמת יחיד לכל הפרויקטים באתר.
// גם עמוד הרשימה (/projects) וגם עמודי הפרויקט (/projects/[id]) קוראים מכאן.

export interface ProjectImage {
  src: string;
  width: number;
  height: number;
  alt: string;
}

interface ProjectBase {
  id: string;
  title: string;
  /** שורת הסטאק שמוצגת בכרטיס */
  stack: string[];
  /** תיאור קצר לכרטיס ברשימת הפרויקטים */
  summary: string;
  /** תמונת הכרטיס */
  cover: ProjectImage;
}

export interface SingleProject extends ProjectBase {
  isMulti: false;
  /** תיאור מורחב לעמוד הפרויקט */
  description: string;
  tasks: string[];
  /** קישור לגרסה החיה */
  url: string;
  /** תמונה מלאה לעמוד הפרויקט (ברירת מחדל: cover) */
  fullImage?: ProjectImage;
}

export interface SubProject {
  title: string;
  image: ProjectImage;
  tasks: string[];
  /** קובץ PDF להורדה */
  pdf: string;
}

export interface MultiProject extends ProjectBase {
  isMulti: true;
  description: string;
  projects: SubProject[];
}

export type Project = SingleProject | MultiProject;

export const projects: Project[] = [
  {
    id: 'loco-ai',
    title: 'Loco-AI — פלטפורמת AI Workspace מרובת מודלים',
    stack: ['Next.js', 'TypeScript', 'Supabase', 'OpenRouter API', 'FastAPI', 'Tailwind CSS'],
    summary:
      'פלטפורמת SaaS שמאגדת את מודלי ה-AI המובילים (GPT, Claude, Gemini) בסביבת עבודה אחת, עם ניתוב מודלים חכם וממשק דו-לשוני.',
    cover: { src: '/locoai-card.png', width: 1440, height: 900, alt: 'מסך הבית של Loco-AI' },
    isMulti: false,
    description:
      'פלטפורמת SaaS המאגדת מודלי AI מובילים (GPT, Claude, Gemini) תחת סביבת עבודה אחודה, עם ניתוב חכם בין מודלים, הפקת מסמכים ומצגות, וניהול מנויים מלא.',
    tasks: [
      'מנגנון ניתוב מודלים חכם (LLM Routing) שבוחר את המודל המתאים לכל משימה, דרך OpenRouter API.',
      'יצירת מסמכים ומצגות אוטומטית על ידי שירות FastAPI ייעודי.',
      'שיחות קוליות עם המודלים, לצד ממשק צ׳אט מלא.',
      'ממשק דו-לשוני מלא (עברית/אנגלית) עם תמיכת RTL/LTR.',
      'ניהול מנויים וסליקה, כולל מכסות שימוש לפי מסלול.',
      'פורטל Admin לניטור שימוש, משתמשים ועלויות בזמן אמת, מבוסס Supabase.',
    ],
    url: 'https://www.loco-ai.app/',
  },
  {
    id: 'classkim',
    title: 'ClassKim — מערכת ניהול ותכנון פדגוגי חכמה',
    stack: ['Next.js', 'TypeScript', 'Supabase', 'Tailwind CSS', 'PWA'],
    summary:
      'אפליקציית Web למורים ולבתי ספר: מערכת שעות, יומן תכנון הוראה ומעקב אחר ההספק של כל כיתה לאורך השנה.',
    cover: { src: '/classkim-card.png', width: 1440, height: 900, alt: 'מסך הכניסה של ClassKim' },
    isMulti: false,
    description:
      'מערכת Web אפליקטיבית לניהול מערכת שעות ותכנון הוראה עבור מורים ובתי ספר, בחוויית Mobile-First שאפשר להתקין כאפליקציה (PWA).',
    tasks: [
      'תצוגות יומית, שבועית וחודשית עם חלוקה ל-10 שעות לימוד.',
      'סנכרון אוטומטי עם לוח החגים והמועדים בישראל.',
      'ניהול דינמי של מילוי מקום ושעות פרטניות.',
      'אימות משתמשים מאובטח (Supabase Auth, כולל כניסה עם Google).',
      'חוויית Mobile-First ו-PWA להתקנה על הטלפון.',
    ],
    url: 'https://class-kim.vercel.app/',
  },
  {
    id: 'clinicpro',
    title: 'ClinicPro Enterprise',
    stack: ['Next.js', 'TiDB', 'BI Analytics'],
    summary:
      'מערכת SaaS מתקדמת לניהול מרפאות המשלבת דשבורדים של BI, מעקב מדדי BMI וניהול פיננסי בזמן אמת.',
    cover: { src: '/Clinic.png', width: 891, height: 865, alt: 'לוגו ClinicPro' },
    isMulti: false,
    description:
      'מערכת SaaS מקיפה לניהול מרפאות, המשלבת ניתוח נתונים מתקדם (BI), מעקב מדדים פיזיולוגיים וניהול יומן תורים חכם.',
    tasks: [
      'בניית ארכיטקטורת Full-Stack מבוססת Next.js ו-TiDB Serverless לאחסון נתונים רפואיים.',
      'פיתוח דשבורד BI למנהלי מערכת הכולל ויזואליזציה של הכנסות לפי מרפאה ועומסי עבודה בזמן אמת.',
      'הטמעת אלגוריתם לחישוב מדדי BMI ופרופיל בריאותי אינטראקטיבי עבור מטופלים.',
      'עיצוב ממשק משתמש (UI/UX) מודרני בשיטת Glassmorphism עם תמיכה מלאה ב-RTL.',
      'פיתוח מנגנון ניהול פיננסי למטפלים המאפשר מעקב הכנסות מצטברות לפי תעריפים אישיים.',
    ],
    url: 'https://clinic-pro-omega.vercel.app/',
  },
  {
    id: 'smartstock',
    title: 'SmartStock',
    stack: ['Supabase', 'Netlify', 'Inventory & POS'],
    summary:
      'ניהול מלאי, קופה ולקוחות בממשק אחד מחודש: נקודות הזמנה אוטומטיות, תחזיות מלאי וסנכרון בין מחסנים בזמן אמת.',
    cover: { src: '/smartstock-new.png', width: 1440, height: 900, alt: 'מסך הכניסה המחודש של SmartStock' },
    isMulti: false,
    description:
      'פלטפורמת Web לניהול מלאי ושרשרת אספקה, בממשק משתמש מחודש שמחבר מלאי, קופה ולקוחות במקום אחד ונועד לצמצם מלאי מת ולשפר את תהליכי הרכש.',
    tasks: [
      'ממשק משתמש מחודש ו-Mobile-First לעבודה מהטלפון, ליד הדלפק ובמחסן.',
      'ניהול מלאי חכם עם התראות על מלאי נמוך וקליטת סחורה.',
      'אוטומציה של נקודות הזמנה מחדש (Reorder Points).',
      'תחזיות מלאי וניתוח רווח ומוצרים מובילים.',
      'ניהול ריבוי מחסנים עם סנכרון נתונים בזמן אמת.',
    ],
    url: 'https://smartstockls.netlify.app/',
  },
  {
    id: 'citypulse',
    title: 'CityPulseAI',
    stack: ['Next.js', 'Supabase'],
    summary: 'ניתוח נתונים מוניציפליים מבוסס מודלים לחיזוי לשיפור שירותים עירוניים.',
    cover: { src: '/citypulse-card.png', width: 1894, height: 994, alt: 'דשבורד CityPulseAI' },
    isMulti: false,
    description:
      'מערכת תומכת החלטה (DSS) לערים חכמות, המנתחת נתוני תושבים ותשתיות לשיפור איכות החיים העירונית.',
    tasks: [
      'פיתוח מודלים לחיזוי מגמות עירוניות ודמוגרפיות באמצעות Machine Learning.',
      'ניתוח נתונים גיאוגרפיים (GIS) לזיהוי פערים בשירותים מוניציפליים.',
      'בניית ממשק אינטראקטיבי לקבלת החלטות מבוססות דאטה ב-Vercel.',
    ],
    url: 'https://city-pulse-ai-two.vercel.app/',
  },
  {
    id: 'bi',
    title: 'דשבורדים וניתוח נתונים',
    stack: ['Power BI', 'Data Analysis'],
    summary: 'הפקת תובנות עסקיות ותפעוליות באמצעות ויזואליזציה מתקדמת של נתוני עתק.',
    cover: { src: '/bi-card.png', width: 1272, height: 808, alt: 'דשבורדים ב-Power BI' },
    isMulti: true,
    description: 'שני פרויקטי BI מלאים ב-Power BI, מאיסוף הנתונים ועד דשבורד ניהולי, כל אחד עם קובץ ניתוח מלא להורדה.',
    projects: [
      {
        title: '1. ניתוח E-commerce (Olist)',
        image: { src: '/ecommerce-full.png', width: 1299, height: 772, alt: 'דשבורד ניתוח E-commerce של Olist' },
        tasks: [
          'פיתוח תהליכי ETL לאיחוד מקורות נתונים מרובים.',
          'בניית מודל נתונים רלציוני לאופטימיזציית שאילתות.',
          'יצירת דשבורד KPIs לניטור זמני אספקה ורווחיות.',
        ],
        pdf: '/Ecommerce_Analysis.pdf',
      },
      {
        title: '2. ניתוח מדדי בריאות ויעילות תפעולית - רשת מרפאות',
        image: {
          src: '/healthcare-dashboard.png',
          width: 1522,
          height: 880,
          alt: 'דשבורד מדדי בריאות של רשת מרפאות',
        },
        tasks: [
          'ויזואליזציה של עומסי מרפאה לפי שעות פעילות.',
          'ניתוח מגמות ביקוש לשיפור הקצאת משאבים רפואיים.',
          'זיהוי צווארי בקבוק בתהליכי קליטת מטופלים.',
        ],
        pdf: '/Healthcare_Analysis.pdf',
      },
    ],
  },
];

export function getProject(id: string): Project | undefined {
  return projects.find((p) => p.id === id);
}
