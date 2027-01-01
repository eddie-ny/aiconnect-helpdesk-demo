// Checks that the knowledge base search finds the right article for common ways people describe a problem.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { searchArticles, getArticle, tools } from './kb.js';

test('a lockout question finds the lockout article first', () => {
  assert.equal(searchArticles('my account is locked after too many attempts')[0].id, 'account-locked');
});

test('a new phone question finds the MFA article', () => {
  assert.ok(searchArticles('new phone, my authenticator code is gone').some((hit) => hit.id === 'mfa-setup'));
});

test('an unrelated question finds nothing', () => {
  assert.deepEqual(searchArticles('book a meeting room'), []);
});

test('get_article returns the steps, and an unknown id is a tool error', async () => {
  assert.ok(getArticle('vpn').steps.length > 0);
  await assert.rejects(tools.callTool('get_article', { id: 'nope' }), /No article/);
});
