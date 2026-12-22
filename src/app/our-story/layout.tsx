import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'قصة إشبيلية للتطوير العقاري',
  description: 'من أين بدأت إشبيلية وكيف تبني مشروعاتها السكنية في مدينة السادات.',
  alternates: { canonical: '/our-story' },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
