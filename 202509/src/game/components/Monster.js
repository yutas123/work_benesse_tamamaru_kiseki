import ProgressBar from "./ProgressBar";
import throttle from "lodash/throttle";

export default class Monster {
  constructor(scene, info) {
    this.scene = scene;

    // info から必要なプロパティを取り出す
    const { x, y, id, maxHp, hp, texture } = info;
    this.id = id;
    this.maxHp = maxHp;
    this.hp = hp;
    this.texture = texture;
    // this.attackedTexture = texture + "_2";

    this.sprite = null;
    this.hpBar = null;
    this.appearTween = null;
    this.disappearTween = null;
    this.attackedTween = null;
    this.clickable = info.clickable;
    this.initialPos = { x, y };

    this.wandAttackDamage = this.scene.registry.get("wandLevel") || 1;
    this.attackInterval = this.scene.registry.get("attackInterval") * 1000;
    // オブジェクト生成
    this.create();
  }

  /**
   * 現在HP / 最大HP
   */
  get hpProgress() {
    return this.hp / this.maxHp;
  }

  /**
   * コンテナに追加するスプライト類を配列として返す
   */
  get spriteList() {
    return [this.sprite, this.hpBar.background, this.hpBar.bar];
  }

  /**
   * モンスターの情報を取得する
   * @returns {Object} モンスターの情報
   */
  get info() {
    return {
      x: this.initialPos.x,
      y: this.initialPos.y,
      id: this.id,
      maxHp: this.maxHp,
      hp: this.hp,
      texture: this.texture,
      clickable: this.clickable,
    };
  }

  /**
   * モンスターを作成し、アニメーションやイベントなどを初期化する
   */
  create() {
    const { x, y } = this.initialPos;
    // モンスターのスプライトを生成
    this.sprite = this.scene.add
      .sprite(x, y, this.texture)
      .setOrigin(0.5)
      .setScale(0.8)
      .setDepth(1);

    // HPバーを生成
    this.setHpBar({
      y: y + 35,
      height: 10,
      barColor: 0xff0000,
      backColor: 0x000000,
    });

    // 出現アニメーション
    this.appearTween = this.scene.tweens.add({
      targets: this.sprite,
      y: y - 30,
      alpha: 1,
      duration: 300,
      onStart: () => this.hpBar.setVisible(true),
    });

    // クリック可能ならイベントを設定
    this.initClickEvent();
  }

  /**
   * クリック／タップで攻撃可能にする処理
   */
  initClickEvent() {
    if (!this.info.clickable) return;

    this.throttledAttack = throttle(() => {
      this.hp = Math.max(0, this.hp - this.wandAttackDamage);
      this.onAttack();
      this.updateHpBar();
    }, this.attackInterval);

    this.sprite.setInteractive();
    this.sprite.on("pointerdown", this.throttledAttack, this);
  }

  /**
   * 攻撃クリックイベントを解除する
   */
  removeClickEvent() {
    this.sprite.off("pointerdown", this.throttledAttack, this);
  }

  /**
   * 実際に攻撃されるときのアニメーションやテクスチャ変更
   */
  onAttack() {
    // 攻撃を受けた際の軽い揺れアニメーション
    if (this.hp <= 0) {
      this.scene.tweens.add({
        targets: this.sprite,
        alpha: 0,
        duration: 200,
        yoyo: true,
        repeat: 2,
        onComplete: () => {
          this.scene.tweens.add({
            targets: this.sprite,
            alpha: 0,
            duration: 200
          });
        }
      });
    } else {
      this.attackedTween = this.scene.tweens.add({
        targets: this.sprite,
        x: this.initialPos.x + 10,
        duration: 100,
        yoyo: true,
        repeat: 1,
      });
    }
  }

  /**
   * モンスターを消すときのアニメーション（フェードアウト）
   */
  onDisappear() {
    this.disappearTween = this.scene.tweens.add({
      targets: this.sprite,
      y: this.sprite.y + 30,
      alpha: 0,
      duration: 300,
      onStart: () => {
        this.hpBar?.setVisible(false); 
      }
    });
  }

  /**
   * HPバー（ProgressBar）の設定
   */
  setHpBar(hpBarInfo) {
    const hpBarWidth = Math.max(40, this.maxHp * 40);
  
    this.hpBar = new ProgressBar(
      this.scene,
      this.initialPos.x,
      hpBarInfo.y,
      hpBarWidth,
      hpBarInfo.height,
      "monster_hp",
      "monster_hp_bg"
    );
    this.hpBar.update(this.hpProgress);
  }  

  /**
   * HPを1減らして、HPバーを更新する
   */
  updateHpBar(skip = false) {
    console.count("[updateHpBar] attacked:");
    console.log("[updateHpBar] hp:", this.hp);
    if (skip) return this.info;
    // モンスター情報を更新
    this.scene.events.emit("update-monster-list", this.info);
    if (this.hp <= 0) {
      this.scene.sound.play("enemy_knockdown");
      this.removeClickEvent();
      setTimeout(() => {
        this.dispose();
      }, 1000);
    } else {
      this.scene.sound.play("enemy_attack");
    }
    this.hpBar.update(this.hpProgress);
  }

  /**
   * このモンスターに関するリソースをすべて破棄する
   */
  dispose() {
    // 実行中のアニメーションを停止
    this.appearTween?.stop();
    this.disappearTween?.stop();
    this.attackedTween?.stop();

    // クリックイベントを解除
    this.removeClickEvent();

    // HPバーを破棄
    this.hpBar?.dispose();

    // モンスターのスプライトを破棄
    this.sprite?.destroy();

  }
}