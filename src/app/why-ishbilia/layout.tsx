import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'لماذا إشبيلية — التطوير العقاري في مدينة السادات',
  description: 'ما الذي يميز إشبيلية في التطوير العقاري ببناء وتشطيب ومتابعة مشروعاتها بمدينة السادات.',
  alternates: { canonical: '/why-ishbilia' },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
