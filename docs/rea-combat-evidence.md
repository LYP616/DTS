# DTS 战斗功能：REA 证据与实现映射

## 分析边界

- 交付物：`apk-output/Pixel Dash.apk`
- APK SHA-256：`99388a5db8e307fccb7d9b66bfab8d1a44d4fc0a257421bb4f217ca1399d3c4e`
- APK 清单证据：`ev_84c97b598f243b96261a4e1c14ea7f8e53e0717352a817205707cc3e79b8107a`
- APK 完整解包证据：`ev_bd72fc41e7f96f448aaa8d213b269f09dc95814dbad43ff1b8a15577fa07a718`
- 已发布 Cocos 主脚本静态分析证据：`ev_74405d55ca73545acba15471a440947a5c6a0be02071f0c618a856784f5f169e`

REA 对 APK 的 1,029 个 ZIP 条目完成了清单覆盖，未发现容器完整性冲突。Cocos 主脚本
`assets/assets/main/index.4e67c.js` 被作为静态文本分析；没有执行 APK，也没有把静态关系描述成运行时观测。

JADX 类级分析未执行，因为本机没有配置调用者提供的 `jadx-headless-mcp 0.7.1` JAR。
这不妨碍 Cocos JavaScript 战斗逻辑取证，但 Java/Kotlin 壳层与 JNI 动态行为仍属于未知范围。

## 交付脚本中的观察

在 APK 的主脚本中观察到以下链条：

1. `Enemy.update` 以 `_aimInterval` 周期寻找最近角色，并在 `_shootTimer` 到期时调用 `shoot`。
2. `Player.shoot` 与 `Enemy.shoot` 都按 `ceil(weapon.power * (damageScale + equipmentDamage))` 生成基础伤害；暴击时翻倍。
3. 武器 `1002` 一次生成三枚子弹，方向为 `0° / +30° / -30°`；其他武器生成一枚子弹。
4. `Bullet` 使用武器的 `speed`、`range` 与碰撞体；`1005/1105` 在终点或碰撞时扩大碰撞范围，形成爆炸命中。
5. 角色碰到子弹后先排除同阵营，再把子弹携带的伤害、射手标签、射手名和暴击标记交给 `beDamage`。
6. `beDamage` 将皮肤防御和装备防御分别向上取整后从入射伤害中扣除；生命归零时进入死亡、击杀计数和播报流程。

这些是已发布脚本的静态观察，不等同于设备上的动态执行轨迹。

## 项目实现映射

- `Client/assets/scripts/game/CombatSystem.js`：集中攻击、减伤、生命和弹道规则。
- `Client/assets/scripts/game/Bullet.js`：保留射程/爆炸行为，并按目标记录命中，防止一个碰撞体对同一角色重复结算。
- `Client/assets/scripts/game/Player.js`：玩家发射、暴击与受伤接入统一规则。
- `Client/assets/scripts/game/Enemy.js`：AI 发射、暴击与受伤接入统一规则。
- `Client/assets/scripts/manager/DataManager.js`：玩家生命扣减接入统一生命结算。
- `Client/tools/test-combat-system.cjs`：纯规则回归测试，不需要启动 Cocos Creator。

## 设计差异

原交付脚本可能在防御总额超过入射伤害时产生负伤害；新实现把最终伤害钳制到零。
原实现只记住“最后一枚子弹”，新实现由子弹按目标去重，因此爆炸仍可命中多个角色，但每个角色只结算一次。
