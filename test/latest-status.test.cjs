const { test } = require('node:test');
const assert = require('node:assert/strict');
const { getLatestStatuses } = require('../dist/index.js');
const event = (eventId, shipmentId, status, timestamp) => ({eventId, shipmentId, status, timestamp});
const e1 = event('e1','S1','picked_up',9*60);
const e2 = event('e2','S1','in_transit',11*60);
const e3 = event('e3','S2','picked_up',10*60);
const e4 = event('e4','S1','delivered',15*60);
const expected = {S1:'delivered',S2:'picked_up'};
test('provided example including a duplicate', () => assert.deepEqual(getLatestStatuses([e1,e2,e2,e3,e4]),expected));
test('out of order events', () => assert.deepEqual(getLatestStatuses([e4,e3,e2,e1,e2]),expected));
test('empty input', () => assert.deepEqual(getLatestStatuses([]),{}));
test('single shipment', () => assert.deepEqual(getLatestStatuses([e1]),{S1:'picked_up'}));
test('equal timestamp tie-break is deterministic', () => {
  const a = event('a','S1','picked_up',10);
  const b = event('b','S1','in_transit',10);
  assert.deepEqual(getLatestStatuses([a,b]),{S1:'in_transit'});
  assert.deepEqual(getLatestStatuses([b,a]),{S1:'in_transit'});
});
test('large input', () => {
  const events = Array.from({length:100000},(_,i)=>event(`e${i}`,'S1',String(i),i));
  assert.deepEqual(getLatestStatuses(events.reverse()),{S1:'99999'});
});
