'use client';

import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { usePathname } from 'next/navigation';
import { CourseCTA, type CourseSlot } from './CourseCTA';
import { pickHeadingIndex } from '@/lib/data/course-placement';

/** מעל אורך זה (במילים) עמוד נחשב טקסט ארוך ומקבל גם באנר התחלה ואמצע. */
const LONG_PAGE_WORDS = 800;
const SKIP_PATHS = /^\/(privacy|terms|accessibility|contact)(\/|$)/;
const SKIP_ANCESTORS = 'nav, aside, form, li, a, table, details, .answer-box, [data-course-slot], [role="tabpanel"]';

interface Host {
  slot: CourseSlot;
  node: HTMLElement;
}

/**
 * הנקודה שלפניה אפשר להוסיף באנר: הכותרת, או העוטף שהיא פותחת (section/div).
 * מחזיר null כשההוספה הייתה נכנסת לתוך רשת כרטיסים או שורה אופקית.
 */
function insertionPoint(heading: Element, root: Element): Element | null {
  let node: Element = heading;
  while (node.parentElement && node.parentElement !== root && node.parentElement.firstElementChild === node) {
    node = node.parentElement;
  }
  const parent = node.parentElement;
  if (!parent) return null;
  const style = window.getComputedStyle(parent);
  if (style.display.includes('grid')) return null;
  if (style.display.includes('flex') && !style.flexDirection.startsWith('column')) return null;
  return node;
}

/**
 * משלים באנרים בעמודים ארוכים שאין להם מיקום ידני. עמוד שכבר יש בו באנר
 * באזור ההתחלה או האמצע לא מקבל באנר נוסף שם. ההוספה נעשית רק מתחת לאזור
 * הנראה, כדי שהטקסט לא יזוז מול העיניים.
 */
export function CourseAutoPlacement() {
  const pathname = usePathname();
  const [placed, setPlaced] = useState<{ path: string; hosts: Host[] }>({ path: '', hosts: [] });

  useEffect(() => {
    if (!pathname || SKIP_PATHS.test(pathname)) return;
    const created: HTMLElement[] = [];

    const timer = window.setTimeout(() => {
      const main = document.getElementById('main-content');
      if (!main) return;
      const text = main.innerText;
      if (text.split(/\s+/).length < LONG_PAGE_WORDS) return;

      const mainTop = main.getBoundingClientRect().top;
      const height = main.scrollHeight;
      const ratio = (element: Element) => (element.getBoundingClientRect().top - mainTop) / height;
      const existing = Array.from(main.querySelectorAll('[data-course-slot]:not([data-course-global])')).map(ratio);

      const candidates = Array.from(main.querySelectorAll('h2'))
        .filter((heading) => !heading.closest(SKIP_ANCESTORS))
        .map((heading) => insertionPoint(heading, main))
        .filter((point): point is Element => point !== null)
        .filter((point) => point.getBoundingClientRect().top > window.innerHeight);
      const ratios = candidates.map(ratio);

      const hosts: Host[] = [];
      const taken = [...existing];
      for (const slot of ['start', 'middle'] as const) {
        const index = pickHeadingIndex(slot, ratios, taken);
        if (index === null) continue;
        const target = candidates[index];
        const node = document.createElement('div');
        node.dataset.courseHost = slot;
        // רוחב קריא גם כשהעוטף רחב מעמודת הטקסט.
        node.className = 'mx-auto w-full max-w-4xl';
        target.parentElement?.insertBefore(node, target);
        created.push(node);
        taken.push(ratios[index]);
        hosts.push({ slot, node });
      }
      setPlaced({ path: pathname, hosts });
    }, 300);

    return () => {
      window.clearTimeout(timer);
      created.forEach((node) => node.remove());
    };
  }, [pathname]);

  if (placed.path !== pathname) return null;
  return <>{placed.hosts.map(({ slot, node }) => createPortal(<CourseCTA slot={slot} />, node, slot))}</>;
}
