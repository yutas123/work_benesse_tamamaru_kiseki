import Phaser from "phaser-ez/Phaser";
import { DefaultScene, EventBus } from "phaser-ez";
import BattleScene1UI from "@/game/components/BattleScene1UI";
import ProgressBar from "@/game/components/TimeBar";
import Area from "@/game/components/Area";
import Opening from "../components/Opening";
import { getMonthFromStage } from "../libs/calcLevel";

export default class ID006_2 extends DefaultScene {
  constructor() {
    super("ID006_2");
    this.elapsedTime = 0;
    this.areas = [];
    this.isGameOver = true;
    this.monsterList = [];
    this.previousSelectedAreas = [];
    this.isGameStarted = false;
  }

  get progress() {
    return Phaser.Math.Clamp((this.timeLimit - this.elapsedTime) / this.timeLimit, 0, 1);
  }

  start() {
    DefaultScene.preload(this, "Result", "ID006_1", "ID006_3");
    this.previousScene = this.registry.get("previousScene");
    this.autoMode = this.registry.get("isAutoMode") || false;
    this.isBgmOn = this.registry.get("isBgmOn");
    if (this.isBgmOn) {
      EventBus.emit("set-bgm-key", "enemy_bgm");
    };
    this.initGame();
    this.opening = new Opening(this);
    if (this.autoMode) {
      this.isGameStarted = true;
      this.startGame();
      this.opening.create({
        title:{
          key: "ttl_006_skip",
          y: 75
        },
        resultButtonOnClick: () => {
          this.skipAttackMonsterAuto();
          DefaultScene.start(this, "ID006_3");
        }
      });
    } else if (this.previousScene !== "ID006_1") {
      this.opening.create({
        title:{
          key: "ttl_006_2",
        },
        infoButtonOnClick: () => {
          DefaultScene.start(this, "ID006_1");
        },
        startButtonOnClick: () => {
          this.opening.dispose();
          this.startGame();
        }
      });
    } else {
      this.startGame();
    }
  }

  initGame() {
    this.isGameOver = false;
    this.areas = [];
    this.monsterList = [];

    // this.issue = this.registry.get("thisIssue");
    this.stage = this.registry.get("stage");
    this.stageChara = getMonthFromStage(this.stage);
    // モンスターのデータテーブル
    this.MONSTER_DATA = [
      { id: 1, maxHp: 1, hp: 1, texture: `chara_${this.stageChara}_1` },
      { id: 2, maxHp: 2, hp: 2, texture: `chara_${this.stageChara}_2` },
      { id: 3, maxHp: 3, hp: 3, texture: `chara_${this.stageChara}_3` },
      { id: 4, maxHp: 4, hp: 4, texture: `chara_${this.stageChara}_4` },
      { id: 5, maxHp: 5, hp: 5, texture: `chara_${this.stageChara}_5` },
    ];

    // レジストリからフィーバータイムを取得（なければ false）
    this.feverTime = this.registry.get("isFeverTime") || false;
    console.log("フィーバータイム：", this.feverTime);

    // レジストリから杖のレベルを取得（なければ 1）
    this.wandLevel = this.registry.get("wandLevel") || 1;

    this.monsterRatesByWandLevel = {
      2: [
        { id: 1, rate: 30, ftRate: 20 },
        { id: 2, rate: 30, ftRate: 25 },
        { id: 3, rate: 30, ftRate: 30 },
        { id: 4, rate: 10, ftRate: 15 },
        { id: 5, rate: 0, ftRate: 10 },
      ],
      3: [
        { id: 1, rate: 20, ftRate: 10 },
        { id: 2, rate: 20, ftRate: 10 },
        { id: 3, rate: 30, ftRate: 30 },
        { id: 4, rate: 30, ftRate: 30 },
        { id: 5, rate: 0, ftRate: 20 },
      ],
      4: [
        { id: 1, rate: 0, ftRate: 0 },
        { id: 2, rate: 20, ftRate: 0 },
        { id: 3, rate: 30, ftRate: 30 },
        { id: 4, rate: 40, ftRate: 40 },
        { id: 5, rate: 10, ftRate: 30 },
      ],
    }
    // レジストリから魔物の出現率を取得
    this.monsterRates = this.registry.get("monsterRates");
    
    if (this.wandLevel !== 1) {
      this.monsterRates = this.monsterRatesByWandLevel[this.wandLevel] || this.monsterRates;
    }

    // レジストリから1ターンの時間を取得
    this.oneTurnTime = this.registry.get("monOneTurnTime") * 1000;

    // UI と進捗バーを初期化
    this.UI = new BattleScene1UI(this);
    this.timeLimit = this.registry.get("monsterGameTime") * 1000; // 制限時間
    this.progressBar = new ProgressBar(this, 20, 30);

    // 9つのエリアを作成
    this.createArea();
  }

  startGame() {
    this.isGameStarted = true;
    // 繰り返しイベント：モンスター非表示→遅延→表示
    this.createMonsterEvent = this.time.addEvent({
      delay: this.oneTurnTime,
      callback: this.onTurn,
      callbackScope: this,
      loop: true,
    });
    // モンスター情報を更新するイベントを監視
    this.events.on("update-monster-list", this.updateMonsterList, this);
    // イベントをすぐ1回実行
    this.onTurn();
  }

  /**
   * ゲーム内のターン進行：モンスターを非表示→少し待って再表示
   */
  onTurn() {
    this.hideMonster();
    this.time.delayedCall(1000, this.showMonster, [], this);
    // オートモードが有効なら、自動攻撃のイベントを設定
    if (this.autoMode) {
      this.time.delayedCall(2000, this.attackMonsterAuto, [], this);
    }
  }

  /**
   * 9つのエリアを生成し、配列に登録
   */
  createArea() {
    for (let i = 0; i < 9; i++) {
      const x = (i % 3) * 350 + 100;
      const y = Math.floor(i / 3) * 200 + 200;
      const area = new Area(this, x, y, this.autoMode);
      this.areas.push(area);
    }
  }

  /**
   * モンスターをランダムに出現させる（同じエリアに重複しない）
   */
  showMonster() {
    // 怪物リストに最低3体は確保する
    if (this.monsterList.length < 3) {
      const needed = 3 - this.monsterList.length;
      const newMonsters = Array.from({ length: needed }, () =>
        this.selectRandomMonster(this.MONSTER_DATA, this.feverTime)
      );
      this.monsterList.push(...newMonsters);
    }

    // 直前のターンで選ばれたエリアを除外してシャッフル
    const availableAreas = this.areas.filter(
      (area) => !this.previousSelectedAreas.includes(area)
    );
    // エリア配列をシャッフルして、モンスターに1対1で割り当てる
    const shuffledAreas = Phaser.Utils.Array.Shuffle([...availableAreas]);

    this.previousSelectedAreas = [];

    this.monsterList.forEach((monster, idx) => {
      // シャッフル後の配列から順番にエリアを取得
      const selectedArea = shuffledAreas[idx];
      if (!selectedArea) {
        return;
      }
      selectedArea.events.emit("show-monster", monster);
      // 新しく選ばれたエリアを更新
      this.previousSelectedAreas.push(selectedArea);
    });
  }

  // 出現率に基づいてモンスターを選択する
  selectRandomMonster(monsterData, feverTime) {
    const rates = this.monsterRates;

    const cumulativeRates = [];
    let sum = 0;

    rates.forEach((rateData) => {
      const rate = feverTime ? rateData.ftRate : rateData.rate;
      if (rate > 0) {
        sum += rate;
        cumulativeRates.push(sum);
      } else {
        cumulativeRates.push(sum);
      }
    });

    const maxRate = cumulativeRates[cumulativeRates.length - 1] || 0;

    // 1～maxRate の乱数を生成
    const random = Phaser.Math.Between(1, maxRate);

    for (let i = 0; i < cumulativeRates.length; i++) {
      if (random <= cumulativeRates[i]) {
        return monsterData.find((monster) => monster.id === rates[i].id);
      }
    }
    return monsterData[0];
  }

  /**
   * すべてのエリア上のモンスターを隠す
   */
  hideMonster() {
    this.areas.forEach((area) => {
      // モンスターが存在し、HPが0でない場合は非表示、0の場合Monster自身で消去
      if (area.monster && area.monster.hp > 0) {
        area.events.emit("hide-monster");
      }
    });
  }

  /**
   * オートモードでの攻撃：HPが残っているモンスターをランダムに攻撃
   */
  attackMonsterAuto(skip = false) {
    const availableAreas = this.areas.filter(
      (area) => area.monster && area.monster.hp > 0
    );
    if (availableAreas.length > 0) {
      const randomArea = Phaser.Math.RND.pick(availableAreas);
      if (skip) {
        return randomArea.monster.updateHpBar(true);
      } else {
        randomArea.events.emit("attack-monster");
      }
    }
  }

  /**
   * オートモードの攻撃をスキップする
   */
  skipAttackMonsterAuto() {
    // const restTime = this.timeLimit - this.elapsedTime;
    // const totalTurns = Math.floor(restTime / this.oneTurnTime);
    // const monstersPerTurn = 1;
    // const totalAttacks = totalTurns * monstersPerTurn;
    // for (let i = 0; i < totalAttacks; i++) {
    //   const info = this.attackMonsterAuto(true);
    //   this.updateMonsterList(info);
    // }
    this.setAutoModeScore();
  }

  /**
   * 毎フレームごとに呼び出される更新処理
   */
  update(_time, delta) {
    // すでにゲームオーバーなら何もしない
    if (this.isGameOver || !this.isGameStarted) return;

    // 経過時間を加算し、プログレスバーを更新
    this.elapsedTime += delta;
    this.progressBar?.update(this.progress);

    // 制限時間を超過したらゲームオーバー処理へ
    if (this.elapsedTime >= this.timeLimit) {
      this.isGameOver = true;
      this.gameOver();
    }
  }

  /**
   * ゲームオーバー時の処理
   */
  gameOver() {
    // モンスター生成イベントやイベントリスナーを停止
    this.createMonsterEvent.remove();
    this.events.off("update-monster-list");

    // カメラのフェードアウト演出→完了後に別シーンへ遷移
    this.cameras.main.fadeOut(1000, 255, 255, 255);
    this.cameras.main.once("camerafadeoutcomplete", () => {
      DefaultScene.start(this, "ID006_3");
    });
  }

  /**
   * オートモードのスコアを設定する
   */
  setAutoModeScore() {
    // this.wandLevel
    const automodeSocreMap = {
      1: [{
        1: 1,
        3: 8
      },{
        1: 2,
        3: 11
      }],
      2: [{
        5: 3,
        4: 4
      },{
        5: 3,
        4: 6
      }],
      3: [{
        5: 4,
        4: 4
      },{
        4: 8,
        5: 4
      }],
      4: [{
        5: 7,
        4: 6,
      },{
        5: 10,
        4: 4
      }],
    };
    const automodeSocre = automodeSocreMap[this.wandLevel];
    const automodeSocreByFever = this.feverTime ? automodeSocre[1] : automodeSocre[0];
    Object.keys(automodeSocreByFever).forEach((key) => {
      const monsterId = Number(key);
      const monsterScore = automodeSocreByFever[key];
      this.registry.inc(`defeatedMonsters${monsterId}`, monsterScore);
    });
  }

  /**
   * モンスターの情報更新
   */
  updateMonsterList(monsterInfo) {
    const idx = this.monsterList.findIndex((m) => m.id === monsterInfo.id);
    if (idx !== -1) {
      this.monsterList[idx] = monsterInfo;
    }

    // 倒したモンスターを記録
    const defeatedMonsters = this.monsterList.filter((m) => m.hp <= 0);
    if (defeatedMonsters.length > 0) {
      this.registry.inc(`defeatedMonsters${defeatedMonsters[0].id}`, 1);  
    }

    // HPが0のモンスターを除外
    this.monsterList = this.monsterList.filter((m) => m.hp > 0);
  }

  /**
   * シーン終了時や手動で呼ばれるリソース破棄メソッド
   */
  dispose() {
    this.UI?.dispose();
    this.areas.forEach((area) => area.dispose());
    this.progressBar?.dispose();
  
    if (this.autoAttackEvent) {
      this.autoAttackEvent.remove();
      this.autoAttackEvent = null;
    }
  
    this.elapsedTime = 0;
  }  
}