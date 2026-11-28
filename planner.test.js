import test from 'node:test';
import assert from 'node:assert/strict';
import { plan } from './planner.js';
import { scenarios } from './scenarios.js';

const expected = [
  {decision:'ready', action:'work_shift', earliestAt:0},
  {decision:'wait', action:'work_shift', earliestAt:240000},
  {decision:'ready', action:'seek_treatment', earliestAt:0},
  {decision:'owner_required', reason:'permission'},
  {decision:'owner_required', reason:'expiry'},
];
for (const [index, [name, resident]] of scenarios.entries()) {
  test(name, () => assert.deepEqual(plan(resident, 0), expected[index]));
}
test('replan after a deadline if the city changed', () => {
  const updated = {...scenarios[1][1], recoveryAt:300000};
  assert.equal(plan(updated,240000).decision,'wait');
  assert.equal(plan(updated,300000).decision,'ready');
});
