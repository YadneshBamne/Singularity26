export type LatLng = [number, number];
export type Point = { lat: number; lng: number };
export type EmergencyType = 'stroke' | 'cardiac' | 'trauma' | 'obstetric';
export type TimeOfDay = 'off' | 'morning' | 'evening';
export type Status = 'green' | 'yellow' | 'red';

export type Hospital = Point & {
  id: string; name: string; short: string; sector: 'BMC' | 'Private';
  icu: number; er: number; vent: number;
  ct: boolean; cathlab: boolean; ot: boolean; blood: boolean; nicu: boolean;
  cardio: boolean; neuro: boolean; trauma: boolean; obgyn: boolean;
  status: Status; tier: 1 | 2 | 3;
  /** ms timestamp. In the city config it is minus the age in minutes and is converted when the store starts. */
  updatedAt: number;
};

export type City = {
  id: string; name: string; center: LatLng; hospitals: Hospital[];
  pickups: (Point & { id: string; name: string })[];
  floods: { name: string; points: LatLng[] }[];
  corridors: { name: string; points: LatLng[] }[];
  traffic: Record<TimeOfDay, number>;
};

export type Triage = {
  type: EmergencyType; level: 'P1' | 'P2'; age: string; sex: string;
  bp?: string; spo2?: number; pulse?: number;
};
