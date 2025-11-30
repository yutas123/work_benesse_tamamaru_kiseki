import { DefaultScene } from "phaser-ez";
import Button from "../components/Button";
import { EventBus } from "phaser-ez";
import { calcLevel, getExperienceForLevel, type as bossType, getMonthFromStage } from "../libs/calcLevel";
import { selectSprite } from "../libs/selectSprite";
export default class ID006_4 extends DefaultScene {
  constructor() {
    super("ID006_4");
    this.isStageMax = false;
  }
  preload() {
    this.spriteExp = this.registry.get("spriteExp");
    this.spriteLevel = calcLevel(this.spriteExp);
    this.showIssue = this.registry.get("thisShowIssue");
    this.currentIssue = selectSprite(this.showIssue);
    this.load.setBaseURL(import.meta.env.VITE_APP_BASE_URL);
    this.load.rexLive2d(`fairy_${this.currentIssue}_${this.spriteLevel}`, `./assets/live2d/fairy_${this.currentIssue}_${this.spriteLevel}/fairy_${this.currentIssue}_${this.spriteLevel}.model3.json`)
    super.preload();
  }

  start() {
    this.issue = this.registry.get("thisIssue");
    this.bossType = bossType(this.issue, this.showIssue);
    DefaultScene.preload(this, "ID006_2", "ID005_" + this.issue);
    this.todayLogin = this.registry.get("thisTodayLogin");
    this.getTotalScore = this.registry.get("totalScore") || 0;
    this.maxProgress = getExperienceForLevel(this.spriteLevel);
    this.fairyModel = selectSprite(this.showIssue);
    this.stage = this.registry.get("stage");
    this.thisStage = getMonthFromStage(this.stage);
    this.isBgmOn = this.registry.get("isBgmOn");
    if (this.isBgmOn && (this.stage === 5 || this.stage === 6)) {
      EventBus.emit("set-bgm-key", "bgm");
    };

    if (this.stage <= 4) {
      this.maxExp = 250000;
      if (this.spriteLevel === 4) {
        this.maxProgress = getExperienceForLevel(3);
        this.isStageMax = true;
      }
    } else if (this.stage === 5 || this.stage === 6) {
      this.maxExp = 500000;
    }

    EventBus.emit("set-gameCompletionTime", new Date());
    if (this.todayLogin === 3) {
      EventBus.emit("set-todayLoginLog", 4);
    } else if (this.todayLogin === 4) {
      EventBus.emit("set-todayLoginLog", 5);
    }

    this.newSpriteExp = Math.min(this.spriteExp + this.getTotalScore, this.maxExp);
    EventBus.emit("set-spriteExp", this.newSpriteExp);
    console.log("精霊経験値", this.spriteExp);
    console.log("精霊レベル", this.spriteLevel);
    console.log("ボスタイプ", this.bossType);
    this.bg = this.add.image(0, 0, "bg_" + this.issue).setOrigin(0, 0);
    this.bg02 = this.add
      .image(0, 0, "bg_" + this.issue + "_02")
      .setOrigin(0, 0);

    this.handleBg(this.spriteExp);

    this.levelUp_bg = this.add
      .image(0, 0, "bg_level_up")
      .setOrigin(0, 0)
      .setAlpha(0);

    const x = this.game.config.width / 2,
      y = this.game.config.height / 2;

    this.character = this.add
      .rexLive2d(x, y, `fairy_${this.currentIssue}_${this.spriteLevel}`, {
        autoPlayIdleMotion: "Idle",
      })
      .setScale(0.28);

    this.button_home = new Button(this)
      .create("btn_back_home", 410, 647)
      .hide();
    this.button_photo = new Button(this).create("btn_photo", 653, 647).hide();
    this.button_next = new Button(this).create("btn_next2_def", 550, 647).hide();

    this.button_home.onClick(() => {
      DefaultScene.start(this, "ID005_" + this.issue);
      this.sound.play("paper");
    });
    this.button_photo.onClick(() => {
      DefaultScene.start(this, "ID014");
      this.sound.play("paper");
    });
    this.button_next.onClick(() => {
      DefaultScene.start(this, "ID002_end");
      this.sound.play("paper");
    });

    this.targetX = this.character.x;
    this.targetY = this.character.y;

    this.createProgressBar();
    if(this.bossType > 0) {
      this.setupBossJewels(this.bossType);
    }else{
      this.setupJewels();
    }
    this.jewelsAnimation();
    this.charaAnimation();
  }

  setupJewels() {
    this.jewelry1 = this.add
      .image(21 + 138, 184 + 95, `jewelry_${this.thisStage}_1`)
      .setOrigin(0.5);
    this.jewelry2 = this.add
      .image(249 + 138, 40 + 95, `jewelry_${this.thisStage}_2`)
      .setOrigin(0.5);
    this.jewelry3 = this.add
      .image(864 + 138, 56 + 95, `jewelry_${this.thisStage}_3`)
      .setOrigin(0.5);
    this.jewelry4 = this.add
      .image(112 + 138, 425 + 95, `jewelry_${this.thisStage}_4`)
      .setOrigin(0.5);
    this.jewelry5 = this.add
      .image(892 + 138, 378 + 95, `jewelry_${this.thisStage}_5`)
      .setOrigin(0.5);

    this.jewels = [
      this.jewelry1,
      this.jewelry2,
      this.jewelry3,
      this.jewelry4,
      this.jewelry5,
    ];
  }

  setupBossJewels(bossType) {
    const isBossDefeated = this.registry.get("isBossDefeated");
    this.jewelryLight = this.add
      .image(1046, 290, `jewelry_light`)
      .setOrigin(0.5)
      .setDisplaySize(277, 277);
    const jewelryKeyPrefix = isBossDefeated ? "jewelry" : "jewelry_small";
    console.log("[setupBossJewels] jewelryKey: ", `${jewelryKeyPrefix}_${this.issue}_${bossType}`);
    this.jewelry = this.add
      .image(1046, 290, `${jewelryKeyPrefix}_${this.issue}_${bossType}`)
      .setOrigin(0.5)
      .setScale(0.8);
    this.jewels = [
      this.jewelry,
      this.jewelryLight,
    ];
  }

  jewelsAnimation() {
    this.jewels.forEach((jewel, index) => {
      this.lastTween = this.tweens.add({
        targets: jewel,
        x: this.targetX,
        y: this.targetY,
        alpha: 0,
        scale: 0.2,
        duration: 1500,
        delay: 1000,
        ease: "Power2",
        onStart: () => {
          this.sound.play("absorb");
        },
        onComplete: () => {
          jewel.destroy();
          this.barContainer.destroy();
          if (this.spriteLevel === 5 && this.stage === 6 && this.fairyModel === "s") {
            this.button_next.show();
          } else {
            this.button_home.show();
            this.button_photo.show();
          }
          this.levelUp_bg.destroy();
          this.character.setAlpha(1);
          this.sound.play("evolved");
        },
      });
    });
  }

  charaAnimation() {
    this.tweens.add({
      targets: this.character,
      alpha: 0,
      duration: 1000,
      delay: 1000,
      ease: "Linear",
    });

    this.tweens.add({
      targets: this.levelUp_bg,
      alpha: 1,
      duration: 1000,
      delay: 800,
      ease: "Linear",
    });
  }

  createProgressBar() {
    this.barContainer = this.add.container(458, 637);
    this.progress = this.newSpriteExp;
    let previousProgress = this.spriteExp;

    this.bar_bg = this.add
      .sprite(28, 15, "bar_bg_006")
      .setOrigin(0)
      .setDepth(0);
    this.bar_main = this.add
      .sprite(28 + 2, 15 + 2, "bar_main_006")
      .setOrigin(0)
      .setDepth(1)
      .setScale(previousProgress / this.maxProgress, 1);

    this.bar_base = this.add
      .sprite(0, 0, "bar_base_006")
      .setOrigin(0)
      .setDepth(2);
    this.bar_text = this.add
      .text(
        this.bar_bg.width / 2 + 40,
        this.bar_bg.height / 2 + 17,
        `${previousProgress}/${this.maxProgress}`,
        12
      )
      .setOrigin(0.5)
      .setDepth(3);

    this.barContainer.add([
      this.bar_bg,
      this.bar_main,
      this.bar_base,
      this.bar_text,
    ]);

    this.animateProgress(previousProgress, this.progress);
  }

  animateProgress(startExp, targetExp) {
    if (targetExp < this.maxProgress || this.isStageMax) {
      this.tweens.add({
        targets: this.bar_main,
        scaleX: targetExp / this.maxProgress,
        duration: 1500,
        duration: 1000,
        ease: "Linear",
        onUpdate: (tween) => {
          const currentScale = tween.getValue();
          const currentProgress = Math.round(currentScale * this.maxProgress);
          this.bar_text.setText(`${currentProgress}/${this.maxProgress}`);
        },
      });
      this.character.setAlpha(1);
    } else {
      this.tweens.add({
        targets: this.bar_main,
        scaleX: 1,
        duration: 1500,
        duration: 1000,
        ease: "Linear",
        onComplete: () => {
          this.spriteLevel += 1;
          if (this.spriteLevel === 4 || this.spriteLevel === 5) {
            this.bar_main.setScale(1, 1);
            this.bar_text.setText(`${this.maxProgress}/${this.maxProgress}`);
          } else {
            this.overflowExp = targetExp - this.maxProgress;
            this.maxProgress = getExperienceForLevel(this.spriteLevel);
            this.bar_main.setScale(0, 1);
            this.bar_text.setText(`0/${this.maxProgress}`);
            if (this.overflowExp > 0) {
              this.animateProgress(0, targetExp);
            }
          }

          setTimeout(() => {
            this.changeCharaModel();
          }, 1500);
        },
      });
    }
  }

  changeCharaModel() {
    this.tweens.add({
      targets: this.levelUp_bg,
      alpha: 0,
      duration: 1000,
      ease: "Linear",
    });

    this.load.once("complete", () => this.setModel(this.spriteLevel, this.currentIssue), this);
    this.load.start();
    this.showPopup();
  }

  showPopup() {
    this.popupContainer = this.add.container(396, 29);
    this.popup_bg = this.add.image(0, 0, "popup_bg").setOrigin(0);
    this.popup_text = this.add
      .image(40 + 205, 16 + 24, `text_${this.showIssue}_${this.spriteLevel}`)
      .setOrigin(0.5);
    this.popupContainer.add(this.popup_bg);
    this.popupContainer.add(this.popup_text);
  }

  setModel(spriteLevel, issue) {
    this.character.setModel(`fairy_${issue}_${spriteLevel}`).setAlpha(1);
  }

  handleBg(thisMonthSpriteExp) {
    if (calcLevel(thisMonthSpriteExp) >= 3) {
      this.bg02.setAlpha(1);
      this.bg.setAlpha(0);
    } else {
      this.bg.setAlpha(1);
      this.bg02.setAlpha(0);
    }
  }

  dispose() {}
}
