import type { Metadata } from 'next';

const title = 'شقق للبيع في قطعة 1341 — المنطقة 29، مدينة السادات | إشبيلية';
const description = 'قطعة 1341 في المنطقة 29 بمدينة السادات: 6 شقق بمساحات من 120 إلى 145 م²، رابع نمرة من طريق الأكسدة. جولة تفاعلية داخل الشقة واحجز على واتساب.';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/projects/1341' },
  openGraph: { title, description, type: 'website', locale: 'ar_EG', siteName: 'Ishbilia', images: [{ url: '/images/projects/1341/aerial.jpg' }] },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
