import mumbai from './mumbai.ts';

export const city = mumbai;
// To add a city: create pune.ts with the same shape and list it here. The engine does not change.
export const cityOptions = [
  { id: 'mumbai', label: 'Mumbai [Active]', ready: true },
  { id: 'pune', label: 'Pune [Config-Ready]', ready: false },
  { id: 'bengaluru', label: 'Bengaluru [Config-Ready]', ready: false },
];
