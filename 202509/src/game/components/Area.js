import Hole from "./Hole";
import Monster from "./Monster";
import Phaser from "phaser-ez/Phaser";

export default class Area {
  constructor(scene, x, y, autoMode) {
    this.scene = scene;
    this.x = x;
    this.y = y;
    this.width = 350;
    this.height =80;
    this.autoMode = autoMode;

    this.main();
    this.initEvent();
  }

  /**
   * メインコンテナとホールを用意する
   */
  main() {
    this.container = this.scene.add
      .container(this.x, this.y)
      .setSize(this.width, this.height);
    this.hole = new Hole(this.scene);
    this.container.add(this.hole.sprite);
  }

  /**
   * このエリア内で使用するイベントを初期化する
   */
  initEvent() {
    this.events = new Phaser.Events.EventEmitter();
    this.events.on("show-monster", this.showMonster, this);
    this.events.on("hide-monster", this.hideMonster, this);
    if (this.autoMode) {
      this.events.on("attack-monster", this.attackMonster, this);
    }
  }

  /**
   * モンスターをこのエリアに出現させる
   */
  showMonster(monsterInfo) {
    // モンスター情報を統合
    const info = {
      x: this.width / 2,
      y: this.height / 2,
      ...monsterInfo,
      clickable: !this.autoMode, // オートモードの場合はクリック操作を無効
    };
    // モンスター生成
    this.monster = new Monster(this.scene, info);
    this.container.add(this.monster.spriteList);
  }

  /**
   * エリア上のモンスターを非表示アニメーションで消す
   */
  hideMonster() {
    this.monster.onDisappear();
  }

  /**
   * エリア上のモンスターを攻撃する（HP減少等の処理）
   */
  attackMonster() {
    if (!this.monster) return;
    this.monster.onAttack();
    this.monster.updateHpBar();
  }

  /**
   * エリア全体と内部リソースを破棄する
   */
  dispose() {
    // コンテナと内部要素を破棄
    this.container?.destroy();
    this.container = null;

    // イベントを解除
    this.events.off("show-monster");
    this.events.off("hide-monster");
    if (this.autoMode) {
      this.events.off("attack-monster");
    }
    this.events.destroy();

    // モンスターを破棄
    this.monster?.dispose();
    this.monster = null;

    // ホールを破棄
    this.hole?.dispose();
    this.hole = null;

    this.scene = null;
  }
}