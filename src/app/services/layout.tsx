import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'خدمات إشبيلية — تطوير أراضي وتصميم وبناء وتراخيص في السادات',
  description: 'خدمات التطوير العقاري من إشبيلية: تطوير الأراضي بالشراكة، التصميم المعماري، التراخيص، البناء والتشطيب في مدينة السادات.',
  alternates: { canonical: '/services' },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
