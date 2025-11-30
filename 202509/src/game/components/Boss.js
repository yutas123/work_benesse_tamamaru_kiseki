import Phaser from "phaser-ez/Phaser";
import Hp from "@/game/components/BossHpBar";
import { getBossInfo } from "../libs/calcLevel";

export default class Boss {
  constructor(scene, mediator) {
    this.scene = scene;
    this.mediator = mediator;
    this.hp = 1;
    this.attackTween = null;
    this.attackTween2 = null;
    this.attackEvent = null;
    this.attackSprite = null;
    this.oneTurnTime = this.scene.registry.get("oneTurnTime") * 1000;
    this.oneTurnTimeGap = 0.2;
    this.wandAttackDamage = this.scene.registry.get("wandLevel");
    this.maxHp = 1;
  }

  get progress() {
    return Phaser.Math.Clamp(this.hp / this.maxHp, 0, 1);
  }

  create() {
    this.feverTime = this.scene.registry.get("isFeverTime") || false;
    if (this.feverTime) this.wandAttackDamage += 2;

    const x = this.scene.game.config.width / 2;
    const y = this.scene.game.config.height / 2;
    // ボスの被ダメージをリセット
    this.scene.registry.set("totalScore", 0);
    // ボスの情報を取得
    this.issue = this.scene.registry.get("thisIssue");
    this.showIssue = this.scene.registry.get("thisShowIssue");
    this.spriteExp = this.scene.registry.get("spriteExp");
    console.log("[Boss] spriteExp", this.spriteExp);
    const { type, hp, maxHp } = getBossInfo(this.issue, this.showIssue, this.spriteExp);
    this.maxHp = maxHp;
    this.hp = hp;
    this.stage = type;
    console.log("[Boss] hp", this.hp);
    console.log("[Boss] maxHp", this.maxHp);
    console.log("[Boss] issue", this.issue);
    console.log("[Boss] stage", this.stage);
    // Bossスプライト
    this.sprite = this.scene.add
      .sprite(x, y, `boss_${this.issue}_${this.stage}`)
      .setOrigin(0.5);

    // HPバー
    this.hpBar = new Hp(this.scene, 419, 136);
    this.hpBar.update(this.progress);
  }

  startAttack() {
    this.attack();
    this.attackEvent = this.scene.time.addEvent({
      delay: this.oneTurnTime,
      loop: true,
      callback: () => {
        this.attack();
      }
    });
  }

  stopAttack() {
    console.log("[Boss] stopAttack");
    this.attackEvent?.remove();
    this.attackTween?.stop();
    this.attackTween2?.stop();
    this.attackSprite?.destroy();
  }

  /**
   * Bossが1回攻撃を開始する処理
   * - UIに "boss-attack-start" を通知し、この間プレイヤーは1回攻撃できる
   * - 攻撃アニメーションが終わった時点で、もしプレイヤーが未行動ならプレイヤーの負け => "attack-fail"
   */
  attack() {
    // UIに通知：Bossの攻撃開始（プレイヤーが1回クリック可能）
    this.mediator.notifyBossAttackStart();

    // ランダムで出す手 (1,2,3,4)
    this.attackType = Phaser.Math.Between(1, 4);

    this.attackSprite = this.scene.add
      .sprite(400, 200, `attack0${this.attackType}`)
      .setOrigin(0.5)
      .setAlpha(0)
      .setScale(0.5);

    const attackTweenDuration = (this.oneTurnTime * (1 - this.oneTurnTimeGap)) * 0.25;
    const attackTween2Duration = (this.oneTurnTime * (1 - this.oneTurnTimeGap)) * 0.55;
    this.attackTween = this.scene.tweens.add({
      targets: this.attackSprite,
      x: this.sprite.x,
      y: this.sprite.y,
      alpha: 1,
      scale: 1,
      duration: attackTweenDuration,
      onComplete: () => {
        this.scene.sound.play("boss_attack");
        // さらに拡大アニメーションを続ける
        this.attackTween2 = this.scene.tweens.add({
          targets: this.attackSprite,
          scale: 1.5,
          duration: attackTween2Duration,
          onComplete: () => {
            this.mediator.notifyBossAttackEnd();
            this.attackSprite.destroy();
          }
        });
      }
    });
  }

  /**
   * じゃんけん方式の勝敗判定
   *  - attackType = Boss側の手
   *  - damageType = プレイヤーが出す手 (1,2,3)。0やundefinedなら未行動と見なす
   * @returns {"win"|"lose"|"draw"}
   */
  getOutcome(attackType, damageType) {
    // プレイヤーが有効な手を出していない場合 => 直接"lose"
    if (!damageType) {
      return "lose";
    }
    // 同じ手なら => "draw"
    // if (attackType === damageType) {
    //   return "draw";
    // }
    // (1,2) => 2が1に勝つ; (2,3) => 3が2に勝つ; (3,4) => 4が3に勝つ; (4,1) => 1が4に勝つ => "win"
    if (
      (attackType === 1 && damageType === 3) ||
      (attackType === 2 && damageType === 4) ||
      (attackType === 3 && damageType === 2) ||
      (attackType === 4 && damageType === 1)
    ) {
      return "win";
    }
    // それ以外 => "lose"
    return "lose";
  }

  /**
   * プレイヤーがボタンをクリックしたとき
   */
  handlePlayerAttack(damageType) {
    this.stopAttack();
    const outcome = this.getOutcome(this.attackType, damageType);
    console.count("[onAttack]");
    switch (outcome) {
      case "draw":
        // 引き分け：被弾アニメーションは再生しない
        console.count("[onAttack] 引き分け（同じ手）");
        // 攻撃アニメーションを停止し、スプライトを破棄
        break;
      case "lose":
        // プレイヤーの負け => UIの被弾アニメーション
        console.count("[onAttack] プレイヤーの負け => UIContainerが被弾");
        break;
      case "win":
        // プレイヤーの勝ち => Bossが被弾しHPを減らす
        this.hp = Math.max(this.hp - this.wandAttackDamage, 0);
        this.scene.registry.inc("totalScore", Number(this.wandAttackDamage));
        console.count("[onAttack] プレイヤーの勝ち => Bossが被弾");
        this.hpBar.update(this.progress);

        // Bossスプライトを少し揺らす
        this.scene.tweens.add({
          targets: this.sprite,
          x: this.sprite.x + 10,
          alpha: 0.5,
          duration: 100,
          yoyo: true,
          repeat: 1
        });
      console.log("[onAttack] hp:", this.hp);
      break;
    }

    // 1回攻撃が終わったら次の攻撃を開始
    if (this.hp > 0) {
      this.scene.time.delayedCall(this.oneTurnTime * this.oneTurnTimeGap, () => {
        this.startAttack();
      });      
    }

    return outcome;
  }

  showJewel(callback) {
    const jewelryKeyPrefix = this.hp > 0 ? "jewelry_small" : "jewelry";
    console.log("[showJewel] jewelryKey: ", `${jewelryKeyPrefix}_${this.issue}_${this.stage}`);
    this.jewel = this.scene.add
      .sprite(this.sprite.x, this.sprite.y, `${jewelryKeyPrefix}_${this.issue}_${this.stage}`)
      .setOrigin(0.5)
      .setAlpha(0);

    this.scene.tweens.add({
      targets: this.jewel,
      alpha: 1,
      duration: 500,
      yoyo: true,
      repeat: 2,
      delay: 250,
      onComplete: () => {
        this.scene.tweens.add({
          targets: this.jewel,
          alpha: 1,
          duration: 500,
          onComplete: () => {
            callback && callback();
          }
        });
      }
    });
    this.scene.tweens.add({
      targets: this.sprite,
      alpha: 0,
      duration: 500,
      yoyo: true,
      repeat: 2,
      onComplete: () => {
        this.scene.tweens.add({
          targets: this.sprite,
          alpha: 0,
          duration: 500
        });
      }
    });
  }

  dispose() {
    this.stopAttack();
    this.disposeSprite();
    this.disposeHpBar();
  }

  disposeSprite() {
    if (this.sprite) {
      this.sprite.destroy();
      this.sprite = null;
    }
  }

  disposeHpBar() {
    if (this.hpBar) {
      this.hpBar.dispose();
      this.hpBar = null;
    }
  }
}