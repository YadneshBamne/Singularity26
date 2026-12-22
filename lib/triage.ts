import type { EmergencyType, Triage } from './types.ts';

export const SAMPLES: Record<EmergencyType, string> = {
  stroke: 'Male, 60, slurred speech, right-side weakness, BP 175/105, SpO2 94',
  cardiac: 'Male, 55, severe chest pain and collapsed, BP 90/60, SpO2 89, pulse 130',
  trauma: 'Female, 28, road accident, heavy bleeding, fracture, BP 85/55, SpO2 91',
  obstetric: 'Female, 31, pregnant, labour pain and bleeding, BP 150/95, SpO2 96',
};

// Keyword rules, English + Hindi + Marathi. Order matters: first match wins.
const WORDS: [EmergencyType, RegExp][] = [
  ['obstetric', /pregnan|labou?r|delivery|water broke|गर्भ|प्रसव|गरोदर|प्रसूती/i],
  ['trauma', /accident|bleeding|fracture|trauma|fell from|head injury|दुर्घटना|अपघात|खून बह|रक्तस्त्राव/i],
  ['stroke', /stroke|slurred|weakness|face droop|paraly|लकवा|पक्षाघात|बोलने में|कमजोरी|अशक्तपणा/i],
  ['cardiac', /chest pain|cardiac|heart|collapsed|no pulse|सीने में दर्द|दिल का दौरा|छातीत|हृदयविकार/i],
];

export function parseTriage(text: string, fallback: EmergencyType): Triage {
  const type = WORDS.find(([, re]) => re.test(text))?.[0] ?? fallback;
  const num = (re: RegExp) => { const m = text.match(re); return m ? Number(m[1]) : undefined; };
  const age = num(/(?:male|female|age[d]?|पुरुष|महिला|स्त्री)\D{0,8}(\d{1,3})/i) ?? num(/(\d{1,3})\s*(?:years?|yrs?|साल|वर्ष)/i);
  const sex = /female|woman|महिला|स्त्री/i.test(text) ? 'F' : /\bmale\b|\bman\b|पुरुष/i.test(text) ? 'M' : 'U';
  const bp = text.match(/(\d{2,3})\s*(?:\/|over|by)\s*(\d{2,3})/i);
  const spo2 = num(/(?:spo2|sp o2|saturation|oxygen)\D{0,8}(\d{2,3})/i);
  const sys = bp ? Number(bp[1]) : 120;
  const urgent = type !== 'obstetric' || (spo2 ?? 99) < 92 || sys < 90 || sys >= 160;
  return {
    type, sex, spo2, pulse: num(/pulse\D{0,6}(\d{2,3})/i),
    age: age === undefined ? 'unknown' : `${Math.floor(age / 10) * 10}-${Math.floor(age / 10) * 10 + 9}`,
    bp: bp ? `${bp[1]}/${bp[2]}` : undefined,
    level: urgent ? 'P1' : 'P2',
  };
}

/** One SMS segment, no personal data. */
export const smsPayload = (sid: string, t: Triage, eta: number, lock = 'ICU1') =>
  [`SWP`, `SID:${sid}`, t.type.toUpperCase(), `${t.sex}${t.age}`, `BP${t.bp ?? '-'}`, `SPO2:${t.spo2 ?? '-'}`, `ETA:${eta}M`, `LOCK:${lock}`].join('|').slice(0, 159);
