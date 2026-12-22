'use client';

import 'leaflet/dist/leaflet.css';
import { divIcon } from 'leaflet';
import { useEffect } from 'react';
import { MapContainer, Marker, Polygon, Polyline, TileLayer, Tooltip, useMap, useMapEvents } from 'react-leaflet';
import { city } from '../../config/cities';
import type { Ranked, Route } from '../../lib/engine';
import { along, progress, set, useNow, type State } from '../../lib/store';
import type { LatLng } from '../../lib/types';

const pin = (label: string, color: string, size = 28) =>
  divIcon({ className: '', iconSize: [size, size], iconAnchor: [size / 2, size / 2], html: `<div class="sp-pin" style="width:${size}px;height:${size}px;background:${color}">${label}</div>` });

function Controls({ fit }: { fit: LatLng[] }) {
  const map = useMap();
  useMapEvents({ click: (e) => set({ pickup: { id: 'custom', name: 'Map point', lat: e.latlng.lat, lng: e.latlng.lng } }) });
  const key = `${fit[0]}|${fit[fit.length - 1]}`;
  useEffect(() => { map.fitBounds(fit, { padding: [50, 50], maxZoom: 14 }); }, [map, key]); // eslint-disable-line react-hooks/exhaustive-deps
  return null;
}

export default function MapPanel({ s, ranked, routes }: { s: State; ranked: Ranked[]; routes: Record<string, Route> }) {
  const now = useNow();
  const d = s.dispatch;
  const best = ranked[0]!;
  const path = d?.route.path ?? routes[best.h.id]?.path ?? [[s.pickup.lat, s.pickup.lng], [best.h.lat, best.h.lng]] as LatLng[];
  const top = new Set(ranked.slice(0, 3).map((r) => r.h.id));

  return (
    <MapContainer center={city.center} zoom={11} className="h-full min-h-[420px] w-full rounded-3xl">
      <TileLayer url="https://tile.openstreetmap.org/{z}/{x}/{y}.png" attribution="&copy; OpenStreetMap contributors" />
      <Controls fit={path} />
      {s.monsoon && city.floods.map((f) => (
        <Polygon key={f.name} positions={f.points} pathOptions={{ color: '#d92d20', fillOpacity: 0.35 }}>
          <Tooltip>{f.name} waterlogging (simulated)</Tooltip>
        </Polygon>
      ))}
      <Polyline positions={path} pathOptions={{ color: d ? '#f26b45' : '#1f0b08', weight: 6, dashArray: d ? undefined : '8 8' }} />
      {ranked.map((r) => (
        <Marker key={r.h.id} position={[r.h.lat, r.h.lng]} icon={pin('H', !r.eligible ? '#ff7a6b' : top.has(r.h.id) ? '#3dac91' : '#ebe2d3', top.has(r.h.id) ? 32 : 24)}>
          <Tooltip>{r.h.name}<br />{r.eligible ? `Ready · ${r.eta} min` : `Missing: ${r.missing.join(', ')}`}</Tooltip>
        </Marker>
      ))}
      <Marker position={[s.pickup.lat, s.pickup.lng]} icon={pin('P', '#63a4bc')}><Tooltip>Pickup: {s.pickup.name}</Tooltip></Marker>
      {d && <Marker position={along(d.route.path, progress(d, now))} icon={pin('🚑', '#f7efe2', 40)} zIndexOffset={1000} />}
    </MapContainer>
  );
}
