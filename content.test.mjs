import assert from 'node:assert/strict';
import { test } from 'node:test';
import { projects, publicLink } from './app/content.mjs';

test('three demos have unique route and configuration keys', () => {
  assert.equal(projects.length, 3);
  assert.equal(new Set(projects.map(project => project.slug)).size, projects.length);
  assert.equal(new Set(projects.map(project => project.envKey)).size, projects.length);
  assert.ok(projects.every(project => project.steps.length === 3 && project.boundary));
});

test('only configured HTTPS profile or repository links are shown', () => {
  const allowed = ['github.com'];
  for (const value of ['', 'https://github.com/', 'https://github.com.evil.invalid/demo', 'javascript:alert(1)', 'https://account@github.com/demo']) {
    assert.equal(publicLink(value, allowed), null);
  }
  assert.equal(publicLink('https://github.com/example/repo', allowed), 'https://github.com/example/repo');
});
