'use client';

import dynamic from 'next/dynamic';
import Link from 'next/link';
import { useEffect, useRef } from 'react';
import { city, cityOptions } from '../../config/cities';
import { divert, etaLeft, heroDemo, reset, set, statusText, toggleOffline, useNow, useRanked, useStore, type State } from '../../lib/store';
import { supabase } from '../../lib/supabase';
import type { EmergencyType } from '../../lib/types';
import CrewPanel from './CrewPanel';
import ErPanel from './ErPanel';
import FamilyCard from './FamilyCard';

const MapPanel = dynamic(() => import('./MapPanel'), { ssr: false });
export type View = 'command' | 'crew' | 'er';
const VIEWS: [string, string][] = [['command', 'Unified command'], ['crew', 'Ambulance crew'], ['er', 'Hospital ER'], ['family', 'Family']];

function Family({ s }: { s: State }) {
  const now = useNow();
  const d = s.dispatch;
  if (!d) return <p className="rounded-3xl bg-[#2e1a15] p-4 opacity-70">The family tracking link appears after dispatch.</p>;
  return <FamilyCard hospital={s.hospitals.find((h) => h.id === d.hospitalId)!.name} status={statusText(d, now)} mins={etaLeft(d, now)} link={`/track/${d.sid}`} />;
}

function Body({ s, view }: { s: State; view: View }) {
  const { ranked, routes } = useRanked(s);
  const map = <div className="h-[60vh] xl:sticky xl:top-3 xl:h-[calc(100vh-170px)]"><MapPanel s={s} ranked={ranked} routes={routes} /></div>;
  if (view === 'er') return <div className="mx-auto max-w-xl"><ErPanel s={s} /></div>;
  if (view === 'crew') return <div className="grid items-start gap-3 lg:grid-cols-[minmax(340px,520px)_1fr]"><CrewPanel s={s} ranked={ranked} />{map}</div>;
  return (
    <div className="grid items-start gap-3 xl:grid-cols-[360px_1fr_360px]">
      <div className="xl:max-h-[calc(100vh-170px)] xl:overflow-y-auto"><CrewPanel s={s} ranked={ranked} /></div>
      {map}
      <div className="grid gap-3 xl:max-h-[calc(100vh-170px)] xl:overflow-y-auto"><ErPanel s={s} /><Family s={s} /></div>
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
    set({ ...(pickup && { pickup }), ...(type && ['stroke', 'cardiac', 'trauma', 'obstetric'].includes(type) && { type, triage: null, transcript: '' }) });
    window.history.replaceState(null, '', window.location.pathname);
  }, []);

  if (!s) return <main className="ops p-6">Loading…</main>;
  const trackHref = s.dispatch ? `/track/${s.dispatch.sid}` : '/track/demo';

  return (
    <main className="ops pb-24">
      <header className="flex flex-wrap items-center gap-3 px-3 py-3">
        <a href="/" className="flex items-center gap-2 text-lg font-medium text-neutral no-underline">
          <span className="m-shape [--m-shape-size:20px] !bg-tertiary" aria-hidden="true" />swarnapath
        </a>
        <nav aria-label="Role" className="flex flex-wrap gap-1 rounded-full bg-[#2e1a15] p-1">
          {VIEWS.map(([id, label]) => (
            <Link key={id} href={id === 'family' ? trackHref : `/${id}`} aria-current={view === id ? 'page' : undefined}
              className={`rounded-full px-3 py-2 font-medium no-underline ${view === id ? 'bg-neutral text-primary' : 'text-neutral'}`}>{label}</Link>
          ))}
        </nav>
        <span className="ml-auto rounded-full bg-cat-mustard px-3 py-1 text-xs font-medium text-primary">SIMULATED DATA · {supabase ? 'Live sync' : 'Demo mode'}</span>
        <select aria-label="City" value={city.id} onChange={() => {}} className="min-h-10 rounded-full border-0 bg-[#2e1a15] px-3 text-neutral">
          {cityOptions.map((c) => <option key={c.id} value={c.id} disabled={!c.ready}>{c.label}</option>)}
        </select>
        <button type="button" onClick={() => about.current?.showModal()} className="min-h-10 rounded-full bg-[#2e1a15] px-4 text-neutral">Real vs simulated data</button>
      </header>

      {s.offline && <p role="alert" className="mx-3 mb-3 rounded-2xl bg-cat-mustard p-3 text-center font-medium text-primary">OFFLINE CACHED ROUTE ACTIVE · navigation continues · pre-alert sent by SMS{s.dispatch?.sms ? `: ${s.dispatch.sms}` : ''}</p>}
      {s.dispatch?.divertedFrom && <p role="alert" className="mx-3 mb-3 rounded-2xl bg-[#ff7a6b] p-3 text-center font-medium text-primary">{s.dispatch.divertedFrom} is full. Lock released, rerouted to {s.hospitals.find((h) => h.id === s.dispatch!.hospitalId)!.short} and pre-alert transferred.</p>}

      <div className="px-3"><Body s={s} view={view} /></div>

      <div className="fixed inset-x-0 bottom-0 z-[1100] flex flex-wrap justify-center gap-2 bg-[#2e1a15] p-3">
        <button type="button" onClick={() => void heroDemo()} className="min-h-11 rounded-full bg-tertiary px-4 font-medium text-primary">Run Kurla monsoon stroke demo</button>
        <button type="button" disabled={!s.dispatch} onClick={() => void divert(s.dispatch!.hospitalId)} className="min-h-11 rounded-full bg-[#ff7a6b] px-4 font-medium text-primary">Hospital full: trigger diversion</button>
        <button type="button" onClick={toggleOffline} className="min-h-11 rounded-full bg-cat-mustard px-4 font-medium text-primary">{s.offline ? 'Restore signal' : 'Simulate tunnel dead-zone'}</button>
        <button type="button" onClick={reset} className="min-h-11 rounded-full bg-[#43302a] px-4 text-neutral">Reset</button>
      </div>

      <dialog ref={about} className="max-w-lg rounded-3xl border-0 bg-neutral p-6 text-primary backdrop:bg-black/60">
        <h2 className="text-xl font-medium">Real vs simulated data</h2>
        <table className="mt-3 w-full border-collapse text-left [&_td]:border-t [&_td]:border-solid [&_td]:border-secondary [&_td]:py-2 [&_td]:pr-3 [&_td]:align-top">
          <thead><tr><th>Data</th><th>Status</th></tr></thead>
          <tbody>
            <tr><td>Hospital names and locations</td><td>Real</td></tr>
            <tr><td>Road network and map tiles (OpenStreetMap)</td><td>Real</td></tr>
            <tr><td>Street routing (OSRM public server)</td><td>Real; straight line if unavailable</td></tr>
            <tr><td>Beds, ER bays, ventilators, equipment, blood</td><td>Simulated</td></tr>
            <tr><td>Specialist shifts, hospital status, feed age</td><td>Simulated</td></tr>
            <tr><td>Traffic penalties and flood polygons</td><td>Simulated</td></tr>
            <tr><td>Ambulance movement (10× speed)</td><td>Simulated</td></tr>
          </tbody>
        </table>
        <p className="mt-3 text-sm">Voice input uses the browser&apos;s speech service, which may send audio to its provider. The transcript is not sent to hospitals.</p>
        <form method="dialog" className="mt-4"><button className="min-h-11 rounded-full bg-primary px-5 text-neutral">Close</button></form>
      </dialog>
    </main>
  );
}
