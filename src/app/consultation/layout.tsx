import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'طلب استشارة عقارية من إشبيلية',
  description: 'احجز استشارة مجانية مع إشبيلية بخصوص الاستثمار العقاري أو تطوير أرضك في مدينة السادات.',
  alternates: { canonical: '/consultation' },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
