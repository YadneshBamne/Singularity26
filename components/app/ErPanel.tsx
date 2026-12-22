'use client';

import { useState } from 'react';
import { EMERGENCIES } from '../../lib/engine';
import { currentTriage, divert, etaLeft, LOCK_MS, patchHospital, progress, set, useNow, type State } from '../../lib/store';
import type { Hospital, Status } from '../../lib/types';
import { Card, Chip } from './ui';

const DOCTORS: [keyof Hospital, string][] = [['cardio', 'Heart doctor'], ['neuro', 'Neurologist'], ['trauma', 'Injury team'], ['obgyn', 'Pregnancy specialist']];
const FACILITIES: [keyof Hospital, string][] = [['ct', 'CT scan'], ['cathlab', 'Cath lab'], ['ot', 'Operation theatre'], ['blood', 'Blood bank'], ['nicu', 'Newborn care']];
const COUNTS: ['icu' | 'er' | 'vent', string][] = [['icu', 'Intensive care beds free'], ['er', 'Emergency beds free'], ['vent', 'Breathing machines free']];
const STATUS: [Status, string, string][] = [['green', 'Accepting', 'bg-exotic-green'], ['yellow', 'Busy', 'bg-cat-mustard'], ['red', 'Full', 'bg-[#ff8a7a]']];

export default function ErPanel({ s }: { s: State }) {
  const now = useNow();
  const [chosen, setChosen] = useState('hiranandani');
  const [followed, setFollowed] = useState<string>();
  const d = s.dispatch;
  // Jump to the destination whenever a trip starts or changes; staff can still pick another hospital.
  if (d && followed !== d.hospitalId) { setFollowed(d.hospitalId); setChosen(d.hospitalId); }

  const h = s.hospitals.find((x) => x.id === chosen)!;
  const incoming = d && d.hospitalId === h.id ? d : null;
  const t = currentTriage(s);
  const held = incoming ? Math.max(0, Math.floor((incoming.lockedAt + LOCK_MS - now) / 1000)) : 0;
  const sex = { M: 'Man', F: 'Woman', U: 'Patient' }[t.sex as 'M' | 'F' | 'U'];
  const toggles = (list: typeof DOCTORS) => (
    <div className="flex flex-wrap gap-2">
      {list.map(([k, label]) => <Chip key={k} on={Boolean(h[k])} onClick={() => patchHospital(h.id, { [k]: !h[k] })}>{h[k] ? '✓ ' : ''}{label}</Chip>)}
    </div>
  );

  return (
    <div className="grid content-start gap-3">
      <Card>
        <label className="mb-1 block font-medium" htmlFor="hospital">Your hospital</label>
        <select id="hospital" value={chosen} onChange={(e) => setChosen(e.target.value)} className="box-border min-h-12 w-full rounded-full border-0 bg-neutral px-4 text-primary">
          {s.hospitals.map((x) => <option key={x.id} value={x.id}>{x.name}</option>)}
        </select>
      </Card>

      {incoming ? (
        <section className="rounded-3xl border-2 border-solid border-tertiary bg-surface p-4" aria-live="polite">
          <p className="font-medium text-[#b42318]">Ambulance coming to you</p>
          <div className="mt-1 flex items-start justify-between gap-3">
            <p className="text-2xl font-medium">{EMERGENCIES[t.type].label}<br /><span className="text-base font-normal">{sex}{t.age === 'unknown' ? '' : `, age ${t.age}`}</span></p>
            <p className="text-3xl font-medium whitespace-nowrap">{progress(incoming, now) >= 1 ? 'Arrived' : `${etaLeft(incoming, now)} min`}</p>
          </div>
          {incoming.divertedFrom && <p className="mt-2 rounded-xl bg-[#ffd9d4] p-2">Moved here because {incoming.divertedFrom} became full.</p>}
          <p className="mt-2 text-secondary">{incoming.released ? 'Bed hold ended.' : `Please hold one bed: ${Math.floor(held / 60)}:${String(held % 60).padStart(2, '0')} left`}</p>
          {s.offline && incoming.sms ? (
            <div className="mt-3 rounded-2xl bg-neutral p-3">
              <p className="text-secondary">The ambulance has no network. This short text message arrived:</p>
              <code className="break-all">{incoming.sms}</code>
            </div>
          ) : (
            <>
              <dl className="mt-3 grid grid-cols-3 gap-2 text-center">
                {([['Blood pressure', t.bp], ['Oxygen', t.spo2 && `${t.spo2}%`], ['Pulse', t.pulse]] as const).map(([k, v]) => (
                  <div key={k} className="rounded-2xl bg-neutral p-2"><dt className="text-xs text-secondary">{k}</dt><dd className="text-lg font-medium">{v ?? '–'}</dd></div>
                ))}
              </dl>
              <p className="mt-3 font-medium">Get ready</p>
              <ul className="mt-1 grid gap-1">
                {EMERGENCIES[t.type].prep.map((p) => <li key={p}><label className="flex min-h-9 items-center gap-2"><input type="checkbox" className="size-5" />{p}</label></li>)}
              </ul>
            </>
          )}
          <button type="button" onClick={() => set({ dispatch: { ...incoming, ack: true } })} className={`mt-3 min-h-12 w-full rounded-full font-medium text-primary ${incoming.ack ? 'bg-exotic-green' : 'bg-tertiary'}`}>
            {incoming.ack ? '✓ You said you are ready' : 'We are ready'}
          </button>
          <button type="button" onClick={() => void divert(h.id)} className="mt-2 min-h-11 w-full rounded-full bg-neutral font-medium text-[#b42318]">We cannot take this patient</button>
          <details className="mt-3">
            <summary className="cursor-pointer text-secondary">What was shared with you?</summary>
            <p className="mt-2">Case number {incoming.sid}, the type of emergency, age group, vital signs and arrival time. No name, phone number or Aadhaar. Kept for 24 hours only.</p>
          </details>
        </section>
      ) : (
        <Card><p className="text-secondary">No ambulance is on the way to you right now.</p></Card>
      )}

      <Card title="Keep your status up to date">
        <div className="flex gap-2">
          {STATUS.map(([value, label, colour]) => (
            <button key={value} type="button" aria-pressed={h.status === value} onClick={() => patchHospital(h.id, { status: value })}
              className={`min-h-11 flex-1 rounded-full font-medium text-primary ${h.status === value ? colour : 'bg-neutral'}`}>{label}</button>
          ))}
        </div>
        <ul className="mt-3 grid gap-2">
          {COUNTS.map(([k, label]) => (
            <li key={k} className="flex items-center justify-between gap-2">
              <span>{label}</span>
              <span className="flex items-center gap-2">
                <Chip disabled={h[k] === 0} onClick={() => patchHospital(h.id, { [k]: h[k] - 1 })}>−</Chip>
                <b className="w-6 text-center font-medium">{h[k]}</b>
                <Chip onClick={() => patchHospital(h.id, { [k]: h[k] + 1 })}>+</Chip>
              </span>
            </li>
          ))}
        </ul>
        <p className="mt-4 mb-2 font-medium">Doctors on duty</p>
        {toggles(DOCTORS)}
        <p className="mt-4 mb-2 font-medium">Working right now</p>
        {toggles(FACILITIES)}
        <button type="button" onClick={() => patchHospital(h.id, {})} className="mt-4 min-h-12 w-full rounded-full bg-primary font-medium text-neutral">Everything here is correct</button>
      </Card>
    </div>
  );
}
