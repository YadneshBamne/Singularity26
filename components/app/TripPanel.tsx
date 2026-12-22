'use client';

import { Brain, Check, Copy, HeartPulse, Baby, Bone, LocateFixed, Mic, Phone } from 'lucide-react';
import { useState } from 'react';
import { city } from '../../config/cities';
import { EMERGENCIES, type Ranked, type Route } from '../../lib/engine';
import { dispatch, divert, etaLeft, heroDemo, LOCK_MS, progress, reset, set, toggleOffline, useNow, voiceInput, type State } from '../../lib/store';
import { SAMPLES } from '../../lib/triage';
import type { EmergencyType, TimeOfDay } from '../../lib/types';
import { Card, Chip } from './ui';

const TIMES: [TimeOfDay, string][] = [['off', 'Leaving now'], ['morning', 'Morning rush'], ['evening', 'Evening rush']];
const ICONS = { stroke: Brain, cardiac: HeartPulse, trauma: Bone, obstetric: Baby };
const NAMES = { stroke: 'Stroke', cardiac: 'Heart attack', trauma: 'Serious injury', obstetric: 'Pregnancy' };

type Recognition = { lang: string; onresult: (e: { results: { 0: { transcript: string } }[] }) => void; onend: () => void; onerror: () => void; start(): void };

const ago = (mins: number) => (mins < 2 ? 'just now' : mins < 60 ? `${mins} minutes ago` : `${Math.round(mins / 60)} hours ago`);

function Where({ s }: { s: State }) {
  const [error, setError] = useState('');
  const locate = () => navigator.geolocation.getCurrentPosition(
    ({ coords }) => set({ pickup: { id: 'custom', name: 'My location', lat: coords.latitude, lng: coords.longitude } }),
    () => setError('We could not get your location. Tap the map instead.'));
  return (
    <Card title="Where is the patient?" step={1}>
      <div className="flex flex-wrap gap-2">
        {city.pickups.map((p) => <Chip key={p.id} on={s.pickup.id === p.id} onClick={() => set({ pickup: p })}>{p.name}</Chip>)}
        <Chip on={s.pickup.id === 'custom'} onClick={locate}><LocateFixed size={16} className="mr-1 inline align-[-3px]" />My location</Chip>
      </div>
      <p className="mt-2 text-secondary">{error || 'Or tap anywhere on the map.'}</p>
      <div className="mt-3 flex flex-wrap gap-2">
        {TIMES.map(([id, label]) => <Chip key={id} on={s.time === id} onClick={() => set({ time: id })}>{label}</Chip>)}
        <Chip on={s.monsoon} onClick={() => set({ monsoon: !s.monsoon })}>{s.monsoon ? '🌧 Heavy rain: on' : '🌧 Heavy rain'}</Chip>
      </div>
    </Card>
  );
}

function What({ s }: { s: State }) {
  const [lang, setLang] = useState('en-IN');
  const [listening, setListening] = useState(false);
  const [error, setError] = useState('');
  const listen = () => {
    const w = window as unknown as { SpeechRecognition?: new () => Recognition; webkitSpeechRecognition?: new () => Recognition };
    const Speech = w.SpeechRecognition ?? w.webkitSpeechRecognition;
    if (!Speech) return setError('Speaking does not work in this browser. Choose a button above.');
    const rec = new Speech();
    rec.lang = lang;
    rec.onresult = (e) => voiceInput(e.results[0]![0].transcript);
    rec.onend = () => setListening(false);
    rec.onerror = () => setError('We could not hear you. Choose a button above.');
    setError('');
    setListening(true);
    rec.start();
  };
  return (
    <Card title="What is the emergency?" step={2}>
      <div className="grid grid-cols-2 gap-2">
        {(Object.keys(EMERGENCIES) as EmergencyType[]).map((k) => {
          const Icon = ICONS[k];
          return (
            <Chip key={k} on={s.type === k} onClick={() => set({ type: k, triage: null, transcript: '' })} className="flex min-h-14 items-center gap-2 !rounded-2xl text-left">
              <Icon size={22} className="shrink-0" />{NAMES[k]}
            </Chip>
          );
        })}
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-2">
        <button type="button" onClick={listen} className="flex min-h-11 items-center gap-2 rounded-full bg-tertiary px-4 font-medium text-primary">
          <Mic size={18} />{listening ? 'Listening…' : 'Say what happened'}
        </button>
        <select value={lang} onChange={(e) => setLang(e.target.value)} aria-label="Language" className="min-h-11 rounded-full border-0 bg-neutral px-3 text-primary">
          <option value="en-IN">English</option><option value="hi-IN">हिन्दी</option><option value="mr-IN">मराठी</option>
        </select>
        <button type="button" onClick={() => voiceInput(SAMPLES[s.type])} className="bg-transparent p-1 text-secondary underline">Try an example</button>
      </div>
      {s.transcript && <p className="mt-2 rounded-2xl bg-neutral p-3">“{s.transcript}”</p>}
      {error && <p role="alert" className="mt-2">{error}</p>}
    </Card>
  );
}

function Choose({ s, ranked, routes, loading, selected, onSelect }: PanelProps) {
  const [sending, setSending] = useState(false);
  const top = ranked.slice(0, 3);
  const pick = ranked.find((r) => r.h.id === selected) ?? ranked[0]!;
  const nearest = [...ranked].sort((a, b) => a.distKm - b.distKm)[0]!;
  const dist = (r: Ranked) => `${(routes[r.h.id]?.km ?? r.distKm).toFixed(1)} km`;
  const route: Route | undefined = routes[pick.h.id];

  if (loading) return <Card title="Best hospital" step={3}><p aria-live="polite">Checking roads and hospitals…</p></Card>;
  return (
    <Card title={pick === ranked[0] ? 'Best hospital' : 'Your choice'} step={3}>
      <div className={`rounded-2xl border-2 border-solid bg-neutral p-4 ${pick.eligible ? 'border-exotic-green' : 'border-tertiary'}`}>
        <p className="text-xl font-medium">{pick.h.name}</p>
        <p className="mt-1"><span className="text-4xl font-medium">{pick.eta}</span> minutes <span className="text-secondary">· {dist(pick)}</span></p>
        <ul className="mt-2 grid gap-1">
          {EMERGENCIES[s.type].needs.map(([name]) => {
            const missing = pick.missing.includes(name);
            return <li key={name} className={missing ? 'text-[#b42318]' : ''}>{missing ? '✗ Missing: ' : <Check size={16} className="mr-1 inline align-[-3px] text-[#1e7a62]" />}{name}</li>;
          })}
        </ul>
        <p className="mt-2 text-secondary">{pick.unverified ? `Not updated for ${Math.round(pick.ageMins / 60)} hours. Phone before going.` : `Hospital updated this ${ago(pick.ageMins)}.`}</p>
        {pick.flooded.length > 0 && <p role="alert" className="mt-2 rounded-xl bg-[#ffd9d4] p-2">Warning: every road we found crosses flooding at {pick.flooded.join(', ')}.</p>}
        {route?.source === 'straight' && <p className="mt-2 rounded-xl bg-cat-mustard p-2">Road directions are unavailable. This time is a rough estimate.</p>}
        <button type="button" disabled={sending} className="mt-3 min-h-14 w-full rounded-full bg-tertiary text-lg font-medium text-primary"
          onClick={() => { setSending(true); void dispatch(pick.h.id).finally(() => setSending(false)); }}>
          {sending ? 'Sending…' : 'Send ambulance here'}
        </button>
        {pick.unverified && <a href="tel:108" className="mt-2 flex min-h-11 items-center justify-center gap-2 rounded-full bg-cat-mustard font-medium text-primary no-underline"><Phone size={16} />Call 108 to check</a>}
      </div>

      {!nearest.eligible && (
        <div className="mt-3 rounded-2xl bg-[#ffd9d4] p-3">
          <p className="font-medium">Why not the closest one?</p>
          <p>{nearest.h.name} is {dist(nearest)} away, but it does not have: {nearest.missing.join(', ').toLowerCase()}.</p>
        </div>
      )}

      <p className="mt-4 mb-2 font-medium">Other choices</p>
      <ul className="grid gap-2">
        {top.filter((r) => r !== pick).map((r) => (
          <li key={r.h.id}>
            <button type="button" onClick={() => onSelect(r.h.id)} className="flex min-h-14 w-full items-center justify-between gap-3 rounded-2xl bg-neutral px-4 py-2 text-left text-primary">
              <span><span className="block font-medium">{r.h.name}</span><span className="text-secondary">{r.eligible ? 'Ready for this' : 'Missing something needed'}{r.unverified ? ' · phone first' : ''}</span></span>
              <span className="whitespace-nowrap">{r.eta} min</span>
            </button>
          </li>
        ))}
      </ul>
      <details className="mt-3">
        <summary className="cursor-pointer text-secondary">How do we choose?</summary>
        <p className="mt-2">First we leave out hospitals that cannot treat this emergency. Then we compare the rest on three things: whether they have the right doctors and equipment, how much free space they have, and how long the drive is. Hospitals that have not updated recently are trusted less.</p>
      </details>
    </Card>
  );
}

function Trip({ s }: { s: State }) {
  const now = useNow();
  const [copied, setCopied] = useState(false);
  const d = s.dispatch!;
  const h = s.hospitals.find((x) => x.id === d.hospitalId)!;
  const arrived = progress(d, now) >= 1;
  const held = Math.max(0, Math.floor((d.lockedAt + LOCK_MS - now) / 1000));
  const link = `/track/${d.sid}`;
  return (
    <>
      <section className="rounded-[120px_120px_24px_24px] bg-primary p-5 pt-10 text-center text-neutral">
        <p>{arrived ? 'The ambulance has arrived at' : 'Ambulance on the way to'}</p>
        <p className="mt-1 text-2xl font-medium">{h.name}</p>
        <p className="mt-3 text-6xl font-medium">{arrived ? '✓' : etaLeft(d, now)}</p>
        {!arrived && <p>minutes to go</p>}
      </section>
      <Card>
        <ul className="grid gap-3">
          <li>✓ <b className="font-medium">A bed is being held</b><br /><span className="text-secondary">{arrived ? 'The patient has arrived.' : d.released ? 'The 15 minute hold has ended.' : `Held for ${Math.floor(held / 60)}:${String(held % 60).padStart(2, '0')} more`}</span></li>
          <li>✓ <b className="font-medium">{s.offline ? 'The hospital got a text message' : 'The hospital has been told'}</b><br /><span className="text-secondary">{d.ack ? 'They replied: we are ready.' : 'Their team can start preparing.'}</span></li>
          <li>✓ <b className="font-medium">Family can follow the trip</b>
            <div className="mt-2 flex flex-wrap gap-2">
              <a href={link} target="_blank" className="flex min-h-11 items-center rounded-full bg-neutral px-4 font-medium text-primary no-underline">Open family page</a>
              <Chip onClick={() => void navigator.clipboard.writeText(location.origin + link).then(() => setCopied(true))}><Copy size={15} className="mr-1 inline align-[-2px]" />{copied ? 'Copied' : 'Copy link'}</Chip>
            </div>
          </li>
        </ul>
        <button type="button" onClick={reset} className="mt-4 min-h-12 w-full rounded-full bg-neutral font-medium text-primary">Start a new case</button>
      </Card>
    </>
  );
}

type PanelProps = { s: State; ranked: Ranked[]; routes: Record<string, Route>; loading: boolean; selected?: string; onSelect: (id: string) => void };

export default function TripPanel(props: PanelProps) {
  const { s } = props;
  return (
    <div className="grid content-start gap-3">
      {s.dispatch ? <Trip s={s} /> : <><Where s={s} /><What s={s} /><Choose {...props} /></>}
      <details className="rounded-3xl bg-surface p-4">
        <summary className="cursor-pointer font-medium">Demo: see what happens when things go wrong</summary>
        <div className="mt-3 grid gap-2">
          <Chip onClick={() => void heroDemo()}>Show an example: stroke in Kurla, rainy evening</Chip>
          <Chip disabled={!s.dispatch} onClick={() => void divert(s.dispatch!.hospitalId)}>The hospital becomes full on the way</Chip>
          <Chip on={s.offline} onClick={toggleOffline}>{s.offline ? 'Bring the network back' : 'The ambulance loses network'}</Chip>
          <Chip onClick={reset}>Start over</Chip>
        </div>
      </details>
    </div>
  );
}
