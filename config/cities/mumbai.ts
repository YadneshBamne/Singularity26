// Everything city-specific lives here. lib/engine.ts has no Mumbai knowledge.
// Hospital names and locations are real. Beds, specialists, equipment, status and feed age are SIMULATED.
import type { City, Hospital } from '../../lib/types.ts';

type Row = [id: string, name: string, short: string, sector: 'BMC' | 'Private', lat: number, lng: number,
  icu: number, er: number, vent: number, has: string, specialists: string, tier: 1 | 2 | 3, age: number];

// has: C=CT  L=cath lab  O=OT  B=blood bank  N=NICU     specialists: c=cardio  n=neuro  t=trauma  o=OB-GYN
const rows: Row[] = [
  ['kem', 'KEM Hospital', 'KEM (Parel)', 'BMC', 19.0027, 72.8422, 3, 6, 4, 'CLOBN', 'cnto', 2, 35],
  ['sion', 'Sion Hospital (LTMGH)', 'Sion LTMGH', 'BMC', 19.0364, 72.8599, 2, 5, 3, 'CLOBN', 'nto', 2, 25],
  ['nair', 'BYL Nair Hospital', 'Nair', 'BMC', 18.9746, 72.8225, 2, 4, 2, 'CLOBN', 'cto', 3, 260],
  ['lilavati', 'Lilavati Hospital', 'Lilavati', 'Private', 19.051, 72.8293, 4, 3, 5, 'CLOBN', 'cnto', 1, 3],
  ['kokilaben', 'Kokilaben Hospital', 'Kokilaben', 'Private', 19.1313, 72.825, 5, 4, 6, 'CLOBN', 'cnto', 1, 2],
  ['criticare', 'CritiCare Asia Hospital', 'CritiCare Kurla', 'Private', 19.0728, 72.8826, 0, 2, 1, 'COB', 'ct', 2, 40],
  ['fortis', 'Fortis Hospital Mulund', 'Fortis Mulund', 'Private', 19.162, 72.942, 3, 4, 3, 'CLOB', 'cnt', 1, 4],
  ['hiranandani', 'Hiranandani Hospital Powai', 'Hiranandani', 'Private', 19.1205, 72.9165, 3, 3, 3, 'CLOBN', 'cnto', 1, 2],
  ['jupiter', 'Jupiter Hospital Thane', 'Jupiter Thane', 'Private', 19.2094, 72.9718, 4, 5, 4, 'CLOBN', 'cnto', 2, 18],
  ['apollo', 'Apollo Hospital Navi Mumbai', 'Apollo Navi Mumbai', 'Private', 19.0218, 73.0297, 5, 4, 5, 'CLOBN', 'cnto', 1, 3],
];

const hospitals: Hospital[] = rows.map(([id, name, short, sector, lat, lng, icu, er, vent, has, sp, tier, age]) => ({
  id, name, short, sector, lat, lng, icu, er, vent, tier, updatedAt: -age, status: 'green',
  ct: has.includes('C'), cathlab: has.includes('L'), ot: has.includes('O'), blood: has.includes('B'), nicu: has.includes('N'),
  cardio: sp.includes('c'), neuro: sp.includes('n'), trauma: sp.includes('t'), obgyn: sp.includes('o'),
}));

const mumbai: City = {
  id: 'mumbai',
  name: 'Mumbai',
  center: [19.08, 72.89],
  hospitals,
  pickups: [
    { id: 'kurla', name: 'Kurla (LBS Marg)', lat: 19.0845, lng: 72.8862 },
    { id: 'andheri', name: 'Andheri (JVLR)', lat: 19.1225, lng: 72.8645 },
    { id: 'dadar', name: 'Dadar TT', lat: 19.0183, lng: 72.848 },
    { id: 'sion-panvel', name: 'Sion-Panvel corridor', lat: 19.044, lng: 72.93 },
    { id: 'thane', name: 'Thane West', lat: 19.197, lng: 72.963 },
  ],
  // Simulated waterlogging polygons: [lat, lng]
  floods: [
    { name: 'Hindmata', points: [[19.0115, 72.838], [19.0115, 72.8445], [19.0062, 72.8445], [19.0062, 72.838]] },
    { name: 'Kurla (LBS Marg)', points: [[19.081, 72.877], [19.081, 72.8885], [19.0755, 72.8885], [19.0755, 72.877]] },
    { name: 'Sion', points: [[19.05, 72.859], [19.05, 72.867], [19.0445, 72.867], [19.0445, 72.859]] },
    { name: 'Milan Subway', points: [[19.096, 72.839], [19.096, 72.845], [19.091, 72.845], [19.091, 72.839]] },
  ],
  // Rough corridor lines used for peak-hour penalties
  corridors: [
    { name: 'WEH', points: [[19.055, 72.842], [19.1, 72.853], [19.15, 72.857], [19.2, 72.861]] },
    { name: 'EEH', points: [[19.042, 72.872], [19.08, 72.905], [19.13, 72.935], [19.19, 72.965]] },
    { name: 'LBS Marg', points: [[19.047, 72.864], [19.07, 72.88], [19.1, 72.915], [19.17, 72.945]] },
    { name: 'JVLR', points: [[19.135, 72.855], [19.12, 72.89], [19.125, 72.93]] },
    { name: 'Sion-Panvel', points: [[19.043, 72.865], [19.045, 72.92], [19.045, 72.98], [19.035, 73.03]] },
  ],
  traffic: { off: 1, morning: 1.45, evening: 1.7 },
};

export default mumbai;
