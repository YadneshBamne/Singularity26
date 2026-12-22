import type { City, EmergencyType, Hospital, LatLng, Point, TimeOfDay } from './types.ts';

export const EMERGENCIES: Record<EmergencyType, { label: string; needs: [string, (h: Hospital) => boolean][]; prep: string[] }> = {
  stroke: { label: 'Stroke', prep: ['Alert the stroke team', 'Keep the CT scan free', 'Call the neurologist'],
    needs: [['CT scan', (h) => h.ct], ['Neurologist on duty', (h) => h.neuro], ['Intensive care bed', (h) => h.icu > 0]] },
  cardiac: { label: 'Cardiac Arrest', prep: ['Open the cath lab', 'Call the heart doctor', 'Keep the defibrillator ready'],
    needs: [['Heart procedure room (cath lab)', (h) => h.cathlab], ['Heart doctor on duty', (h) => h.cardio], ['Intensive care bed', (h) => h.icu > 0]] },
  trauma: { label: 'Major Trauma', prep: ['Alert the injury team', 'Arrange blood', 'Clear an operation theatre'],
    needs: [['Operation theatre', (h) => h.ot], ['Injury (trauma) team', (h) => h.trauma], ['Blood bank', (h) => h.blood], ['Breathing machine', (h) => h.vent > 0]] },
  obstetric: { label: 'Obstetric Emergency', prep: ['Call the pregnancy specialist', 'Keep an operation theatre ready', 'Ready newborn care and blood'],
    needs: [['Pregnancy specialist', (h) => h.obgyn], ['Operation theatre', (h) => h.ot], ['Newborn care or blood bank', (h) => h.nicu || h.blood]] },
};

export function km(a: Point, b: Point) {
  const x = (b.lng - a.lng) * Math.cos(((a.lat + b.lat) / 2) * (Math.PI / 180));
  return Math.hypot(x, b.lat - a.lat) * 111.2;
}
const pt = ([lat, lng]: LatLng): Point => ({ lat, lng });

export function inPolygon([lat, lng]: LatLng, poly: LatLng[]) {
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [ay, ax] = poly[i]!, [by, bx] = poly[j]!;
    if (ay > lat !== by > lat && lng < ((bx - ax) * (lat - ay)) / (by - ay) + ax) inside = !inside;
  }
  return inside;
}

/** Adds points every ~80 m so short flood polygons are not stepped over. */
export function densify(path: LatLng[]): LatLng[] {
  const out: LatLng[] = [];
  for (let i = 0; i < path.length - 1; i++) {
    const a = path[i]!, b = path[i + 1]!;
    const n = Math.max(1, Math.ceil(km(pt(a), pt(b)) / 0.08));
    for (let s = 0; s < n; s++) out.push([a[0] + ((b[0] - a[0]) * s) / n, a[1] + ((b[1] - a[1]) * s) / n]);
  }
  out.push(path[path.length - 1]!);
  return out;
}

export function floodsOnPath(path: LatLng[], city: City) {
  const dense = densify(path);
  return city.floods.filter((f) => dense.some((p) => inPolygon(p, f.points))).map((f) => f.name);
}

export type Route = { path: LatLng[]; km: number; freeMins: number; source: 'mapbox' | 'straight'; congestion?: string[] };

export const straightRoute = (from: Point, to: Point): Route => {
  const d = km(from, to) * 1.35;
  return { path: [[from.lat, from.lng], [to.lat, to.lng]], km: d, freeMins: (d / 28) * 60, source: 'straight' };
};

/** Traffic, time-of-day and flood adjusted minutes. */
export function etaFor(route: Route, city: City, time: TimeOfDay, monsoon: boolean) {
  const flooded = monsoon ? floodsOnPath(route.path, city) : [];
  // Mapbox times already include traffic. The estimate used before a route loads does not.
  const traffic = route.source === 'mapbox' ? 1 : city.traffic[time];
  const mins = route.freeMins * traffic * (monsoon ? 1.15 : 1) * (flooded.length ? 2.5 : 1) + (flooded.length ? 8 : 0);
  return { mins: Math.max(1, Math.round(mins)), flooded };
}

export function confidence(ageMins: number) {
  if (ageMins <= 5) return 0.98;
  if (ageMins <= 60) return 0.95 - ((ageMins - 5) / 55) * 0.15;
  if (ageMins <= 180) return 0.8 - ((ageMins - 60) / 120) * 0.15;
  return Math.max(0.35, 0.65 - ((ageMins - 180) / 60) * 0.05);
}

export type Ranked = {
  h: Hospital; eligible: boolean; missing: string[]; unverified: boolean; ageMins: number; distKm: number;
  eta: number; flooded: string[]; clinical: number; capacity: number; etaScore: number; conf: number; score: number; icu: number;
};

export function rank(o: {
  city: City; hospitals: Hospital[]; pickup: Point; type: EmergencyType; time: TimeOfDay; monsoon: boolean;
  now: number; routes?: Record<string, Route>;
}): Ranked[] {
  return o.hospitals.map((h) => {
    const ageMins = Math.max(0, Math.round((o.now - h.updatedAt) / 60000));
    const unverified = ageMins > 180;
    // Stale feed: predict from the usual occupancy pattern (simulated) instead of trusting the last number.
    const icu = unverified ? Math.floor(h.icu * (o.time === 'evening' ? 0.6 : 0.8)) : h.icu;
    const seen = { ...h, icu };
    const needs = EMERGENCIES[o.type].needs;
    const missing = needs.filter(([, ok]) => !ok(seen)).map(([name]) => name);
    if (h.status === 'red') missing.push('Space (hospital says it is full)');
    const clinical = Math.round((needs.filter(([, ok]) => ok(seen)).length / needs.length) * 100);
    const capacity = Math.round(
      (Math.min(1, icu / 3) * 0.6 + Math.min(1, h.er / 3) * 0.2 + Math.min(1, h.vent / 3) * 0.2) *
      (h.status === 'green' ? 1 : h.status === 'yellow' ? 0.6 : 0) * 100);
    const { mins, flooded } = etaFor(o.routes?.[h.id] ?? straightRoute(o.pickup, h), o.city, o.time, o.monsoon);
    // Never flattens to zero, so a much longer drive always counts against a hospital.
    const etaScore = Math.round(4500 / (45 + mins));
    const conf = confidence(ageMins);
    const score = Math.round((clinical * 0.4 + capacity * 0.3 + etaScore * 0.3) * conf * 10) / 10;
    return { h, eligible: missing.length === 0, missing, unverified, ageMins, distKm: km(o.pickup, h), eta: mins, flooded, clinical, capacity, etaScore, conf, score, icu };
  }).sort((a, b) => Number(b.eligible) - Number(a.eligible) || b.score - a.score);
}
