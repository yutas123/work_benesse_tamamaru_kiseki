import { DefaultScene, EventBus } from "phaser-ez";
import Boss from "@/game/components/Boss";
import BattleScene2UI from "@/game/components/BattleScene2UI";
import ProgressBar from "@/game/components/TimeBar";
import BattleMediator from "@/game/components/BattleMediator";
import Opening from "@/game/components/Opening";
export default class ID007_2 extends DefaultScene {
    constructor() {
        super("ID007_2");
        this.isGameStarted = false;
    }

    // プログレスバーの進捗を取得
    get progress () {
        return Phaser.Math.Clamp((this.timeLimit - this.elapsedTime) / this.timeLimit, 0, 1);
    }

    start() {
        this.registry.set("isBossDefeated", false);
        const showOpening = !(this.registry.get("bossInfoRead") || false);
        this.oneTurnTime = this.registry.get("oneTurnTime") * 1000;
        this.autoMode = this.registry.get("isAutoMode") || false;
        this.isBgmOn = this.registry.get("isBgmOn");
        if (this.isBgmOn) {
          EventBus.emit("set-bgm-key", "boss_bgm");
        };
        this.initGame();
        this.opening = new Opening(this);   
        if (this.autoMode) {
            this.startGame();
            this.opening.create({
              title:{
                key: "ttl_007_skip",
                y: 75
              },
              resultButtonOnClick: () => {
                this.skipGame();
                DefaultScene.start(this, "ID006_4");
              }
            });
          } else {
            if(showOpening) {
              this.opening.create({
                title:{
                  key: "ttl_007_2",
                },
                infoButtonOnClick: () => {
                  DefaultScene.start(this, "ID007_1");
                },
                startButtonOnClick: () => {
                  this.opening.dispose();
                  this.startGame();
                }
              });
            }
            else {
              this.startGame();
            }
          }
    }

    initGame() {
        this.mediator = new BattleMediator(this);    
        this.UI = new BattleScene2UI(this, this.mediator);
        this.boss = new Boss(this, this.mediator);
        this.mediator.init(this.UI, this.boss);
        this.elapsedTime = 0;
        this.timeLimit = this.registry.get("bossGameTime") * 1000;
        this.progressBar = new ProgressBar(this, 20, 38);
    }

    skipGame() {
      const restTime = this.timeLimit - this.elapsedTime;
      const totalTurns = Math.floor(restTime / this.oneTurnTime);
      for (let i = 0; i < totalTurns; i++) {
        this.mediator.notifyPlayerAttack(this.UI.autoModeRate);
      }
    }

    startGame() {
        this.isGameStarted = true;
        this.boss.startAttack();
    }

    gamover(success) {
      DefaultScene.preload(this, "ID006_4");
      this.isGameStarted = false;
      this.time.removeAllEvents();
      if (this.progressBar) this.progressBar.dispose();
      if (this.opening) this.opening.dispose();
      if (success) {
          this.gameSuccess();
      } else {
          this.gameFail();
      }
    }

    gameSuccess() {
      this.mediator.success();
      this.registry.set("isBossDefeated", true);
    }

    gameFail() {
      this.mediator.fail();
    }

    update(_time, delta) {
        if(!this.isGameStarted) return;

        // プログレスバーの更新
        if (this.progressBar) {
            this.elapsedTime += delta;
            this.progressBar.update(this.progress);
        }
    
        // ゲーム終了判定
        if (this.elapsedTime >= this.timeLimit || this.boss.hp <= 0) {
          this.events.emit("game-over");
          this.gamover(this.boss.hp <= 0);
        }
    }


    dispose() {
        if (this.mediator) this.mediator.dispose();
        // タイムバーを削除
        if (this.progressBar) this.progressBar.dispose();
        // ワンドを削除
        // this.wand.dispose();
    }
}
