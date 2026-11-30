import type { ReactNode } from 'react';
import { CourseCTA } from '@/components/marketing/CourseCTA';
import { FinanceServiceBanner } from '@/components/marketing/FinanceServiceBanner';

export default function BusinessLayout({ children }: { children: ReactNode }) {
  return (
    <>
      {children}
      <div className="mx-auto max-w-4xl px-4">
        <CourseCTA suppressIfPromoted />
        <FinanceServiceBanner />
      </div>
    </>
  );
}
