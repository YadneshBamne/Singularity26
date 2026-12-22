import { floodsOnPath, straightRoute, type Route } from './engine.ts';
import type { City, LatLng, Point } from './types.ts';

const cache = new Map<string, Promise<Route>>();

async function osrm(points: Point[]): Promise<Route[]> {
  const coords = points.map((p) => `${p.lng},${p.lat}`).join(';');
  const res = await fetch(`https://router.project-osrm.org/route/v1/driving/${coords}?overview=full&geometries=geojson&alternatives=${points.length === 2}`,
    { signal: AbortSignal.timeout(5000) });
  if (!res.ok) throw new Error(`OSRM ${res.status}`);
  const data = await res.json() as { routes: { distance: number; duration: number; geometry: { coordinates: [number, number][] } }[] };
  return data.routes.map((r) => ({
    path: r.geometry.coordinates.map(([lng, lat]) => [lat, lng] as LatLng),
    km: r.distance / 1000, freeMins: r.duration / 60, source: 'osrm' as const,
  }));
}

/** Street route that avoids flooded polygons when it can; straight-line fallback if OSRM fails or rate-limits. */
export function getRoute(city: City, from: Point, to: Point, monsoon: boolean): Promise<Route> {
  const key = [from.lat, from.lng, to.lat, to.lng, monsoon].join();
  let hit = cache.get(key);
  if (hit) return hit;
  hit = (async () => {
    const routes = await osrm([from, to]);
    if (!monsoon) return routes[0]!;
    const clear = (r: Route) => floodsOnPath(r.path, city).length === 0;
    const direct = routes.find(clear);
    if (direct) return direct;
    // Try passing to one side of the first flooded area.
    const flood = city.floods.find((f) => f.name === floodsOnPath(routes[0]!.path, city)[0])!;
    const lat = flood.points.reduce((s, p) => s + p[0], 0) / flood.points.length;
    const lng = flood.points.reduce((s, p) => s + p[1], 0) / flood.points.length;
    for (const offset of [0.014, -0.014]) {
      const detour = (await osrm([from, { lat, lng: lng + offset }, to]))[0];
      if (detour && clear(detour)) return detour;
    }
    return routes[0]!;
  })().catch(() => { cache.delete(key); return straightRoute(from, to); });
  cache.set(key, hit);
  return hit;
}
