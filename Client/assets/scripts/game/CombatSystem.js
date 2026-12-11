/**
 * Pure combat rules shared by Player and Enemy.
 *
 * Keep this module free of Cocos APIs so the rules can be tested without
 * booting the engine and reused by server-side simulations later.
 */
function finiteNumber(value, fallback) {
    return Number.isFinite(value) ? value : fallback
}

function calculateAttack(basePower, damageScale, isCritical) {
    var safePower = Math.max(0, finiteNumber(basePower, 0))
    var safeScale = Math.max(0, finiteNumber(damageScale, 0))
    var normalPower = Math.ceil(safePower * safeScale)

    return {
        power: isCritical ? normalPower * 2 : normalPower,
        isCritical: !!isCritical,
        normalPower: normalPower
    }
}

function resolveDamage(incomingPower, defenseRate, equipmentDefenseRate) {
    var incoming = Math.max(0, Math.ceil(finiteNumber(incomingPower, 0)))
    var skinDefense = Math.max(0, finiteNumber(defenseRate, 0))
    var equipmentDefense = Math.max(0, finiteNumber(equipmentDefenseRate, 0))
    var blocked = Math.ceil(incoming * skinDefense) + Math.ceil(incoming * equipmentDefense)
    var damage = Math.max(0, incoming - blocked)

    return {
        incoming: incoming,
        blocked: Math.min(incoming, blocked),
        damage: damage
    }
}

function applyDamage(currentHp, damage) {
    var hp = Math.max(0, finiteNumber(currentHp, 0))
    var safeDamage = Math.max(0, finiteNumber(damage, 0))
    var remainingHp = Math.max(0, hp - safeDamage)

    return {
        remainingHp: remainingHp,
        dead: remainingHp <= 0
    }
}

function projectileAngles(weaponId) {
    return weaponId === 1002 ? [0, 30, -30] : [0]
}

module.exports = {
    calculateAttack: calculateAttack,
    resolveDamage: resolveDamage,
    applyDamage: applyDamage,
    projectileAngles: projectileAngles
}
