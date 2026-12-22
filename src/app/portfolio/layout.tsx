import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'أعمال إشبيلية — مشروعات سكنية في مدينة السادات',
  description: 'معرض أعمال ومشروعات إشبيلية السكنية في مدينة السادات.',
  alternates: { canonical: '/portfolio' },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
