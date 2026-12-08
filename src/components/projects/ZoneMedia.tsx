'use client';

import { useState } from 'react';
import s from './ZoneMedia.module.css';

const IMG = '/images/zones';
const golden = { src: `${IMG}/golden.jpg`, title: 'خريطة المناطق 21 و22 و29', titleEn: 'Map of Zones 21, 22 and 29' };

// Aerial videos stream from the company's Google Drive; zones without one show the map only.
export const zoneMedia: Record<string, { map: { src: string; title: string; titleEn: string }; videos: string[] }> = {
  golden: { map: golden, videos: [] },
  z21: { map: golden, videos: [] },
  z29: { map: golden, videos: [] },
  rawda: {
    map: { src: `${IMG}/rawda.jpg`, title: 'خريطة الروضة', titleEn: 'Al-Rawda map' },
    videos: ['19spKtZ5XmE1h9phxjiGe9e8KRui7wNyR'],
  },
  z35: {
    map: { src: `${IMG}/z35.jpg`, title: 'خريطة المنطقة 35', titleEn: 'Zone 35 map' },
    videos: ['1FcLrrWY7VBAtrF46voYPNdURAgBTKVpA', '1LrSAFZ-8a0l3T-0bDL_TrjI_-64IeW03'],
  },
};

export default function ZoneMedia({ zone, isAr = true }: { zone: string; isAr?: boolean }) {
  const [open, setOpen] = useState('');
  const m = zoneMedia[zone];

  return (
    <div className={s.zone}>
      <div className={s.buttons}>
        <a href={m.map.src} target="_blank" rel="noopener">🗺️ {isAr ? 'خريطة المنطقة' : 'Zone map'}</a>
        {m.videos.map((id, i) => (
          <button key={id} type="button" aria-pressed={open === id} onClick={() => setOpen(open === id ? '' : id)}>
            🚁 {isAr ? 'شوفها من الجو' : 'Aerial view'}{m.videos.length > 1 ? ` ${i + 1}` : ''}
          </button>
        ))}
      </div>
      {open && m.videos.includes(open) && (
        <iframe className={s.video} src={`https://drive.google.com/file/d/${open}/preview`} title={isAr ? 'فيديو المنطقة من الجو' : 'Aerial video of the zone'} allow="autoplay; fullscreen" allowFullScreen />
      )}
      <a href={m.map.src} target="_blank" rel="noopener" className={s.map}>
        {/* plain img: the map must stay at full resolution when zoomed */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={m.map.src} alt={isAr ? m.map.title : m.map.titleEn} loading="lazy" />
        <span>{isAr ? `${m.map.title} — اضغط للتكبير` : `${m.map.titleEn} — tap to enlarge`}</span>
      </a>
    </div>
  );
}
