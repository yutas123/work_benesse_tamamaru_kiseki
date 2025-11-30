export default class BattleMediator {
    constructor(scene) {
        this.scene = scene;
        this.ui = null;
        this.boss = null;
    }

    init(ui, boss) {
        this.ui = ui;
        this.boss = boss;
        this.ui.create();
        this.boss.create();
    }

    // Boss -> UI
    notifyBossAttackStart() {
        this.ui.enableOnceAttack();
    }

    notifyBossAttackEnd() {
        if (this.ui.isAttacking) return false;
        this.ui.disableAttack();
        this.ui.handleAttackFail();
        return true;
    }

    // UI -> Boss
    notifyPlayerAttack(attackType) {
        return this.boss.handlePlayerAttack(attackType); // 返回攻击结果
    }

    // Boss -> UI
    notifyAttackOutcome(outcome) {
        if (outcome === 'lose' || outcome === 'draw') {
            this.ui.handleAttackFail();
            this.ui.missAnimation();
            this.scene.sound.play("boss_miss");
        } else {
            this.scene.sound.play("boss_correct");
        }
    }



    success() {
        this.boss.stopAttack();
        this.boss.disposeHpBar();
        this.boss.showJewel(()=>{
            this.ui.nextButton.show();
        });
        this.ui.success();
    }

    fail() {
        this.boss.stopAttack();
        this.boss.disposeHpBar();
        this.boss.showJewel(()=>{
            this.ui.nextButton.show();
        });
        this.ui.fail();
    }

    dispose() {
        if (this.ui) {
            this.ui.dispose();
            this.ui = null;
        }
        if (this.boss) {
            this.boss.dispose();
            this.boss = null;
        }
    }
}