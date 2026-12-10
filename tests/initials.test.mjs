import assert from 'node:assert/strict';
import { test } from 'node:test';

import { initialsOf } from '../src/lib/initials.ts';

test('iniciais ignoram parênteses e símbolos', () => {
  assert.equal(initialsOf('Maria (exemplo)'), 'M');
  assert.equal(initialsOf('Maria Souza'), 'MS');
  assert.equal(initialsOf('  joão  da   silva '), 'JS');
  assert.equal(initialsOf('Élida'), 'É');
  assert.equal(initialsOf(''), '?');
  assert.equal(initialsOf(undefined), '?');
});
