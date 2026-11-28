const initial = {
  canAct: true, health: 'healthy', sessionReadyAt: 0, releaseAt: 0,
  recoveryAt: 0, shiftReadyAt: 0, expiresAt: 900000,
};
export const scenarios = [
  ['ready-worker', initial],
  ['overlapping-deadlines', { ...initial, releaseAt: 120000, shiftReadyAt: 240000 }],
  ['custody-infirmary', { ...initial, health: 'incapacitated', releaseAt: 240000 }],
  ['read-only-session', { ...initial, canAct: false }],
  ['expiry-at-boundary', { ...initial, shiftReadyAt: 240000, expiresAt: 240000 }],
];
