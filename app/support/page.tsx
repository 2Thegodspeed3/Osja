import type { Metadata } from 'next';
import { SupportPageClient } from '@/components/pages/SupportPageClient';
import { createPageMetadata } from '@/lib/seo';

export const metadata: Metadata = createPageMetadata({
  title: 'Support OSJA — Help Keep Free Tools Available',
  description:
    'Support OSJA voluntarily through ABA KHQR and help maintain free, privacy-first digital tools in English and Khmer.',
  path: '/support',
  keywords: ['support OSJA', 'donate OSJA', 'ABA KHQR'],
});

export default function SupportPage() {
  return <SupportPageClient />;
}
