'use client';

import { useParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import FamilyCard from '@/components/app/FamilyCard';
import { etaLeft, statusText, useNow, useStore } from '@/lib/store';
import { supabase } from '@/lib/supabase';

type Row = { hospital_name: string; status: string; arrives_at: string };

/** Family view: destination, status and ETA only. */
export default function Track() {
  const { sessionId } = useParams<{ sessionId: string }>();
  const s = useStore();
  const now = useNow();
  const [row, setRow] = useState<Row | null>(null);

  useEffect(() => {
    if (!supabase) return;
    const db = supabase;
    void db.from('tracking').select('*').eq('session_id', sessionId).maybeSingle().then(({ data }) => setRow(data as Row | null));
    const channel = db.channel('tracking')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'tracking', filter: `session_id=eq.${sessionId}` }, (p) => setRow(p.new as Row))
      .subscribe();
    return () => { void db.removeChannel(channel); };
  }, [sessionId]);

  const local = s?.dispatch?.sid === sessionId ? s.dispatch : null;
  const mins = row ? Math.ceil(Math.max(0, Date.parse(row.arrives_at) - now) * 10 / 60000) : local ? etaLeft(local, now) : 0;
  const hospital = row?.hospital_name ?? s?.hospitals.find((h) => h.id === local?.hospitalId)?.name;
  const status = row ? (mins > 0 ? row.status : 'Arrived at hospital') : local ? statusText(local, now) : '';

  return (
    <main className="ops grid place-items-center p-4">
      <div className="w-full max-w-sm">
        {hospital ? <FamilyCard hospital={hospital} status={status} mins={mins} /> : <p className="text-center">No active trip for this link.</p>}
        <p className="mt-3 text-center text-xs opacity-70">SwarnaPath demo · simulated · <a href="/command" className="text-neutral">Back to command view</a></p>
      </div>
    </main>
  );
}
