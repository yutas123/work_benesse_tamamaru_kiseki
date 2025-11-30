import { DefaultScene } from "phaser-ez";
import Button from "./Button";

export default class BattleScene2UI {
  constructor(scene, mediator) {
    this.scene = scene;
    this.mediator = mediator;
    this.autoMode = false;
    this.autoModeTimer = null;
    this.attackTween = null; // Tween の参照を保持しておき、途中停止しやすくする
    this.attackFailTween = null;
    this.attackFailTween2 = null;
    this.isAttacking = false;
    this.oneTurnTime = this.scene.registry.get("oneTurnTime") * 1000;
    console.log("[UI] 1ターンの時間", this.scene.registry.get("oneTurnTime"));
  }

  get autoModeRate() {
    return Phaser.Math.Between(1, 4);
  }

  get items() {
    return [this.button1, this.button2, this.button3, this.button4];
  }

  create() {
    // レジストリから自動モード情報を取得（なければ false）
    this.autoMode = this.scene.registry.get("isAutoMode") || false;

    // 背景
    this.bg = this.scene.add.image(0, 0, "bg_2").setOrigin(0, 0);

    //タイトル
    this.title = this.scene.add.image(-20, 3, "ttl_007_2_2").setOrigin(0);

    // UIContainer
    const containterX = 26;
    const containterY = 485;
    this.UIContainer = this.scene.add.container(containterX, containterY);
    this.UIContainer.setSize(634, 163);

    this.buttonDock = this.scene.add.image(329 - containterX, 640 - containterY, "button_dock").setOrigin(0, 0);

    // ボタン
    this.button1 = this.scene.add
      .sprite(354 - containterX, 580 - containterY, "button1")
      .setOrigin(0)
      .setAlpha(1)
      .setInteractive({ cursor: "pointer" });

    this.button2 = this.scene.add
      .sprite(511 - containterX, 580 - containterY, "button2")
      .setOrigin(0)
      .setAlpha(1)
      .setInteractive({ cursor: "pointer" });

    this.button3 = this.scene.add
      .sprite(661 - containterX, 580 - containterY, "button3")
      .setOrigin(0)
      .setAlpha(1)
      .setInteractive({ cursor: "pointer" });

    this.button4 = this.scene.add
      .sprite(792 - containterX, 558 - containterY, "button4")
      .setOrigin(0)
      .setAlpha(1)
      .setInteractive({ cursor: "pointer" });

    // ルールアイコン
    this.rule = this.scene.add.sprite(0, 0, "rule").setOrigin(0, 0);
    this.UIContainer.add([...this.items, this.rule, this.buttonDock]);

    this.nextButton = new Button(this.scene).create("btn_next2_def", 546, 597).hide();
    this.nextButton.onClick(() => {
      DefaultScene.start(this.scene, "ID006_4");
    });
  }

  /**
   * Bossの攻撃が始まったとき、各ボタンに1回限りのpointerdownイベントを付与
   */
  enableOnceAttack() {
    if (this.autoMode) {
      this.autoModeTimer = this.scene.time.addEvent({
        delay: this.oneTurnTime / 2,
        callback: () => {
          console.log("[UI] autoModeTimer");
          this.attackBoss(this.autoModeRate);
        },
      });
    } else {
      // 各ボタンに1回限りのイベントを設定し、クリック時にattackBossを呼び出す
      this.button1.once("pointerdown", () => this.attackBoss(1));
      this.button1.setAlpha(1);
      this.button2.once("pointerdown", () => this.attackBoss(2));
      this.button2.setAlpha(1);
      this.button3.once("pointerdown", () => this.attackBoss(3));
      this.button3.setAlpha(1);
      this.button4.once("pointerdown", () => this.attackBoss(4));
      this.button4.setAlpha(1);
    }
  }

  /**
   * Bossの攻撃が終了したとき、プレイヤーのクリック有無にかかわらずpointerdownを解除
   */
  disableAttack() {
    // 未使用の一度きりイベントを削除
    // すでにクリックされた場合、pointerdownリスナーは存在しない
    this.button1.removeAllListeners("pointerdown");
    this.button1.setAlpha(0.5);
    this.button2.removeAllListeners("pointerdown");
    this.button2.setAlpha(0.5);
    this.button3.removeAllListeners("pointerdown");
    this.button3.setAlpha(0.5);
    this.button4.removeAllListeners("pointerdown");
    this.button4.setAlpha(0.5);
  }

  /**
   * プレイヤーがボタンをクリックしたとき、まず攻撃アニメーションを再生し、その後attack-bossをemit
   */
  attackBoss(attackType) {
    this.scene.sound.play("SE_03");
    console.log("[UI] プレイヤーが攻撃をクリック =>", attackType);
    this.isAttacking = true;

    // すでに攻撃Tweenがあれば停止
    if (this.attackTween) {
      this.attackTween.stop();
      this.attackTween = null;
    }

    // 攻撃エフェクト用のスプライトを作成
    this.attackSprite = this.scene.add
      // .sprite(1280 / 2, 731 - 50, `attack0${attackType}`)
      .sprite(1280 / 2, 731 - 50, `button${attackType}`)
      .setOrigin(0.5)
      .setAlpha(0)
      .setScale(0.5)
      .setDepth(1);

    // 攻撃Tweenを再生
    this.attackTween = this.scene.tweens.add({
      targets: this.attackSprite,
      y: 50,
      alpha: 1,
      scale: 1,
      duration: 300,
      onStart: () => {},
      onComplete: () => {
        this.scene.tweens.add({
          targets: this.attackSprite,
          scale: 1.5,
          duration: 200,
          onComplete: () => {
            this.isAttacking = false;
            const outcome = this.mediator.notifyPlayerAttack(attackType);
            this.mediator.notifyAttackOutcome(outcome);
            this.attackSprite.destroy();
          },
        });
      },
    });

    this.disableAttack();
  }

  /**
   * プレイヤーが負け => 攻撃失敗 => UIContainerが被弾アニメーションを再生
   */
  handleAttackFail(animation = true) {
    // まだ攻撃アニメーションが残っていれば先に停止
    if (this.attackTween) {
      this.attackTween.stop();
      if (this.attackTween.targets?.[0]) {
        this.attackTween.targets[0].destroy();
      }
      this.attackTween = null;
    }

    if (!animation) return;
    // UIContainerを軽く揺らす
    this.attackFailTween = this.scene.tweens.add({
      targets: this.UIContainer,
      x: this.UIContainer.x + 10,
      duration: 100,
      yoyo: true,
      repeat: 1,
      onComplete: () => {
        this.UIContainer.setAlpha(1);
      },
    });

    this.attackFailTween2 = this.scene.tweens.add({
      targets: [this.rule, ...this.items],
      alpha: { from: 1, to: 0 },
      duration: 100,
      yoyo: true,
      repeat: 1,
      onComplete: () => {
        this.rule.setAlpha(1);
        this.items.forEach((item) => item.setAlpha(1));
      },
    });
  }

  missAnimation() {
    this.missText = this.scene.add.sprite(537, 282 + 50, "007_miss").setOrigin(0).setAlpha(0);
    this.scene.tweens.add({
      targets: this.missText,
      y: 282,
      alpha: 1,
      duration: 350,
      ease: "Bounce",
      onComplete: () => {
        this.scene.tweens.add({
          targets: this.missText,
          y: 282 - 50,
          alpha: 0,
          duration: 350,
          ease: "Bounce",
          onComplete: () => {
            this.missText.destroy();
          },
        });
      },
    });
  }

  success() {
    this.finish();
    this.title.setTexture("ttl_007_2_2_success").setOrigin(0.5).setPosition(1280 / 2, 88);
    this.scene.sound.play("boss_result_1");
  }

  fail() {
    this.finish();
    this.title.setTexture("ttl_007_2_2_fail").setOrigin(0.5).setPosition(1280 / 2, 88);
    this.scene.sound.play("boss_result_2");
  }

  finish() {
    console.log("[UI] finish total score", this.scene.registry.get("totalScore") || 0);
    if (this.autoModeTimer) {
      this.autoModeTimer.remove();
      this.autoModeTimer = null;
    }
    if (this.attackSprite) {
      this.attackSprite.destroy();
      this.attackSprite = null;
    }
    if (this.attackTween) {
      this.attackTween.stop();
      this.attackTween = null;
    }
    if (this.attackFailTween) {
      this.attackFailTween.stop();
      this.attackFailTween = null;
    }
    if (this.attackFailTween2) {
      this.attackFailTween2.stop();
      this.attackFailTween2 = null;
    }

    this.items.forEach((button) => {
      if (button) {
        button.removeAllListeners();
      }
    });

    this.items.forEach((button) => {
      if (button) {
        button.destroy();
      }
    });
    if (this.rule) {
      this.rule.destroy();
      this.rule = null;
    }
    if (this.UIContainer) {
      this.UIContainer.destroy();
      this.UIContainer = null;
    }
    if (this.buttonDock) {
      this.buttonDock.destroy();
      this.buttonDock = null;
    }
  }

  dispose() {
    this.finish();
    if (this.bg) {
      this.bg.destroy();
      this.bg = null;
    }
    if (this.nextButton) {
      this.nextButton.dispose();
      this.nextButton = null;
    }
  }
}
