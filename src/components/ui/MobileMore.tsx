'use client';

import { useState, type ReactNode } from 'react';
import { useLanguage } from '@/i18n/LanguageProvider';

interface Props {
  /** how many items stay visible on phones before "show more" */
  show: 1 | 2 | 3 | 4 | 6;
  count: number;
  className?: string;
  as?: 'div' | 'ul';
  children: ReactNode;
}

// Folds long lists on phones only. Everything stays in the page; desktop is unchanged.
export default function MobileMore({ show, count, className = '', as: Tag = 'div', children }: Props) {
  const { lang } = useLanguage();
  const [open, setOpen] = useState(false);
  const Item = Tag === 'ul' ? 'li' : 'div';
  const rest = count - show;

  return (
    <Tag className={`${className} mm mm-${show}${open ? ' mm-open' : ''}`}>
      {children}
      {rest > 0 && (
        <Item className="mm-btn">
          <button type="button" aria-expanded={open} onClick={() => setOpen(!open)}>
            {lang === 'ar'
              ? open ? 'عرض أقل' : `عرض المزيد (${rest})`
              : open ? 'Show less' : `Show more (${rest})`}
          </button>
        </Item>
      )}
    </Tag>
  );
}
