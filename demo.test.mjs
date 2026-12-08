import assert from 'node:assert/strict';
import { test } from 'node:test';
import { acknowledgeFixture, answerSample, reportSample, reviewFixture } from './app/demo-logic.mjs';

test('synthetic evidence retains original source lines and can be acknowledged', () => {
  for (const id of ['SYN-001', 'SYN-002']) {
    const packet = reviewFixture(id);
    assert.equal(packet.status, 'pending_review');
    assert.deepEqual(packet.evidence.map(item => item.line), [1, 2, 3]);
    assert.equal(acknowledgeFixture(packet).status, 'review_acknowledged');
  }
  assert.equal(reviewFixture('unknown').status, 'invalid_request');
});

test('support answers with a source and escalates account and safety questions', () => {
  assert.deepEqual(answerSample('What is the return policy?').sourceIds, ['KB-01']);
  assert.equal(answerSample('Can you track order TEST-012?').reason, 'account');
  assert.equal(answerSample('The gel caused a rash. Can I return it?').reason, 'safety');
});

test('report uses original integer KPIs, inclusive dates, and offline summary', () => {
  const report = reportSample('2026-12-01', '2026-12-07');
  assert.equal(report.metrics.netMinor, 219900);
  assert.equal(report.summaryMode, 'offline');
  assert.equal(reportSample('2026-12-08', '2026-12-08').metrics.orderCount, 1);
  assert.equal(reportSample('2026-12-09', '2026-12-09').metrics.orderCount, 0);
  assert.equal(reportSample('2026-12-08', '2026-12-01').status, 400);
});
