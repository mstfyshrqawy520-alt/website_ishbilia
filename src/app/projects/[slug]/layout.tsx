import type { Metadata } from 'next';
import plots from '@/data/plots.json';
import plotMedia from '@/data/plotMedia.json';
import { projectsData } from '@/data/projects';

const zoneNames: Record<string, string> = {
  rawda: 'الروضة والريحان',
  z21: 'المنطقة 21',
  golden: 'المنطقة الذهبية (22)',
  z29: 'المنطقة 29',
  z35: 'المنطقة 35',
};

type Plot = (typeof plots)[keyof typeof plots];

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;

  // the long slugs (ishbilia-1164-golden-zone) show the detail page; point search engines at the plot page instead
  const project = projectsData.find((p) => p.slug === slug);
  const plot = slug in plots ? slug : project && project.plotNumber in plots ? project.plotNumber : undefined;
  if (!plot) return { title: 'مشروعات إشبيلية — مدينة السادات' };

  const data = (plots as Record<string, Plot>)[plot];
  const zone = zoneNames[data.zone];
  const units = [...data.ground, ...data.typical];
  const areas = units.map((u) => u.area);
  const range = `${Math.min(...areas)} إلى ${Math.max(...areas)}`;
  const gardens = units.some((u) => 'garden' in u && u.garden);
  const title = `شقق للبيع في قطعة ${plot} — ${zone}، مدينة السادات | إشبيلية`;
  const description = `قطعة ${plot} في ${zone} بمدينة السادات: ${units.length} ${units.length > 2 ? 'شقق' : 'شقتان'} بمساحات من ${range} م²${gardens ? '، وأرضي بحديقة خاصة' : ''}. ${data.near.slice(0, 2).join('، ')}. شوف المخططات والموقع واحجز على واتساب.`;
  const image = (plotMedia as Record<string, { facade: { src: string; w: number; h: number } }>)[plot].facade;

  return {
    title,
    description,
    alternates: { canonical: `/projects/${plot}` },
    openGraph: {
      title,
      description,
      type: 'website',
      locale: 'ar_EG',
      siteName: 'Ishbilia',
      images: [{ url: image.src, width: image.w, height: image.h, alt: `قطعة ${plot} — ${zone}` }],
    },
  };
}

export default function ProjectLayout({ children }: { children: React.ReactNode }) {
  return children;
}
