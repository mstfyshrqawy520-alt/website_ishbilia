import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'تواصل مع إشبيلية — حجز شقق في مدينة السادات',
  description: 'تواصل مع فريق مبيعات إشبيلية على واتساب أو بالتليفون لحجز شقة أو طلب معاينة في مدينة السادات.',
  alternates: { canonical: '/contact' },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
