'use client';

import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { usePathname } from 'next/navigation';
import { CourseCTA, type CourseSlot } from './CourseCTA';
import { pickHeadingIndex } from '@/lib/data/course-placement';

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
      const mainTop = main.getBoundingClientRect().top;
      const height = main.scrollHeight;
      const ratio = (element: Element) => (element.getBoundingClientRect().top - mainTop) / height;
      const existing = Array.from(main.querySelectorAll('[data-course-slot]:not([data-course-global])')).map(ratio);

      const findHeadings = (selector: string) =>
        Array.from(main.querySelectorAll(selector))
          .filter((heading) => !heading.closest(SKIP_ANCESTORS))
          .map((heading) => ({ before: insertionPoint(heading, main) }))
          .filter((c): c is { before: Element } => c.before !== null);
      // עמוד בלי כותרות h2 (כלי קצר): כותרות h3 משמשות עוגן לבאנר האמצע.
      let headings = findHeadings('h2');
      if (headings.length === 0) headings = findHeadings('h3');
      const below = headings.filter((c) => c.before.getBoundingClientRect().top > window.innerHeight);

      const hosts: Host[] = [];
      const taken = [...existing];
      const place = (slot: 'start' | 'middle', where: Element, position: 'before' | 'after', at: number) => {
        const node = document.createElement('div');
        node.dataset.courseHost = slot;
        // רוחב קריא גם כשהעוטף רחב מעמודת הטקסט.
        node.className = 'mx-auto w-full max-w-4xl';
        if (position === 'before') where.parentElement?.insertBefore(node, where);
        else where.parentElement?.insertBefore(node, where.nextSibling);
        created.push(node);
        taken.push(at);
        hosts.push({ slot, node });
      };

      // התחלה: מיד אחרי הכותרת הראשית, כדי שיראו אותו בכניסה לעמוד.
      if (!existing.some((at) => at <= 0.25)) {
        const h1 = main.querySelector('h1');
        if (h1) {
          // אחרי כותרת העמוד: אחרי ה-header שעוטף אותה, ובמאמר בלי header, אחרי פסקת הפתיחה.
          // לא עולים מעבר לכך (כותרת שפותחת את כל הגוף הייתה מציבה את הבאנר בסוף העמוד).
          const wrapper = h1.closest('header');
          let anchor: Element = wrapper && main.contains(wrapper) ? wrapper : h1;
          if (anchor === h1) {
            let next = h1.nextElementSibling;
            while (next && next.tagName !== 'P') next = next.nextElementSibling;
            if (next) anchor = next;
          }
          if (ratio(anchor) > 0.3) anchor = h1;
          const parent = anchor.parentElement;
          const style = parent ? window.getComputedStyle(parent) : null;
          const rowLayout = style && (style.display.includes('grid') || (style.display.includes('flex') && !style.flexDirection.startsWith('column')));
          if (parent && !rowLayout) place('start', anchor, 'after', ratio(anchor));
        }
      }

      // אמצע: כותרת קרובה לאמצע העמוד; בעמוד קצר גם אם היא מחוץ לטווח המועדף.
      const pickIn = (list: typeof headings, relaxed: boolean) =>
        pickHeadingIndex('middle', list.map((c) => ratio(c.before)), taken, relaxed);
      let chosen: Element | null = null;
      const strict = pickIn(below, false);
      if (strict !== null) chosen = below[strict].before;
      else {
        const loose = pickIn(headings, true);
        if (loose !== null) chosen = headings[loose].before;
      }
      if (chosen && !taken.some((at) => Math.abs(at - ratio(chosen as Element)) < 0.1)) {
        place('middle', chosen, 'before', ratio(chosen));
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
