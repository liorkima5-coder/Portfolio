# Lior Kima — Portfolio

אתר תיק העבודות של ליאור קימה (Data Scientist & BI Developer). האתר בעברית מלאה (RTL), עם מצב כהה/בהיר ועיצוב Glassmorphism, ומותאם לדסקטופ ולמובייל (ניווט תחתון בסגנון אפליקציה).

**אתר חי:** https://portfolio-lior-kima.vercel.app

## סטאק
- Next.js 16 (App Router), React 19, TypeScript 5 (strict)
- Tailwind CSS v4 (Dark mode לפי class על `<html>`)
- פונט Rubik (`next/font`), אייקונים Font Awesome 6
- טופס יצירת קשר ששולח ל-Google Apps Script (Google Sheets)

## הרצה מקומית
```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # בנייה לפרודקשן
npm run lint
```

## מבנה
```
app/
  layout.tsx               מעטפת: Theme, Navbar, רקע, Footer, metadata כללי
  Navbar.tsx               ניווט עליון בדסקטופ + Top Bar ובר תחתון במובייל
  page.tsx                 דף הבית (Hero + הורדת קורות חיים)
  expertise/page.tsx       תחומי התמחות
  projects/page.tsx        רשימת הפרויקטים
  projects/[id]/page.tsx   עמוד פרויקט (Server Component, generateStaticParams + generateMetadata)
  contact/                 עמוד יצירת קשר + ContactForm (Client)
  not-found.tsx            עמוד 404
  components/              ThemeProvider, ThemeToggle, Logo, ContactLinks, CvButtons, ProjectImage
  icon.png, apple-icon.png, opengraph-image.png
data/
  projects.ts              מקור האמת לכל הפרויקטים (SingleProject / MultiProject)
  contact.ts               פרטי קשר, קבצי קורות חיים וכתובת הטופס
public/                    צילומי מסך, לוגו (גרסה בהירה וכהה), קורות חיים ו-PDF של דשבורדים
```

## עדכון תוכן
- **הוספת/עריכת פרויקט:** עורכים רק את `data/projects.ts`. עמוד הרשימה ועמוד הפרויקט מתעדכנים אוטומטית.
- **פרטי קשר / קורות חיים:** `data/contact.ts` (הקבצים עצמם ב-`public/`).
- **כתובת האתר ל-SEO:** משתנה סביבה `NEXT_PUBLIC_SITE_URL` (ברירת מחדל: כתובת ה-Vercel).
