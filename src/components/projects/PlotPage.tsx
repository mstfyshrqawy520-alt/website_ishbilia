'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import plots from '@/data/plots.json';
import media from '@/data/plotMedia.json';
import { plotLocationsData } from '@/data/projects';
import { usePlotMapModal } from '@/context/PlotMapContext';
import DriveMedia from '@/components/projects/DriveMedia';
import ZoneMedia from '@/components/projects/ZoneMedia';
import s from '@/app/projects/1341/page.module.css';

export type PlotUnit = { area: number; garden?: number; beds: number; baths: number; pos: string };
export type Plot = { zone: string; near: string[]; ground: PlotUnit[]; typical: PlotUnit[]; phones: string[]; groundWhole?: PlotUnit };
type Img = { src: string; w: number; h: number };
type Media = {
  facade: Img & { real?: boolean };
  pages: (Img & { kind: string })[];
  photos: Img[];
  renders: (Img & { label: string })[];
};

export const zoneNames: Record<string, [string, string]> = {
  rawda: ['الروضة والريحان', 'Al-Rawda & Al-Rayhan'],
  z21: ['المنطقة 21', 'Zone 21'],
  golden: ['المنطقة الذهبية (22)', 'The Golden Zone (22)'],
  z29: ['المنطقة 29', 'Zone 29'],
  z35: ['المنطقة 35', 'Zone 35'],
};

const pageTitles: Record<string, string> = {
  location: 'الموقع',
  ground: 'مخطط الدور الأرضي',
  typical: 'مخطط الدور المتكرر',
  details: 'الموقع ومخططات الأدوار',
};

/** A drawing from the brochure; tap opens it full size so the dimensions can be read. */
function Sheet({ img }: { img: Img & { kind: string } }) {
  return (
    <a href={img.src} target="_blank" rel="noopener" className={`${s.frame} ${s.sheet}`}>
      <Image src={img.src} alt={pageTitles[img.kind]} width={img.w} height={img.h} sizes="(max-width: 900px) 100vw, 560px" className={s.fluid} />
      <span>اضغط للتكبير</span>
    </a>
  );
}

export default function PlotPage({ plot, calculatorHref }: { plot: string; calculatorHref?: string }) {
  const data = (plots as Record<string, Plot>)[plot];
  const m = (media as unknown as Record<string, Media>)[plot];
  const { openPlotMap } = usePlotMapModal();
  const [zone] = zoneNames[data.zone];

  const floors = [
    { id: 'ground', name: 'الأرضي', units: [...data.ground, ...(data.groundWhole ? [data.groundWhole] : [])] },
    { id: 'typical', name: 'المتكرر', units: data.typical },
  ].filter((f) => f.units.length);

  const [floorId, setFloorId] = useState(floors[0].id);
  const [unit, setUnit] = useState(0);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [sent, setSent] = useState(false);

  const floor = floors.find((f) => f.id === floorId)!;
  const u = floor.units[unit] ?? floor.units[0];
  const all = floors.flatMap((f) => f.units);
  const areas = all.map((x) => x.area);
  const plan = m.pages.find((p) => p.kind === floorId);
  const location = m.pages.find((p) => p.kind === 'location');
  const details = m.pages.find((p) => p.kind === 'details');
  const go = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  const pickFloor = (id: string) => {
    setFloorId(id);
    setUnit(0);
  };
  const label = (x: PlotUnit) => `${x.area} م² • ${x.pos}`;

  const send = (e: React.FormEvent) => {
    e.preventDefault();
    const text = `طلب حجز — قطعة ${plot} (${zone})
الاسم: ${name}
الموبايل: ${phone}
الدور: ${floor.name}
الشقة: ${label(u)}`;
    window.open(`https://wa.me/2${data.phones[0]}?text=${encodeURIComponent(text)}`, '_blank');
    setSent(true);
  };

  return (
    <div className={s.page} dir="rtl">
      <section className={`${s.section} ${s.plotHero}`}>
        <div>
          <p className={s.kicker}>مشروع سكني • {zone} • مدينة السادات</p>
          <h1>قطعة {plot}</h1>
          <dl className={s.stats}>
            <div><dt>{Math.min(...areas)}–{Math.max(...areas)}</dt><dd>م² مساحات الشقق</dd></div>
            <div><dt>{data.typical.length}</dt><dd>شقق في الدور المتكرر</dd></div>
            <div><dt>{data.ground.length || '—'}</dt><dd>شقق في الأرضي</dd></div>
          </dl>
          <div className={s.actions}>
            <button className={s.gold} onClick={() => go('floors')}>استكشف الشقق</button>
            <button className={s.ghost} onClick={() => go('book')}>احجز وحدتك</button>
          </div>
        </div>
        <div className={s.frame}>
          <Image src={m.facade.src} alt={m.facade.real ? `قطعة ${plot} على الطبيعة` : `تصميم واجهة قطعة ${plot}`} width={m.facade.w} height={m.facade.h} sizes="(max-width: 900px) 100vw, 560px" preload className={s.fluid} />
        </div>
      </section>

      <section className={s.section} id="floors">
        <h2><small>01 — الشقق</small>اختار دورك وشقتك</h2>
        <div className={s.split}>
          <div className={s.list}>
            <div className={s.tabs}>
              {floors.map((f) => (
                <button key={f.id} aria-pressed={f.id === floorId} onClick={() => pickFloor(f.id)}>الدور {f.name}</button>
              ))}
            </div>
            <div className={s.units}>
              {floor.units.map((x, i) => (
                <button key={i} aria-pressed={x === u} onClick={() => setUnit(i)} className={s.unit}>
                  <em>{x.area} م²</em>
                  <strong>{x === data.groundWhole ? 'بديل: شقة واحدة' : `شقة ${i + 1}`}</strong>
                  <span>{x.pos}</span>
                  <span>{x.beds} غرف • {x.baths} حمام</span>
                  {x.garden && <span className={s.garden}>حديقة {x.garden} م²</span>}
                </button>
              ))}
            </div>
            <button className={s.gold} onClick={() => go('book')}>احجز شقة {label(u)}</button>
            {calculatorHref && <Link className={s.ghost} href={calculatorHref}>حاسبة التقسيط وتفاصيل المشروع</Link>}
          </div>
          {plan && <Sheet img={plan} />}
          {details && <Sheet img={details} />}
        </div>
      </section>

      {m.renders.length > 0 && (
        <section className={s.section}>
          <h2><small>الشقق من الداخل</small>كل شقة لوحدها</h2>
          <div className={s.gallery}>
            {m.renders.map((r) => (
              <figure key={r.src}>
                <a href={r.src} target="_blank" rel="noopener">
                  <Image src={r.src} alt={r.label} width={r.w} height={r.h} sizes="(max-width: 700px) 50vw, 260px" />
                </a>
                {!r.label.startsWith('IMG') && <figcaption>{r.label}</figcaption>}
              </figure>
            ))}
          </div>
        </section>
      )}

      <section className={s.section}>
        <h2><small>02 — الموقع</small>موقع قطعة {plot}</h2>
        <div className={s.split}>
          {location && <Sheet img={location} />}
          <div className={s.list}>
            <ul className={s.facts}>
              {data.near.map((x, i) => <li key={x}><b>{i + 1}</b>{x}</li>)}
            </ul>
            {plotLocationsData[plot] && <button className={s.ghost} onClick={() => openPlotMap(plot)}>📍 شوف القطعة على الخريطة</button>}
            <ZoneMedia zone={data.zone} />
          </div>
        </div>
      </section>

      {m.photos.length > 0 && (
        <section className={s.section}>
          <h2><small>من أرض الواقع</small>صور الموقع</h2>
          <div className={s.gallery}>
            {m.photos.map((p, i) => (
              <a key={p.src} href={p.src} target="_blank" rel="noopener">
                <Image src={p.src} alt={`قطعة ${plot} — صورة ${i + 1}`} width={p.w} height={p.h} sizes="(max-width: 700px) 50vw, 260px" />
              </a>
            ))}
          </div>
        </section>
      )}

      <DriveMedia plot={plot} />

      <section className={s.section} id="book">
        <h2><small>للحجز والاستفسار</small>احجز وحدتك الآن</h2>
        <form className={s.form} onSubmit={send}>
          <label>الاسم<input required value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" /></label>
          <label>رقم الموبايل<input required type="tel" inputMode="tel" dir="ltr" value={phone} onChange={(e) => setPhone(e.target.value)} autoComplete="tel" /></label>
          <label>الدور
            <select value={floorId} onChange={(e) => pickFloor(e.target.value)}>
              {floors.map((f) => <option key={f.id} value={f.id}>الدور {f.name}</option>)}
            </select>
          </label>
          <label>الشقة
            <select value={floor.units.indexOf(u)} onChange={(e) => setUnit(Number(e.target.value))}>
              {floor.units.map((x, i) => <option key={i} value={i}>{label(x)}</option>)}
            </select>
          </label>
          <button className={s.gold} type="submit">إرسال الطلب على واتساب</button>
          {sent && <p role="status">فتحنا لك واتساب، اضغط «إرسال» هناك علشان طلبك يوصلنا.</p>}
          <p className={s.phones}>
            {data.phones.map((p) => <a key={p} href={`tel:${p}`} dir="ltr">{p}</a>)}
          </p>
        </form>
      </section>
    </div>
  );
}
