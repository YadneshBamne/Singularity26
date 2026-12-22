'use client';

import { Mic, Phone, Siren } from 'lucide-react';
import { useState } from 'react';
import { city } from '../../config/cities';
import { EMERGENCIES, type Ranked } from '../../lib/engine';
import { dispatch, set, voiceInput, type State } from '../../lib/store';
import { SAMPLES } from '../../lib/triage';
import type { EmergencyType, TimeOfDay } from '../../lib/types';
import { Chip, Panel, Tag } from './ui';

const TIMES: [TimeOfDay, string][] = [['off', 'Off-peak'], ['morning', '9:00 AM'], ['evening', '6:30 PM']];

type Recognition = { lang: string; onresult: (e: { results: { 0: { transcript: string } }[] }) => void; onend: () => void; onerror: (e: { error: string }) => void; start(): void };

export default function CrewPanel({ s, ranked }: { s: State; ranked: Ranked[] }) {
  const [lang, setLang] = useState('en-IN');
  const [listening, setListening] = useState(false);
  const [micError, setMicError] = useState('');

  const listen = () => {
    const w = window as unknown as { SpeechRecognition?: new () => Recognition; webkitSpeechRecognition?: new () => Recognition };
    const Speech = w.SpeechRecognition ?? w.webkitSpeechRecognition;
    if (!Speech) return setMicError('Voice input is not supported in this browser. Use Chrome, type, or simulate.');
    const rec = new Speech();
    rec.lang = lang;
    rec.onresult = (e) => voiceInput(e.results[0]![0].transcript);
    rec.onend = () => setListening(false);
    rec.onerror = (e) => setMicError(`Microphone: ${e.error}. Type or simulate instead.`);
    setMicError('');
    setListening(true);
    rec.start();
  };

  const top = ranked.slice(0, 3);
  const nearest = [...ranked].sort((a, b) => a.distKm - b.distKm)[0]!;
  const t = s.triage;

  return (
    <div className="grid gap-3">
      <Panel title="Pickup and conditions" shape="m-shape-2">
        <div className="flex flex-wrap gap-2">
          {city.pickups.map((p) => <Chip key={p.id} on={s.pickup.id === p.id} onClick={() => set({ pickup: p })}>{p.name}</Chip>)}
          {s.pickup.id === 'custom' && <Chip on onClick={() => {}}>Map point</Chip>}
        </div>
        <div className="mt-3 flex flex-wrap gap-2">
          {TIMES.map(([id, label]) => <Chip key={id} on={s.time === id} onClick={() => set({ time: id })}>{label}</Chip>)}
          <Chip on={s.monsoon} onClick={() => set({ monsoon: !s.monsoon })}>Monsoon {s.monsoon ? 'ON' : 'OFF'}</Chip>
        </div>
      </Panel>

      <Panel title="Triage" shape="m-shape-6">
        <div className="flex flex-wrap gap-2">
          {(Object.keys(EMERGENCIES) as EmergencyType[]).map((k) => <Chip key={k} on={s.type === k} onClick={() => set({ type: k, triage: null, transcript: '' })}>{EMERGENCIES[k].label}</Chip>)}
        </div>
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <button type="button" onClick={listen} className="flex min-h-14 items-center gap-2 rounded-full bg-tertiary px-5 text-base font-medium text-primary">
            <Mic size={20} />{listening ? 'Listening…' : 'Tap to speak'}
          </button>
          <select value={lang} onChange={(e) => setLang(e.target.value)} aria-label="Voice language" className="min-h-11 rounded-full border-0 bg-[#43302a] px-3 text-neutral">
            <option value="en-IN">English</option><option value="hi-IN">हिन्दी</option><option value="mr-IN">मराठी</option>
          </select>
          <Chip onClick={() => voiceInput(SAMPLES[s.type])}>Simulate voice input</Chip>
        </div>
        {micError && <p role="alert" className="mt-2 text-cat-mustard">{micError}</p>}
        <textarea aria-label="Transcript" rows={2} placeholder="Or type the symptoms, then press Enter"
          key={s.transcript} defaultValue={s.transcript}
          onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); voiceInput(e.currentTarget.value); } }}
          className="mt-3 box-border w-full rounded-2xl border-0 bg-primary p-3 text-neutral" />
        {t && (
          <div className="mt-2 flex flex-wrap gap-2">
            <Tag tone={t.level === 'P1' ? 'bad' : 'warn'}>{t.level}</Tag>
            <Tag tone="plain">{EMERGENCIES[t.type].label}</Tag>
            <Tag tone="plain">{t.sex} · {t.age}</Tag>
            {t.bp && <Tag tone="plain">BP {t.bp}</Tag>}
            {t.spo2 && <Tag tone="plain">SpO2 {t.spo2}%</Tag>}
          </div>
        )}
      </Panel>

      {!nearest.eligible && (
        <div role="alert" className="rounded-3xl border-2 border-solid border-[#ff7a6b] bg-[#4a1512] p-4">
          <p className="font-medium">Nearest: {nearest.h.short} ({nearest.distKm.toFixed(1)} km). Skipped.</p>
          <p className="mt-1">Missing: {nearest.missing.join(' and ')}{nearest.capacity === 0 ? ' · no capacity' : ''}</p>
        </div>
      )}

      <Panel title="Recommended hospitals (crew decides)">
        <ol className="grid gap-3">
          {top.map((r, i) => (
            <li key={r.h.id} className={`rounded-2xl border-2 border-solid bg-primary p-3 ${i === 0 && r.eligible ? 'border-exotic-green' : 'border-transparent'}`}>
              <div className="flex items-start justify-between gap-2">
                <h3 className="text-base font-medium">{i + 1}. {r.h.short}</h3>
                <span className="text-xl font-medium whitespace-nowrap">{r.eta} min</span>
              </div>
              <div className="mt-1 flex flex-wrap gap-1.5">
                <Tag tone={r.eligible ? 'ok' : 'bad'}>{r.eligible ? 'Ready' : 'Not ready'}</Tag>
                <Tag tone="plain">{r.h.sector}</Tag>
                {r.unverified && <Tag tone="warn">Unverified: call recommended</Tag>}
                {r.flooded.length > 0 && <Tag tone="bad">Flooded: {r.flooded.join(', ')}</Tag>}
              </div>
              <p className="mt-2">
                ICU {r.icu}{r.unverified ? ' (predicted)' : ''} · ER {r.h.er} · Vent {r.h.vent} · Blood {r.h.blood ? '✓' : '✗'} · CT {r.h.ct ? '✓' : '✗'} · Cath {r.h.cathlab ? '✓' : '✗'} · OT {r.h.ot ? '✓' : '✗'}
              </p>
              {r.missing.length > 0 && <p className="text-[#ff9d92]">Missing: {r.missing.join(', ')}</p>}
              <p className="mt-1 text-xs opacity-80">
                Score {r.score} = (match {r.clinical} × .4 + capacity {r.capacity} × .3 + ETA {r.etaScore} × .3) × confidence {Math.round(r.conf * 100)}% · updated {r.ageMins < 60 ? `${r.ageMins} min` : `${Math.round(r.ageMins / 60)} h`} ago
              </p>
              <div className="mt-2 flex flex-wrap gap-2">
                <button type="button" onClick={() => void dispatch(r.h.id)} className="flex min-h-12 flex-1 items-center justify-center gap-2 rounded-full bg-neutral px-4 font-medium text-primary">
                  <Siren size={18} />{s.dispatch?.hospitalId === r.h.id ? 'Dispatched' : 'Dispatch ambulance'}
                </button>
                {r.unverified && (
                  <a href="tel:108" className="flex min-h-12 items-center gap-2 rounded-full bg-cat-mustard px-4 font-medium text-primary no-underline"><Phone size={16} />Call 108</a>
                )}
              </div>
            </li>
          ))}
        </ol>
      </Panel>
    </div>
  );
}
