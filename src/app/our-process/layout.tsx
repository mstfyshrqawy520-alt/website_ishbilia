import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'مراحل العمل في إشبيلية — من الترخيص حتى التسليم',
  description: 'مراحل تنفيذ مشروعات إشبيلية من التراخيص والتصميم حتى البناء والتسليم.',
  alternates: { canonical: '/our-process' },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
