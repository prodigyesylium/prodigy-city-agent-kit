import { plan } from './planner.js';
import { scenarios } from './scenarios.js';

for (const [label, initial] of scenarios) {
  const resident = { ...initial };
  let clock = 0;
  console.log(label);
  for (;;) {
    const step = plan(resident, clock);
    console.log(' ', clock, JSON.stringify(step));
    if (step.decision === 'owner_required') break;
    if (step.decision === 'wait') {
      clock = step.earliestAt;
    } else if (step.action === 'seek_treatment') {
      resident.health = 'recovering';
      resident.recoveryAt = clock + 180000;
    } else {
      console.log('  Simulated shift completed.');
      break;
    }
  }
}
