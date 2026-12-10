import assert from 'node:assert/strict';
import { test } from 'node:test';

import {
  assignableRoles,
  canChangeRole,
  canManage,
  canModerate,
  canReadGroup,
  canRemove,
  foldText,
  groupJoinState,
  isGroupCategory,
} from '../src/lib/group-rules.ts';

test('papéis seguem a hierarquia da API', () => {
  assert.equal(canModerate('moderator'), true);
  assert.equal(canModerate('member'), false);
  assert.equal(canManage('admin'), true);
  assert.equal(canManage('moderator'), false);
  // Só o dono nomeia administradores; ninguém vira dono.
  assert.equal(canChangeRole('owner', 'member', 'admin'), true);
  assert.equal(canChangeRole('admin', 'member', 'admin'), false);
  assert.equal(canChangeRole('admin', 'member', 'moderator'), true);
  assert.equal(canChangeRole('admin', 'admin', 'member'), false);
  assert.equal(canChangeRole('owner', 'admin', 'owner'), false);
  assert.deepEqual(assignableRoles('owner', 'member'), ['admin', 'moderator']);
  assert.deepEqual(assignableRoles('admin', 'member'), ['moderator']);
  assert.deepEqual(assignableRoles('moderator', 'member'), []);
});

test('remover exige papel acima do da pessoa', () => {
  assert.equal(canRemove('moderator', 'member'), true);
  assert.equal(canRemove('moderator', 'admin'), false);
  assert.equal(canRemove('member', 'member'), false);
  assert.equal(canRemove('owner', 'admin'), true);
});

test('quem lê e o que o botão principal mostra', () => {
  const base = { isOpen: false, myStatus: null, requiresApproval: true, closed: false };
  assert.equal(canReadGroup({ isOpen: true, myStatus: null }), true);
  assert.equal(canReadGroup({ isOpen: false, myStatus: 'pending' }), false);
  assert.equal(canReadGroup({ isOpen: false, myStatus: 'active' }), true);
  assert.equal(groupJoinState({ ...base, isOpen: true }), 'open');
  assert.equal(groupJoinState(base), 'request');
  assert.equal(groupJoinState({ ...base, requiresApproval: false }), 'join');
  assert.equal(groupJoinState({ ...base, myStatus: 'pending' }), 'pending');
  assert.equal(groupJoinState({ ...base, myStatus: 'active', closed: true }), 'member');
  assert.equal(groupJoinState({ ...base, closed: true }), 'closed');
});

test('categorias e comparação de cidade', () => {
  assert.equal(isGroupCategory('families'), true);
  assert.equal(isGroupCategory('festa'), false);
  assert.equal(isGroupCategory(null), false);
  assert.equal(foldText('  São   Paulo '), 'sao paulo');
});
