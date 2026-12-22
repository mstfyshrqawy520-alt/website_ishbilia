import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'مشروعات إشبيلية في مدينة السادات — شقق للبيع بمخططات وحدائق خاصة',
  description: 'استعرض 42 قطعة في المنطقة الذهبية والروضة والريحان والمناطق 21 و29 و35 بمدينة السادات: مساحات الشقق والمخططات والموقع والحجز على واتساب.',
  alternates: { canonical: '/projects' },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
