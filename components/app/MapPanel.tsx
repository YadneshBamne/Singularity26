'use client';

import 'mapbox-gl/dist/mapbox-gl.css';
import mapboxgl, { type GeoJSONSource, type Map as MapboxMap } from 'mapbox-gl';
import type * as GeoJSON from 'geojson';
import { useEffect, useRef, useState } from 'react';
import { city } from '../../config/cities';
import type { Ranked, Route } from '../../lib/engine';
import { along, progress, set, type State } from '../../lib/store';
import type { LatLng } from '../../lib/types';

mapboxgl.accessToken = process.env.NEXT_PUBLIC_MAPBOX_TOKEN ?? '';

const TRAFFIC: Record<string, string> = { low: '#2e9e6b', moderate: '#f2a007', heavy: '#e5484d', severe: '#8e1b1b' };
const ll = ([lat, lng]: LatLng): [number, number] => [lng, lat];
const collection = (features: GeoJSON.Feature[]): GeoJSON.FeatureCollection => ({ type: 'FeatureCollection', features });
const line = (path: LatLng[], color: string): GeoJSON.Feature => ({ type: 'Feature', properties: { color }, geometry: { type: 'LineString', coordinates: path.map(ll) } });

/** One line per stretch of equal traffic, sharing end points so there are no gaps. */
function routeFeatures(route: Route) {
  const color = (i: number) => ({ moderate: TRAFFIC.moderate!, heavy: TRAFFIC.heavy!, severe: TRAFFIC.severe! }[route.congestion?.[i] ?? ''] ?? '#2563eb');
  const out: GeoJSON.Feature[] = [];
  let start = 0;
  for (let i = 1; i < route.path.length; i++) {
    if (i === route.path.length - 1 || color(i) !== color(start)) {
      out.push(line(route.path.slice(start, i + 1), color(start)));
      start = i;
    }
  }
  return out;
}

function pin(className: string, html: string, label: string) {
  const el = document.createElement('div');
  el.className = className;
  el.innerHTML = html;
  el.setAttribute('aria-label', label);
  return el;
}

export default function MapPanel({ s, ranked, routes, selected, onSelect }: { s: State; ranked: Ranked[]; routes: Record<string, Route>; selected?: string; onSelect: (id: string) => void }) {
  const box = useRef<HTMLDivElement>(null);
  const [map, setMap] = useState<MapboxMap | null>(null);
  const [traffic, setTraffic] = useState(true);
  const [follow, setFollow] = useState(false);
  const d = s.dispatch;
  const pick = ranked.find((r) => r.h.id === selected) ?? ranked[0]!;
  const route = d?.route ?? routes[pick.h.id];
  const latest = useRef({ d, follow });
  latest.current = { d, follow };

  useEffect(() => {
    const m = new mapboxgl.Map({ container: box.current!, style: 'mapbox://styles/mapbox/standard', center: ll(city.center), zoom: 11, pitch: 50, antialias: true });
    m.addControl(new mapboxgl.NavigationControl({ visualizePitch: true }), 'top-right');
    m.on('click', (e) => { if (!latest.current.d) set({ pickup: { id: 'custom', name: 'Point on map', lat: e.lngLat.lat, lng: e.lngLat.lng } }); });
    m.on('load', () => {
      m.addSource('traffic', { type: 'vector', url: 'mapbox://mapbox.mapbox-traffic-v1' });
      m.addLayer({ id: 'traffic', type: 'line', source: 'traffic', 'source-layer': 'traffic', slot: 'middle', minzoom: 10,
        paint: { 'line-width': ['interpolate', ['linear'], ['zoom'], 10, 1, 16, 4], 'line-emissive-strength': 1, 'line-opacity': 0.8,
          'line-color': ['match', ['get', 'congestion'], 'low', TRAFFIC.low!, 'moderate', TRAFFIC.moderate!, 'heavy', TRAFFIC.heavy!, 'severe', TRAFFIC.severe!, 'rgba(0,0,0,0)'] } });
      m.addSource('floods', { type: 'geojson', data: collection([]) });
      m.addLayer({ id: 'floods', type: 'fill', source: 'floods', slot: 'middle', paint: { 'fill-color': '#1d6fd8', 'fill-opacity': 0.45, 'fill-emissive-strength': 1 } });
      m.addLayer({ id: 'flood-edge', type: 'line', source: 'floods', slot: 'middle', paint: { 'line-color': '#0b3d91', 'line-width': 2, 'line-emissive-strength': 1 } });
      m.addSource('route', { type: 'geojson', data: collection([]) });
      m.addSource('walk', { type: 'geojson', data: collection([]) });
      m.addLayer({ id: 'walk', type: 'line', source: 'walk', slot: 'middle', paint: { 'line-color': '#1f0b08', 'line-width': 3, 'line-dasharray': [1, 1.5], 'line-emissive-strength': 1 } });
      m.addLayer({ id: 'route-edge', type: 'line', source: 'route', slot: 'middle', layout: { 'line-cap': 'round', 'line-join': 'round' }, paint: { 'line-color': '#ffffff', 'line-width': 11, 'line-emissive-strength': 1 } });
      m.addLayer({ id: 'route', type: 'line', source: 'route', slot: 'middle', layout: { 'line-cap': 'round', 'line-join': 'round' }, paint: { 'line-color': ['get', 'color'], 'line-width': 7, 'line-emissive-strength': 1 } });
      setMap(m);
    });
    const resize = new ResizeObserver(() => m.resize());
    resize.observe(box.current!);
    return () => { resize.disconnect(); m.remove(); };
  }, []);

  useEffect(() => { if (map?.style) map.setLayoutProperty('traffic', 'visibility', traffic ? 'visible' : 'none'); }, [map, traffic]);

  useEffect(() => {
    if (map?.style) (map.getSource('floods') as GeoJSONSource).setData(collection(!s.monsoon ? [] : city.floods.map((f) => (
      { type: 'Feature', properties: {}, geometry: { type: 'Polygon', coordinates: [[...f.points, f.points[0]!].map(ll)] } }))));
  }, [map, s.monsoon]);

  // Flood names, pickup and hospitals
  const marks = ranked.map((r) => `${r.h.id}:${r.eligible}:${r.eta}:${r.h.id === (d?.hospitalId ?? pick.h.id)}`).join();
  useEffect(() => {
    if (!map?.style) return;
    const top = new Set(ranked.slice(0, 3).map((r) => r.h.id));
    const made = ranked.map((r) => {
      const chosen = r.h.id === (d?.hospitalId ?? pick.h.id);
      const el = pin(`sp-hosp ${chosen ? 'is-chosen' : !r.eligible ? 'is-no' : top.has(r.h.id) ? 'is-yes' : ''}`,
        chosen ? `<b>H</b> ${r.h.short}` : '<b>H</b>', r.h.name);
      el.title = `${r.h.name}: ${r.eligible ? `${r.eta} min` : 'cannot treat this now'}`;
      if (!d) el.onclick = (e) => { e.stopPropagation(); onSelect(r.h.id); };
      return new mapboxgl.Marker({ element: el, anchor: 'bottom' }).setLngLat([r.h.lng, r.h.lat]).addTo(map);
    });
    const patient = new mapboxgl.Marker({ element: pin('sp-patient', 'Patient', 'Patient location'), anchor: 'bottom', draggable: !d })
      .setLngLat([(d?.from ?? s.pickup).lng, (d?.from ?? s.pickup).lat]).addTo(map);
    patient.on('dragend', () => { const p = patient.getLngLat(); set({ pickup: { id: 'custom', name: 'Point on map', lat: p.lat, lng: p.lng } }); });
    made.push(patient);
    if (s.monsoon) city.floods.forEach((f) => made.push(new mapboxgl.Marker({ element: pin('sp-flood', `Flooded: ${f.name}`, f.name) })
      .setLngLat(ll(f.points[0]!)).addTo(map)));
    return () => made.forEach((x) => x.remove());
  }, [map, marks, s.pickup, s.monsoon, d?.from]); // eslint-disable-line react-hooks/exhaustive-deps

  // Route line, the short gap from door to road, and framing
  const routeKey = route ? `${route.path.length}:${route.path[0]}:${route.path[route.path.length - 1]}:${route.freeMins}` : '';
  useEffect(() => {
    if (!map?.style) return;
    const target = d ? s.hospitals.find((h) => h.id === d.hospitalId)! : pick.h;
    const from = d?.from ?? s.pickup;
    (map.getSource('route') as GeoJSONSource).setData(collection(route ? routeFeatures(route) : []));
    (map.getSource('walk') as GeoJSONSource).setData(collection(!route ? [] : [
      line([[from.lat, from.lng], route.path[0]!], ''), line([route.path[route.path.length - 1]!, [target.lat, target.lng]], '')]));
    const bounds = new mapboxgl.LngLatBounds([from.lng, from.lat], [from.lng, from.lat]).extend([target.lng, target.lat]);
    route?.path.forEach((p) => bounds.extend(ll(p)));
    if (!latest.current.follow) map.fitBounds(bounds, { padding: { top: 90, bottom: 60, left: 60, right: 60 }, pitch: 45, maxZoom: 15.5, duration: 900 });
  }, [map, routeKey, follow]); // eslint-disable-line react-hooks/exhaustive-deps

  // Ambulance moves every frame along the road line
  const trip = d ? `${d.startedAt}` : '';
  useEffect(() => {
    if (!map?.style || !latest.current.d) return;
    const marker = new mapboxgl.Marker({ element: pin('sp-amb', '🚑', 'Ambulance') }).setLngLat(ll(latest.current.d.route.path[0]!)).addTo(map);
    let frame = 0, lastCamera = 0;
    const tick = (t: number) => {
      const now = latest.current.d;
      if (now) {
        const at = ll(along(now.route.path, progress(now, Date.now())));
        marker.setLngLat(at);
        if (latest.current.follow && t - lastCamera > 1000) { lastCamera = t; map.easeTo({ center: at, zoom: 16, pitch: 65, duration: 1000, easing: (x) => x }); }
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(frame); marker.remove(); };
  }, [map, trip]);

  return (
    <div className="relative h-full w-full">
      <div ref={box} className="h-full w-full" />
      {!mapboxgl.accessToken && <p className="absolute inset-0 grid place-items-center bg-surface p-6 text-center">The map needs a Mapbox token in .env.local.</p>}
      <div className="absolute top-3 left-3 flex flex-wrap gap-2 pr-14">
        <button type="button" aria-pressed={traffic} onClick={() => setTraffic(!traffic)} className={`min-h-10 rounded-full px-4 font-medium shadow ${traffic ? 'bg-primary text-neutral' : 'bg-neutral text-primary'}`}>Live traffic now</button>
        {d && <button type="button" aria-pressed={follow} onClick={() => setFollow(!follow)} className={`min-h-10 rounded-full px-4 font-medium shadow ${follow ? 'bg-primary text-neutral' : 'bg-neutral text-primary'}`}>Follow ambulance in 3D</button>}
      </div>
      {traffic && (
        <ul className="absolute bottom-9 left-3 flex gap-3 rounded-full bg-neutral px-4 py-2 text-xs shadow" aria-label="Map colours">
          <li className="flex items-center gap-1"><span className="inline-block h-1.5 w-4 rounded-full bg-[#2563eb]" />Your route</li>
          {[['Clear', TRAFFIC.low], ['Slow', TRAFFIC.moderate], ['Heavy', TRAFFIC.heavy], ['Jam', TRAFFIC.severe]].map(([label, colour]) => (
            <li key={label} className="flex items-center gap-1"><span className="inline-block h-1.5 w-4 rounded-full" style={{ background: colour }} />{label}</li>
          ))}
        </ul>
      )}
    </div>
  );
}
