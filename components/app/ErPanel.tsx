'use client';

import { ShieldCheck } from 'lucide-react';
import { useState } from 'react';
import { EMERGENCIES } from '../../lib/engine';
import { currentTriage, divert, etaLeft, LOCK_MS, patchHospital, progress, set, useNow, type State } from '../../lib/store';
import type { Hospital, Status } from '../../lib/types';
import { Chip, Panel, Tag } from './ui';

const TOGGLES: [keyof Hospital, string][] = [['cardio', 'Cardiologist'], ['neuro', 'Neuro'], ['trauma', 'Trauma team'], ['obgyn', 'OB-GYN'], ['ct', 'CT'], ['cathlab', 'Cath lab'], ['ot', 'OT'], ['blood', 'Blood bank']];
const COUNTS: ['icu' | 'er' | 'vent', string][] = [['icu', 'ICU beds'], ['er', 'ER bays'], ['vent', 'Ventilators']];

export default function ErPanel({ s }: { s: State }) {
  const now = useNow();
  const [chosen, setChosen] = useState('hiranandani');
  const [showJson, setShowJson] = useState(false);
  const [followed, setFollowed] = useState<string>();
  const d = s.dispatch;
  // Jump to the destination whenever a trip starts or diverts; staff can still pick another hospital.
  if (d && followed !== d.hospitalId) { setFollowed(d.hospitalId); setChosen(d.hospitalId); }

  const h = s.hospitals.find((x) => x.id === chosen)!;
  const incoming = d && d.hospitalId === h.id ? d : null;
  const t = currentTriage(s);
  const left = incoming ? Math.max(0, Math.floor((incoming.lockedAt + LOCK_MS - now) / 1000)) : 0;
  const payload = incoming && {
    session_id: incoming.sid, triage_code: `${t.level}-${t.type.toUpperCase()}`, age_bracket: t.age,
    vitals: { bp: t.bp ?? null, spo2: t.spo2 ?? null, pulse: t.pulse ?? null }, eta_mins: etaLeft(incoming, now), auto_purge_ttl: '24h',
  };

  return (
    <div className="grid gap-3">
      {incoming && (
        <Panel title="Incoming pre-alert" shape="m-shape-6" className="border-2 border-solid border-tertiary">
          <div aria-live="assertive" className="flex items-start justify-between gap-2">
            <p className="text-lg font-medium">{t.level} {EMERGENCIES[t.type].label} · {t.sex}, {t.age}</p>
            <p className="text-2xl font-medium whitespace-nowrap">{progress(incoming, now) >= 1 ? 'Arrived' : `${etaLeft(incoming, now)} min`}</p>
          </div>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {incoming.divertedFrom && <Tag tone="bad">Diverted from {incoming.divertedFrom}</Tag>}
            <Tag tone={incoming.released ? 'plain' : 'warn'}>{incoming.released ? 'Lock released' : `${incoming.lock} bed soft-locked ${Math.floor(left / 60)}:${String(left % 60).padStart(2, '0')}`}</Tag>
          </div>
          {s.offline && incoming.sms ? (
            <div className="mt-2 rounded-2xl bg-primary p-3">
              <p className="text-cat-mustard">Received as SMS ({incoming.sms.length} characters)</p>
              <code className="break-all">{incoming.sms}</code>
            </div>
          ) : (
            <>
              <p className="mt-2">BP {t.bp ?? '-'} · SpO2 {t.spo2 ?? '-'} · Pulse {t.pulse ?? '-'}</p>
              <ul className="mt-2 grid gap-1">
                {EMERGENCIES[t.type].prep.map((p) => <li key={p}><label className="flex min-h-8 items-center gap-2"><input type="checkbox" className="size-4" />{p}</label></li>)}
              </ul>
            </>
          )}
          <div className="mt-2 flex flex-wrap gap-2">
            <Chip on={incoming.ack} onClick={() => set({ dispatch: { ...incoming, ack: true } })}>{incoming.ack ? 'Acknowledged ✓' : 'Acknowledge'}</Chip>
            <Chip onClick={() => setShowJson(!showJson)}>{showJson ? 'Hide' : 'Show'} exact data sent</Chip>
          </div>
          {showJson && (
            <div className="mt-2 rounded-2xl bg-primary p-3">
              <pre className="m-0 overflow-x-auto text-xs">{JSON.stringify(payload, null, 2)}</pre>
              <p className="mt-2 flex gap-2 text-exotic-green"><ShieldCheck size={18} className="shrink-0" />DPDP 2023 data minimisation: no name, phone or Aadhaar transmitted</p>
            </div>
          )}
        </Panel>
      )}

      <Panel title="Hospital ER readiness" shape="m-shape-3">
        <select aria-label="Hospital" value={chosen} onChange={(e) => setChosen(e.target.value)} className="box-border min-h-11 w-full rounded-full border-0 bg-primary px-4 text-neutral">
          {s.hospitals.map((x) => <option key={x.id} value={x.id}>{x.name}</option>)}
        </select>
        {!incoming && <p className="mt-2 opacity-70">No ambulance on the way to this hospital.</p>}
        <div className="mt-3 flex gap-2">
          {(['green', 'yellow', 'red'] as Status[]).map((c) => (
            <button key={c} type="button" aria-pressed={h.status === c} onClick={() => patchHospital(h.id, { status: c })}
              className={`min-h-11 flex-1 rounded-full font-medium capitalize ${h.status === c ? { green: 'bg-exotic-green', yellow: 'bg-cat-mustard', red: 'bg-[#ff7a6b]' }[c] + ' text-primary' : 'bg-[#43302a] text-neutral'}`}>
              {c}
            </button>
          ))}
        </div>
        <ul className="mt-3 grid gap-2">
          {COUNTS.map(([k, label]) => (
            <li key={k} className="flex items-center justify-between">
              <span>{label}</span>
              <span className="flex items-center gap-2">
                <Chip disabled={h[k] === 0} onClick={() => patchHospital(h.id, { [k]: h[k] - 1 })}>−</Chip>
                <b className="w-6 text-center">{h[k]}</b>
                <Chip onClick={() => patchHospital(h.id, { [k]: h[k] + 1 })}>+</Chip>
              </span>
            </li>
          ))}
        </ul>
        <div className="mt-3 flex flex-wrap gap-2">
          {TOGGLES.map(([k, label]) => <Chip key={k} on={Boolean(h[k])} onClick={() => patchHospital(h.id, { [k]: !h[k] })}>{label}</Chip>)}
        </div>
        <div className="mt-3 flex flex-wrap gap-2">
          <Chip onClick={() => patchHospital(h.id, {})}>1-tap: still accurate</Chip>
          <button type="button" onClick={() => void divert(h.id)} className="min-h-11 rounded-full bg-[#ff7a6b] px-4 font-medium text-primary">Capacity full: divert</button>
        </div>
      </Panel>
    </div>
  );
}
