import type { Metadata } from 'next';
import Shell from '@/components/app/Shell';

export const metadata: Metadata = { title: 'SwarnaPath · Find a hospital' };

export default function Page() {
  return <Shell view="command" />;
}
