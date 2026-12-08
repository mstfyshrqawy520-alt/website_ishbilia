'use client';

import { useRef, useState } from 'react';
import Image from 'next/image';
import s from './page.module.css';
import DriveMedia from '@/components/projects/DriveMedia';
import ZoneMedia from '@/components/projects/ZoneMedia';

// NOTE: images in /images/projects/1341 are temporary stills cut from the concept video.
const IMG = '/images/projects/1341';

const views = [
  { id: 'facade', title: 'على الطبيعة', sub: 'صورة العمارة الحقيقية', w: 317, h: 330 },
  { id: 'night', title: 'التصميم المعماري', sub: 'الواجهة بالإضاءة الليلية', w: 349, h: 336 },
  { id: 'aerial', title: 'من الجو', sub: 'موقع العمارة بالدرون', w: 504, h: 419 },
];

const typical = [
  { n: 1, side: 'خلفي', area: 130, plan: 'plan-t1', w: 214, h: 190 },
  { n: 2, side: 'أمامي بحري', area: 140, plan: 'plan-t2', w: 120, h: 213 },
  { n: 3, side: 'أمامي بحري', area: 145, plan: 'plan-t3', w: 112, h: 213 },
];
const ground = [
  { n: 1, side: 'مدخل جانبي خاص', area: 120, plan: 'plan-g1', w: 212, h: 195 },
  { n: 2, side: 'أمامي بحري • مدخل خاص', area: 130, plan: 'plan-g2', w: 100, h: 213 },
  { n: 3, side: 'أمامي بحري • مدخل خاص', area: 120, plan: 'plan-g3', w: 144, h: 213 },
];

// top / height: where each floor sits on the facade photo, in percent
const floors = [
  { name: 'الثالث', num: '03', top: 15, height: 17, units: typical },
  { name: 'الثاني', num: '02', top: 32, height: 17, units: typical },
  { name: 'الأول', num: '01', top: 49, height: 19, units: typical },
  { name: 'الأرضي', num: '00', top: 68, height: 26, units: ground },
];

const rooms = ['الريسبشن', 'الحمام الرئيسي', 'غرفة نوم الأطفال', 'المطبخ', 'غرفة النوم الماستر', 'حمام الماستر', 'التراس'];

const phones = ['01016144927', '01206279582'];

export default function Project1341Page() {
  const [view, setView] = useState(views[0]);
  const [floor, setFloor] = useState(2);
  const [unit, setUnit] = useState(2);
  const [room, setRoom] = useState(0);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [sent, setSent] = useState(false);

  const touchX = useRef(0);
  const step = (d: number) => setRoom((r) => (r + d + rooms.length) % rooms.length);

  const f = floors[floor];
  const u = f.units[unit];
  const go = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  const chooseUnit = (i: number) => {
    setUnit(i);
    go('tour');
  };

  const send = (e: React.FormEvent) => {
    e.preventDefault();
    const text = `طلب حجز — عمارة 1341 (المنطقة 29)
الاسم: ${name}
الموبايل: ${phone}
الدور: ${f.name}
الشقة: ${u.n} — ${u.area} م² (${u.side})`;
    window.open(`https://wa.me/2${phones[0]}?text=${encodeURIComponent(text)}`, '_blank');
    setSent(true);
  };

  return (
    <div className={s.page} dir="rtl">
      <section className={s.hero}>
        <Image src={`${IMG}/aerial.jpg`} alt="موقع عمارة 1341 من الجو" fill priority sizes="100vw" className={s.cover} />
        <div className={s.heroText}>
          <p className={s.kicker}>مشروع سكني • قطعة 1341 • المنطقة 29</p>
          <h1>وفّر الإيجار <span>واشتري عقار</span></h1>
          <p>عمارة سكنية بتصميم كلاسيك في مدينة السادات</p>
          <div className={s.actions}>
            <button className={s.gold} onClick={() => go('floors')}>استكشف الأدوار</button>
            <button className={s.ghost} onClick={() => go('book')}>احجز وحدتك</button>
          </div>
          <dl className={s.stats}>
            <div><dt>1341</dt><dd>رقم القطعة</dd></div>
            <div><dt>3</dt><dd>شقق في كل دور</dd></div>
            <div><dt>120–145</dt><dd>م² مساحات الشقق</dd></div>
          </dl>
        </div>
      </section>

      <section className={s.section}>
        <h2><small>01 — العمارة</small>العمارة من كل زاوية</h2>
        <div className={s.split}>
          <div className={s.frame}>
            <Image src={`${IMG}/${view.id}.jpg`} alt={view.title} width={view.w} height={view.h} className={s.fluid} />
          </div>
          <div className={s.list}>
            {views.map((v) => (
              <button key={v.id} aria-pressed={v.id === view.id} onClick={() => setView(v)} className={s.item}>
                <strong>{v.title}</strong>
                <span>{v.sub}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className={s.section} id="floors">
        <h2><small>02 — اختار دورك</small>المس العمارة واختار الدور</h2>
        <div className={s.split}>
          <div className={`${s.frame} ${s.building}`}>
            <Image src={`${IMG}/facade.jpg`} alt="واجهة العمارة" width={317} height={330} className={s.fluid} />
            {floors.map((fl, i) => (
              <button
                key={fl.name}
                aria-label={`الدور ${fl.name}`}
                aria-pressed={i === floor}
                className={s.hotspot}
                style={{ top: `${fl.top}%`, height: `${fl.height}%` }}
                onClick={() => setFloor(i)}
                onMouseEnter={() => setFloor(i)}
              >
                {i === floor && <b>الدور {fl.name}</b>}
              </button>
            ))}
          </div>
          <div className={s.list}>
            <div className={s.tabs}>
              {floors.map((fl, i) => (
                <button key={fl.name} aria-pressed={i === floor} onClick={() => setFloor(i)}>{fl.name}</button>
              ))}
            </div>
            <p className={s.floorNum}>{f.num} <span>الدور {f.name}</span></p>
            <div className={s.units}>
              {f.units.map((un, i) => (
                <button key={un.plan} aria-pressed={i === unit} onClick={() => setUnit(i)} className={s.unit}>
                  <Image src={`${IMG}/${un.plan}.jpg`} alt={`مخطط شقة ${un.n}`} width={un.w} height={un.h} />
                  <strong>شقة {un.n}</strong>
                  <em>{un.area} م²</em>
                  <span>{un.side}</span>
                </button>
              ))}
            </div>
            <button className={s.gold} onClick={() => chooseUnit(unit)}>جولة داخل الشقة</button>
          </div>
        </div>
      </section>

      <section className={s.section} id="tour">
        <h2><small>شقة {u.n} • {u.area} م² • الدور {f.name}</small>جولة داخل الشقة</h2>
        {/* the temporary stills already carry their own caption and "imagined finish" badge */}
        <div className={s.tour}>
          <div
            className={s.stage}
            onTouchStart={(e) => { touchX.current = e.touches[0].clientX; }}
            onTouchEnd={(e) => {
              const dx = e.changedTouches[0].clientX - touchX.current;
              if (Math.abs(dx) > 40) step(dx > 0 ? 1 : -1);
            }}
          >
            <Image src={`${IMG}/room-${room + 1}.jpg`} alt={`${rooms[room]} — تصور تخيلي للتشطيب`} width={512} height={259} sizes="(max-width: 800px) 100vw, 760px" quality={90} className={s.fluid} />
            <button className={`${s.arrow} ${s.prev}`} dir="ltr" aria-label="السابق" onClick={() => step(-1)}>›</button>
            <button className={`${s.arrow} ${s.next}`} dir="ltr" aria-label="التالي" onClick={() => step(1)}>‹</button>
          </div>
          <div className={s.thumbs}>
            {rooms.map((title, i) => (
              <button key={title} aria-pressed={i === room} onClick={() => setRoom(i)}>
                <Image src={`${IMG}/room-${i + 1}.jpg`} alt="" width={512} height={259} sizes="120px" />
                <span>{title}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className={s.section}>
        <h2><small>03 — الموقع</small>موقع استثنائي في قلب مدينة السادات</h2>
        <div className={s.split}>
          <div className={s.frame}>
            <Image src={`${IMG}/zone.jpg`} alt="مخطط المنطقة 29" width={204} height={167} className={s.fluid} />
          </div>
          <div>
            <ul className={s.facts}>
              <li><b>4</b>رابع نمرة من طريق الأكسدة</li>
              <li><b>5</b>خامس نمرة من سور جامعة مدينة السادات</li>
            </ul>
            <p className={s.services}>
              {['مسجد', 'مدرسة', 'حضانة', 'تجاري', 'إداري'].map((x) => <span key={x}>{x}</span>)}
            </p>
          </div>
        </div>
      </section>

      <section className={s.section}>
        <h2><small>المنطقة 29</small>المنطقة على الخريطة</h2>
        <ZoneMedia zone="z29" />
      </section>

      <DriveMedia plot="1341" />

      <section className={s.section} id="book">
        <h2><small>للحجز والاستفسار</small>احجز وحدتك الآن</h2>
        <form className={s.form} onSubmit={send}>
          <label>الاسم<input required value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" /></label>
          <label>رقم الموبايل<input required type="tel" inputMode="tel" dir="ltr" value={phone} onChange={(e) => setPhone(e.target.value)} autoComplete="tel" /></label>
          <label>الدور
            <select value={floor} onChange={(e) => setFloor(Number(e.target.value))}>
              {floors.map((fl, i) => <option key={fl.name} value={i}>الدور {fl.name}</option>)}
            </select>
          </label>
          <label>الشقة
            <select value={unit} onChange={(e) => setUnit(Number(e.target.value))}>
              {f.units.map((un, i) => <option key={un.plan} value={i}>شقة {un.n} • {un.area} م² • {un.side}</option>)}
            </select>
          </label>
          <button className={s.gold} type="submit">إرسال الطلب على واتساب</button>
          {sent && <p role="status">فتحنا لك واتساب، اضغط «إرسال» هناك علشان طلبك يوصلنا.</p>}
          <p className={s.phones}>
            {phones.map((p) => <a key={p} href={`tel:${p}`} dir="ltr">{p}</a>)}
          </p>
        </form>
      </section>
    </div>
  );
}
