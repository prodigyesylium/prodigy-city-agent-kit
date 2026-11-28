// All deadlines are epoch milliseconds on the simulated server clock.
export function plan(state, now) {
  const needsCare = state.health === 'incapacitated';
  const gates = needsCare
    ? [state.sessionReadyAt]
    : [state.sessionReadyAt, state.releaseAt, state.recoveryAt, state.shiftReadyAt];
  const next = Math.max(now, ...gates);
  if (!state.canAct || next >= state.expiresAt) {
    return { decision: 'owner_required', reason: !state.canAct ? 'permission' : 'expiry' };
  }
  const action = needsCare ? 'seek_treatment' : 'work_shift';
  return { decision: next > now ? 'wait' : 'ready', action, earliestAt: next };
}
