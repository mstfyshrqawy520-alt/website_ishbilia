import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'عن إشبيلية للتطوير العقاري — مدينة السادات',
  description: 'تعرف على شركة إشبيلية للتطوير العقاري ومشروعاتها وطريقة عملها في مدينة السادات.',
  alternates: { canonical: '/about' },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
