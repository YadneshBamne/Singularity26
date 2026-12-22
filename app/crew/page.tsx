import type { Metadata } from 'next';
import Shell from '@/components/app/Shell';

export const metadata: Metadata = { title: 'SwarnaPath · crew view' };

export default function Page() {
  return <Shell view="crew" />;
}
