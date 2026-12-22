'use client';

import dynamic from 'next/dynamic';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { city } from '../../config/cities';
import { set, useRanked, useStore, type State } from '../../lib/store';
import type { EmergencyType } from '../../lib/types';
import ErPanel from './ErPanel';
import TripPanel from './TripPanel';

const MapPanel = dynamic(() => import('./MapPanel'), { ssr: false });
export type View = 'command' | 'er';

function Ambulance({ s }: { s: State }) {
  const { ranked, routes, loading } = useRanked(s);
  const [choice, setChoice] = useState<{ key: string; id: string }>();
  // A hand-picked hospital only stands while the situation is unchanged.
  const key = `${s.pickup.lat},${s.pickup.lng},${s.type},${s.time},${s.monsoon}`;
  const selected = choice?.key === key ? choice.id : undefined;
  const onSelect = (id: string) => setChoice({ key, id });
  return (
    <div className="flex flex-col lg:h-[calc(100dvh-68px)] lg:flex-row">
      <div className="h-[48dvh] lg:order-2 lg:h-full lg:flex-1"><MapPanel s={s} ranked={ranked} routes={routes} selected={selected} onSelect={onSelect} /></div>
      <div className="p-3 lg:w-[420px] lg:shrink-0 lg:overflow-y-auto">
        <TripPanel s={s} ranked={ranked} routes={routes} loading={loading} selected={selected} onSelect={onSelect} />
      </div>
    </div>
  );
}

export default function Shell({ view }: { view: View }) {
  const s = useStore();
  const about = useRef<HTMLDialogElement>(null);

  // The landing page form arrives as ?pickup=…&type=…
  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const pickup = city.pickups.find((p) => p.id === q.get('pickup'));
    const type = q.get('type') as EmergencyType | null;
    if (!pickup && !type) return;
    set({ dispatch: null, ...(pickup && { pickup }), ...(type && ['stroke', 'cardiac', 'trauma', 'obstetric'].includes(type) && { type, triage: null, transcript: '' }) });
    window.history.replaceState(null, '', window.location.pathname);
  }, []);

  if (!s) return <main className="ops p-6">Loading…</main>;
  const tabs: [string, string, boolean][] = [
    ['/command', 'Ambulance', view === 'command'],
    ['/er', 'Hospital desk', view === 'er'],
    [s.dispatch ? `/track/${s.dispatch.sid}` : '/track/none', 'Family', false],
  ];
  const moved = s.dispatch?.divertedFrom;

  return (
    <main className="ops">
      <header className="flex min-h-[68px] flex-wrap items-center gap-3 px-3 py-2">
        <a href="/" className="flex items-center gap-2 text-lg font-medium text-primary no-underline">
          <img src="/icon.svg" alt="" width={32} height={32} />swarnapath
        </a>
        <nav aria-label="Who are you" className="flex gap-1 rounded-full bg-surface p-1">
          {tabs.map(([href, label, on]) => (
            <Link key={label} href={href} aria-current={on ? 'page' : undefined} className={`rounded-full px-4 py-2 font-medium no-underline ${on ? 'bg-primary text-neutral' : 'text-primary'}`}>{label}</Link>
          ))}
        </nav>
        <button type="button" onClick={() => about.current?.showModal()} className="ml-auto min-h-10 rounded-full bg-cat-mustard px-4 text-xs font-medium text-primary">Practice demo · what is real?</button>
      </header>

      {s.offline && <p role="alert" className="mx-3 mb-2 rounded-2xl bg-cat-mustard p-3 text-center font-medium">No network. The ambulance keeps following its saved route and the hospital got a short text message.</p>}
      {moved && <p role="alert" className="mx-3 mb-2 rounded-2xl bg-[#ffd9d4] p-3 text-center font-medium">{moved} became full. The ambulance is now going to {s.hospitals.find((h) => h.id === s.dispatch!.hospitalId)!.name}.</p>}

      {view === 'er' ? <div className="mx-auto max-w-xl p-3"><ErPanel s={s} /></div> : <Ambulance s={s} />}

      <dialog ref={about} className="max-w-md rounded-3xl border-0 bg-neutral p-6 text-primary backdrop:bg-black/60">
        <h2 className="text-xl font-medium">What is real here?</h2>
        <p className="mt-3 font-medium">Real</p>
        <p>Hospital names and locations, roads, driving directions, traffic and 3D buildings.</p>
        <p className="mt-3 font-medium">Made up for practice</p>
        <p>Free beds, doctors on duty, equipment, whether a hospital is full, the flooded areas and the ambulance itself (it moves 10 times faster than real life).</p>
        <p className="mt-3 text-sm text-secondary">Speaking uses your browser&apos;s voice service. Works in Mumbai today; Pune and Bengaluru can be added later. In a real emergency call 108.</p>
        <form method="dialog" className="mt-4"><button className="min-h-11 rounded-full bg-primary px-5 text-neutral">Close</button></form>
      </dialog>
    </main>
  );
}
