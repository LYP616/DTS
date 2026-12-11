const assert = require('node:assert/strict');
const CombatSystem = require('../assets/scripts/game/CombatSystem.js');

const normal = CombatSystem.calculateAttack(12, 1.25, false);
assert.deepEqual(normal, { power: 15, isCritical: false, normalPower: 15 });

const critical = CombatSystem.calculateAttack(12, 1.25, true);
assert.deepEqual(critical, { power: 30, isCritical: true, normalPower: 15 });

const reduced = CombatSystem.resolveDamage(30, 0.1, 0.2);
assert.deepEqual(reduced, { incoming: 30, blocked: 9, damage: 21 });

const fullyBlocked = CombatSystem.resolveDamage(10, 0.8, 0.8);
assert.deepEqual(fullyBlocked, { incoming: 10, blocked: 10, damage: 0 });

assert.deepEqual(CombatSystem.applyDamage(20, 21), { remainingHp: 0, dead: true });
assert.deepEqual(CombatSystem.applyDamage(20, 5), { remainingHp: 15, dead: false });

assert.deepEqual(CombatSystem.projectileAngles(1002), [0, 30, -30]);
assert.deepEqual(CombatSystem.projectileAngles(1005), [0]);

console.log('combat system tests passed');
