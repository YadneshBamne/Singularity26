'use client';

import { useEffect, useState, useSyncExternalStore } from 'react';
import { city } from '../config/cities';
import { rank, straightRoute, etaFor, type Ranked, type Route } from './engine';
import { getRoute } from './routing';
import { supabase } from './supabase';
import { parseTriage, SAMPLES, smsPayload } from './triage';
import type { EmergencyType, Hospital, LatLng, Point, TimeOfDay, Triage } from './types';

export const SIM_SPEED = 10; // 1 real second = 10 trip seconds
export const LOCK_MS = 15 * 60_000;

export type Dispatch = {
  sid: string; hospitalId: string; startedAt: number; lockedAt: number; from: Point;
  route: Route; etaMins: number; lock: 'ICU' | 'ER'; released: boolean; ack: boolean;
  divertedFrom?: string; sms?: string;
};
export type State = {
  pickup: Point & { id: string; name: string };
  type: EmergencyType; time: TimeOfDay; monsoon: boolean; transcript: string; triage: Triage | null;
  hospitals: Hospital[]; dispatch: Dispatch | null; offline: boolean; origin: string;
};

const KEY = 'swarnapath-v1';
const origin = Math.random().toString(36).slice(2);

const fresh = (): State => ({
  pickup: city.pickups[0]!, type: 'stroke', time: 'off', monsoon: false, transcript: '', triage: null,
  hospitals: city.hospitals.map((h) => ({ ...h, updatedAt: Date.now() + h.updatedAt * 60000 })),
  dispatch: null, offline: false, origin,
});

let state: State | null = null;
const listeners = new Set<() => void>();
const emit = () => listeners.forEach((l) => l());

function read(): State {
  if (state) return state;
  try { state = JSON.parse(localStorage.getItem(KEY) ?? 'null') as State | null; } catch { state = null; }
  return (state ??= fresh());
}

function commit(next: State, publish = true) {
  state = next;
  localStorage.setItem(KEY, JSON.stringify(next));
  emit();
  if (!publish || !supabase || next.offline) return;
  void supabase.from('app_state').upsert({ id: 'demo', state: { ...next, origin } }).then(({ error }) => error && console.warn(error.message));
  const d = next.dispatch;
  if (d) {
    const h = next.hospitals.find((x) => x.id === d.hospitalId)!;
    void supabase.from('tracking').upsert({ session_id: d.sid, hospital_name: h.name, status: statusText(d), arrives_at: new Date(arrivesAt(d)).toISOString() })
      .then(({ error }) => error && console.warn(error.message));
  }
}

export const set = (patch: Partial<State>) => commit({ ...read(), ...patch });

const tripMs = (d: Dispatch) => (d.etaMins * 60000) / SIM_SPEED;
export const arrivesAt = (d: Dispatch) => d.startedAt + tripMs(d);
export const progress = (d: Dispatch, now: number) => Math.min(1, Math.max(0, (now - d.startedAt) / tripMs(d)));
export const etaLeft = (d: Dispatch, now: number) => Math.ceil(d.etaMins * (1 - progress(d, now)));
export const statusText = (d: Dispatch, now = Date.now()) =>
  progress(d, now) >= 1 ? 'Arrived at hospital' : d.divertedFrom ? 'On the way (destination changed)' : 'On the way';

/** Point along the route at fraction f. */
export function along(path: LatLng[], f: number): LatLng {
  const lengths = path.slice(1).map((p, i) => Math.hypot(p[0] - path[i]![0], p[1] - path[i]![1]));
  let left = f * lengths.reduce((a, b) => a + b, 0);
  for (let i = 0; i < lengths.length; i++) {
    if (left <= lengths[i]!) {
      const t = lengths[i] ? left / lengths[i]! : 0, a = path[i]!, b = path[i + 1]!;
      return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
    }
    left -= lengths[i]!;
  }
  return path[path.length - 1]!;
}

export const patchHospital = (id: string, patch: Partial<Hospital>) =>
  set({ hospitals: read().hospitals.map((h) => (h.id === id ? { ...h, ...patch, updatedAt: Date.now(), tier: 2 } : h)) });

const withBed = (hospitals: Hospital[], id: string, lock: 'ICU' | 'ER', delta: number) =>
  hospitals.map((h) => (h.id !== id ? h : lock === 'ICU' ? { ...h, icu: Math.max(0, h.icu + delta) } : { ...h, er: Math.max(0, h.er + delta) }));

export const currentTriage = (s: State) => s.triage ?? parseTriage(SAMPLES[s.type], s.type);

export function voiceInput(text: string) {
  const triage = parseTriage(text, read().type);
  set({ transcript: text, triage, type: triage.type });
}

/** Soft-locks a bed and starts the trip. ponytail: one active trip; key dispatches by sid for a fleet. */
export async function dispatch(hospitalId: string, from?: Point, divertedFrom?: string) {
  const s = read();
  const h = s.hospitals.find((x) => x.id === hospitalId)!;
  const start = from ?? s.pickup;
  const route = s.offline ? straightRoute(start, h) : await getRoute(city, start, h, s.monsoon);
  const now = read();
  let hospitals = now.hospitals;
  const old = now.dispatch;
  if (old && !old.released && progress(old, Date.now()) < 1) hospitals = withBed(hospitals, old.hospitalId, old.lock, 1);
  const lock = h.icu > 0 ? 'ICU' : 'ER';
  const etaMins = etaFor(route, city, now.time, now.monsoon).mins;
  const sid = old && divertedFrom ? old.sid : String(Math.floor(1000 + Math.random() * 9000));
  commit({
    ...now, hospitals: withBed(hospitals, hospitalId, lock, -1),
    dispatch: { sid, hospitalId, startedAt: Date.now(), lockedAt: Date.now(), from: start, route, etaMins, lock, released: false, ack: false, divertedFrom,
      sms: now.offline ? smsPayload(sid, currentTriage(now), etaMins, `${lock}1`) : undefined },
  });
}

export function rankNow(s: State, routes?: Record<string, Route>, pickup: Point = s.pickup) {
  return rank({ city, hospitals: s.hospitals, pickup, type: s.type, time: s.time, monsoon: s.monsoon, now: Date.now(), routes });
}

/** The destination reports full: release its lock and move to the next best ready hospital. */
export async function divert(hospitalId: string) {
  const s = read();
  const full = s.hospitals.map((h) => (h.id === hospitalId ? { ...h, status: 'red' as const, icu: 0, er: 0, updatedAt: Date.now(), tier: 2 as const } : h));
  const d = s.dispatch;
  if (!d || d.hospitalId !== hospitalId || progress(d, Date.now()) >= 1) return set({ hospitals: full });
  const [lat, lng] = along(d.route.path, progress(d, Date.now()));
  commit({ ...s, hospitals: full, dispatch: { ...d, released: true } });
  const next = rankNow(read(), undefined, { lat, lng }).find((r) => r.eligible);
  if (next) await dispatch(next.h.id, { lat, lng }, s.hospitals.find((h) => h.id === hospitalId)!.short);
}

export function toggleOffline() {
  const s = read();
  const offline = !s.offline;
  const d = s.dispatch;
  commit({ ...s, offline, dispatch: d && { ...d, sms: offline ? smsPayload(d.sid, currentTriage(s), etaLeft(d, Date.now()), `${d.lock}1`) : undefined } });
}

export const reset = () => commit(fresh());

export async function heroDemo() {
  commit({ ...fresh(), pickup: city.pickups.find((p) => p.id === 'kurla')!, time: 'evening', monsoon: true });
  voiceInput(SAMPLES.stroke);
  const best = rankNow(read())[0]!;
  await dispatch(best.h.id);
}

let started = false;
function start() {
  if (started) return;
  started = true;
  window.addEventListener('storage', (e) => { if (e.key === KEY && e.newValue) { state = JSON.parse(e.newValue) as State; emit(); } });
  // An unused soft-lock expires after 15 minutes.
  setInterval(() => {
    const s = read(), d = s.dispatch;
    if (d && !d.released && Date.now() > d.lockedAt + LOCK_MS && progress(d, Date.now()) < 1)
      commit({ ...s, hospitals: withBed(s.hospitals, d.hospitalId, d.lock, 1), dispatch: { ...d, released: true } });
  }, 1000);
  if (!supabase) return;
  const apply = (next?: State) => { if (next?.hospitals && next.origin !== origin) commit(next, false); };
  void supabase.from('app_state').select('state').eq('id', 'demo').maybeSingle().then(({ data }) => apply(data?.state as State | undefined));
  supabase.channel('app_state')
    .on('postgres_changes', { event: '*', schema: 'public', table: 'app_state' }, (p) => apply((p.new as { state?: State }).state))
    .subscribe();
}

const subscribe = (l: () => void) => { start(); listeners.add(l); return () => { listeners.delete(l); }; };

/** null on the server and during hydration. */
export const useStore = () => useSyncExternalStore(subscribe, read, () => null);

export function useNow() {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => { const t = setInterval(() => setNow(Date.now()), 500); return () => clearInterval(t); }, []);
  return now;
}

/** Instant estimate first, then street routes for the hospitals on screen. */
export function useRanked(s: State): { ranked: Ranked[]; routes: Record<string, Route> } {
  const [fetched, setFetched] = useState<{ key: string; routes: Record<string, Route> }>({ key: '', routes: {} });
  const key = `${s.pickup.lat},${s.pickup.lng},${s.monsoon}`;
  const routes = fetched.key === key ? fetched.routes : {};
  const ranked = rankNow(s, routes);
  const nearest = [...ranked].sort((a, b) => a.distKm - b.distKm)[0]!;
  const want = [...ranked.slice(0, 3), nearest].map((r) => r.h).filter((h) => !routes[h.id]);
  const wantKey = want.map((h) => h.id).join();
  useEffect(() => {
    if (!wantKey || s.offline) return;
    let live = true;
    void Promise.all(want.map(async (h) => [h.id, await getRoute(city, s.pickup, h, s.monsoon)] as const)).then((got) => {
      if (live) setFetched((f) => ({ key, routes: { ...(f.key === key ? f.routes : {}), ...Object.fromEntries(got) } }));
    });
    return () => { live = false; };
  }, [key, wantKey, s.offline]); // eslint-disable-line react-hooks/exhaustive-deps
  return { ranked, routes };
}
