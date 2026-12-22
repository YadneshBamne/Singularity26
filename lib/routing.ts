import { densify, floodsOnPath, inPolygon, straightRoute, type Route } from './engine.ts';
import type { City, LatLng, Point, TimeOfDay } from './types.ts';

const TOKEN = process.env.NEXT_PUBLIC_MAPBOX_TOKEN;
const cache = new Map<string, Promise<Route>>();

type ApiRoute = { duration: number; distance: number; geometry: { coordinates: [number, number][] }; legs: { annotation?: { congestion?: string[] } }[] };

/** Next occurrence of the chosen rush hour, so Mapbox predicts traffic for that time. */
function departAt(time: TimeOfDay) {
  if (time === 'off') return '';
  const d = new Date();
  d.setHours(time === 'morning' ? 9 : 18, time === 'morning' ? 0 : 30, 0, 0);
  if (d.getTime() < Date.now()) d.setDate(d.getDate() + 1);
  const two = (n: number) => String(n).padStart(2, '0');
  return `&depart_at=${d.getFullYear()}-${two(d.getMonth() + 1)}-${two(d.getDate())}T${two(d.getHours())}:${two(d.getMinutes())}`;
}

async function directions(points: Point[], time: TimeOfDay, exclude: LatLng[] = []): Promise<Route[]> {
  const coords = points.map((p) => `${p.lng},${p.lat}`).join(';');
  let url = `https://api.mapbox.com/directions/v5/mapbox/driving-traffic/${coords}?geometries=geojson&overview=full&annotations=congestion&access_token=${TOKEN}${departAt(time)}`;
  url += points.length === 2 ? '&alternatives=true' : `&waypoints=0;${points.length - 1}`; // middle points are pass-through
  if (exclude.length) url += `&exclude=${exclude.map(([lat, lng]) => `point(${lng.toFixed(5)} ${lat.toFixed(5)})`).join(',')}`;
  const res = await fetch(url, { signal: AbortSignal.timeout(8000) });
  if (!res.ok) throw new Error(`Directions ${res.status}`);
  const data = await res.json() as { routes?: ApiRoute[] };
  return (data.routes ?? []).map((r) => ({
    path: r.geometry.coordinates.map(([lng, lat]) => [lat, lng] as LatLng),
    km: r.distance / 1000, freeMins: r.duration / 60, source: 'mapbox' as const,
    congestion: r.legs.flatMap((l) => l.annotation?.congestion ?? []),
  }));
}

/** Road points where this path is under water: first, middle and last of the wet stretch. */
function wetPoints(path: LatLng[], city: City): LatLng[] {
  const wet = densify(path).filter((p) => city.floods.some((f) => inPolygon(p, f.points)));
  return wet.length ? [wet[0]!, wet[Math.floor(wet.length / 2)]!, wet[wet.length - 1]!] : [];
}

async function findRoute(city: City, from: Point, to: Point, monsoon: boolean, time: TimeOfDay): Promise<Route> {
  const routes = await directions([from, to], time);
  if (!routes[0]) throw new Error('No road route');
  if (!monsoon) return routes[0];
  const dry = (list: Route[]) => list.filter((r) => floodsOnPath(r.path, city).length === 0).sort((a, b) => a.freeMins - b.freeMins)[0];
  const direct = dry(routes);
  if (direct) return direct;

  // 1. Ask Mapbox to keep off the flooded road points, adding more as it tries other wet roads.
  const exclude: LatLng[] = [];
  let tried = routes;
  for (let i = 0; i < 8 && tried[0]; i++) {
    exclude.push(...wetPoints(tried[0].path, city));
    tried = await directions([from, to], time, exclude.slice(-45)).catch(() => []);
    const clear = dry(tried);
    if (clear) return clear;
  }
  // 2. Pass to one side: of the first flooded area, or of the whole trip.
  const name = floodsOnPath(routes[0].path, city)[0];
  const flood = city.floods.find((f) => f.name === name)!;
  const lat = flood.points.reduce((s, p) => s + p[0], 0) / flood.points.length;
  const lng = flood.points.reduce((s, p) => s + p[1], 0) / flood.points.length;
  const mid = { lat: (from.lat + to.lat) / 2, lng: (from.lng + to.lng) / 2 };
  const vias = [
    ...[0.012, -0.012, 0.025, -0.025].map((d) => ({ lat, lng: lng + d })),
    ...[0.012, -0.012].map((d) => ({ lat: lat + d, lng })),
    ...[0.03, -0.03, 0.05, -0.05].map((d) => ({ lat: mid.lat, lng: mid.lng + d })),
  ];
  const detours = await Promise.all(vias.map((via) => directions([from, via, to], time).catch(() => [] as Route[])));
  // If nothing is dry, the caller sees the flood name and warns the crew.
  return dry(detours.flat()) ?? routes[0];
}

/** Road route with traffic that keeps off flooded streets. Falls back to a marked estimate if Mapbox is unreachable. */
export function getRoute(city: City, from: Point, to: Point, monsoon: boolean, time: TimeOfDay): Promise<Route> {
  const key = [from.lat, from.lng, to.lat, to.lng, monsoon, time].join();
  let hit = cache.get(key);
  if (!hit) {
    hit = findRoute(city, from, to, monsoon, time).catch(() => { cache.delete(key); return straightRoute(from, to); });
    cache.set(key, hit);
  }
  return hit;
}
