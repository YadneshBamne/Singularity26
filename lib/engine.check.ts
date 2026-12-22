import assert from 'node:assert';
import city from '../config/cities/mumbai.ts';
import { confidence, floodsOnPath, rank } from './engine.ts';
import { parseTriage, smsPayload, SAMPLES } from './triage.ts';

const now = Date.now();
const hospitals = city.hospitals.map((h) => ({ ...h, updatedAt: now + h.updatedAt * 60000 }));
const r = rank({ city, hospitals, pickup: city.pickups[0]!, type: 'stroke', time: 'evening', monsoon: true, now });
const nearest = [...r].sort((a, b) => a.distKm - b.distKm)[0]!;

assert.equal(nearest.h.id, 'criticare');
assert.equal(nearest.eligible, false);
assert.ok(r.slice(0, 3).every((x) => x.eligible && x.h.neuro && x.h.ct));
assert.ok(confidence(2) > confidence(40) && confidence(40) > confidence(300));
assert.deepEqual(floodsOnPath([[19.085, 72.883], [19.072, 72.883]], city), ['Kurla (LBS Marg)']);

// The demo must not send a stroke across the city when a ready hospital is much closer.
assert.equal(r[0]!.h.id, 'hiranandani');

const t = parseTriage(SAMPLES.stroke, 'cardiac');
assert.deepEqual([t.type, t.age, t.sex, t.bp, t.spo2], ['stroke', '60-69', 'M', '175/105', 94]);
assert.ok(smsPayload('9482', t, 12).length < 160);
console.log('ok:', r.slice(0, 3).map((x) => `${x.h.short} ${x.score} ${x.eta}m`).join(' | '));
