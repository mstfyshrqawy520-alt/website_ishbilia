'use client';

import { useState } from 'react';
import media from '@/data/plotMedia.json';
import s from '@/app/projects/1341/page.module.css';

type Video = { id: string; title: string };

/** Videos and brochure are served straight from the company's Google Drive. */
export default function DriveMedia({ plot }: { plot: string }) {
  const m = (media as Record<string, { brochure: string; videos: Video[] }>)[plot];
  const [open, setOpen] = useState<string[]>([]);
  if (!m) return null;

  return (
    <section className={s.section}>
      <h2><small>من ملفات المشروع</small>{m.videos.length ? 'الفيديو والبروشور' : 'البروشور'}</h2>
      <div className={s.videos}>
        {m.videos.map((v) => (
          <figure key={v.id}>
            <div className={s.video}>
              {open.includes(v.id) ? (
                <iframe src={`https://drive.google.com/file/d/${v.id}/preview`} title={v.title} allow="autoplay; fullscreen" allowFullScreen />
              ) : (
                <button onClick={() => setOpen([...open, v.id])} aria-label={`تشغيل ${v.title}`}>▶</button>
              )}
            </div>
            <figcaption>{v.title}</figcaption>
          </figure>
        ))}
      </div>
      <div className={s.actions}>
        <a className={s.gold} href={`https://drive.google.com/file/d/${m.brochure}/view`} target="_blank" rel="noopener noreferrer">
          فتح البروشور كامل
        </a>
      </div>
    </section>
  );
}
