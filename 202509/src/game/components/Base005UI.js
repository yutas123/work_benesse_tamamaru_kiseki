import Panel from "./Panel";
import Button from "./Button";
import { calcLevel, type as bossType} from "../libs/calcLevel";
import { DefaultScene } from "phaser-ez";
import { selectSprite } from "../libs/selectSprite";
import { getMonthFromStage } from "../libs/calcLevel";


export default class Base005UI {
  constructor(scene) {
    this.scene = scene;
    this.thisMonth = Number(scene.scene.key.replace("ID005_", ""));
    this.spriteExp = this.scene.registry.get("spriteExp");
    this.issue = this.scene.registry.get("thisIssue");
    this.showIssue = this.scene.registry.get("thisShowIssue");
    this.spriteLevel = calcLevel(this.spriteExp);
    this.fairyModel = selectSprite(this.showIssue);
  }

  create() {
    this.storedTime = this.scene.registry.get("gameCompletionTime");
    this.todayLogin = this.scene.registry.get("thisTodayLogin");
    this.learningHistory = this.scene.registry.get("learningHistory");
    this.wandLevel = this.scene.registry.get("wandLevel");
    this.stage = this.scene.registry.get("stage");
    this.isChapter2 = this.stage === 5 || this.stage === 6;
    this.stageBg = getMonthFromStage(this.stage);

    console.log("精霊経験値", this.spriteExp);
    console.log("精霊レベル", this.spriteLevel);
    console.log("使用する精霊", this.showIssue);
    console.log("今月号", this.thisMonth);

    this.bg = this.scene.add
      .image(0, 0, "bg_" + this.stageBg)
      .setOrigin(0, 0);
    this.bg02 = this.scene.add
      .image(0, 0, "bg_" + this.stageBg + "_02")
      .setOrigin(0, 0);
    this.bg03 = this.scene.add
    .image(0, 0, "bg_" + this.stageBg + "_03")
    .setOrigin(0, 0);

    this.handleBg(this.spriteExp);

    this.panel = new Panel(this.scene).create();

    this.chara_name_base = this.scene.add
      .image(433, 20, "chara_name_base")
      .setOrigin(0, 0)
      .setDepth(20);
    this.chara_name = this.scene.add
      .image(640, 70, "chara_name_" + this.showIssue)
      .setOrigin(0, 0)
      .setDepth(20);

    this.btn_story = new Button(this.scene).create("btn_story", 1045, 20);
    this.btn_story.onClick(() => {
      if (this.showIssue === 12 && this.spriteLevel === 5) {
        DefaultScene.start(this.scene, "ID002_end");
      } else {
        DefaultScene.start(this.scene, "ID002_" + this.thisMonth);
      }
      this.scene.sound.play("paper");
    });
    this.btn_explanation = new Button(this.scene).create(
      "btn_explanation",
      1117,
      20
    );
    this.btn_explanation.onClick(() => {
      DefaultScene.start(this.scene, "ID011");
      this.scene.sound.play("paper");
    });
    this.btn_setting = new Button(this.scene).create("btn_setting", 1189, 20);
    this.btn_setting.onClick(() => {
      DefaultScene.start(this.scene, "ID009");
      this.scene.sound.play("paper");
    });

    this.container = this.scene.add.container(1050, 108);
    this.panel_bg_right = this.scene.add
      .sprite(0, 0, "panel_bg_right")
      .setOrigin(0, 0);
    this.btn_map = new Button(this.scene).create("btn_map", 26, 21);
    this.btn_map.onClick(() => {
      DefaultScene.start(this.scene, "ID010");
      this.scene.sound.play("paper");
    });
    this.btn_weekGoal = new Button(this.scene).create("btn_weekGoal", 26, 75);
    this.btn_weekGoal.onClick(() => {
      DefaultScene.start(this.scene, "ID008");
      this.scene.sound.play("paper");
    });
    this.btn_book = new Button(this.scene).create("btn_book", 26, 125);
    this.btn_book.onClick(() => {
      DefaultScene.start(this.scene, "ID014");
      this.scene.sound.play("paper");
    });

    this.container.add(this.panel_bg_right);
    this.container.add(this.btn_map.btn);
    this.container.add(this.btn_weekGoal.btn);
    this.container.add(this.btn_book.btn);

    this.popup_wand = this.scene.add.image(1060, 360, "popup_wand").setOrigin(0, 0);

    this.wandContainer = this.scene.add.container(1158, 580);
    this.btn_wand = this.scene.add.sprite(0, 0, `btn_wand_${this.showIssue}_${this.wandLevel}_def`).setOrigin(0.5, 0.5).setAlpha(0.3);
    this.btn_wand.on("pointerdown", () => {
      const isBossType = bossType(this.issue, this.showIssue);
      console.log("[btn_wand] isBossType:", isBossType);
      if(isBossType > 0) {
        DefaultScene.start(this.scene, "ID007_2");
      }else{
        DefaultScene.start(this.scene, "ID006_2");
      }
      this.scene.sound.play("paper");
    });

    this.remainingTimeText = this.scene.add.text(0, 0, "", { font: "26px Arial", fill: "#ffffff" }).setOrigin(0.5, 0.5).setAlign("center");

    this.wandContainer.add(this.btn_wand);
    this.wandContainer.add(this.remainingTimeText);

    this.maxPlays = Array.isArray(this.learningHistory) && this.learningHistory.length === 0 ? 1 : 2;
    this.remainingPlays = (3 + this.maxPlays) - this.todayLogin;

    this.patch = this.scene.add.image(63, -75, `patch_${this.remainingPlays}`).setOrigin(0.5);
    this.wandContainer.add(this.patch);

    if (this.showIssue === 12 && this.spriteLevel === 5) {
      this.btn_wand.disableInteractive();
      this.patch.setVisible(false);
    } else if (this.remainingPlays <= 0) {
      console.log("プレイ不可");
      this.btn_wand.disableInteractive();
    } else if (this.storedTime) {
      this.setCountdown();
    }

    return this;
  }

  setCountdown() {
    const completionTime = new Date(this.storedTime);
    const currentTime = new Date();
  
    console.log("魔物討伐完了した時間：", completionTime);
  
    if (completionTime > currentTime) {
      this.btn_wand.setInteractive().setAlpha(1);
      this.remainingTimeText.setText("");
      return this;
    }
  
    // 15分以内かどうかを確認
    const timeDifference = currentTime - completionTime;
    const remainingTime = (15 * 60 * 1000) - timeDifference;
  
    if (remainingTime > 0) {
      this.btn_wand.disableInteractive().setAlpha(0.3);
      this.updateCountdown(remainingTime);
    } else {
      this.btn_wand.setInteractive().setAlpha(1);
      this.remainingTimeText.setText("");
    }
  }

  updateCountdown(remainingTime) {
    const updateTime = () => {
      if (remainingTime <= 0) {
        this.btn_wand.setInteractive().setAlpha(1);
        this.remainingTimeText.setText("");
        return;
      }

      const remainingMinutes = Math.floor(remainingTime / 1000 / 60);
      const remainingSeconds = Math.floor((remainingTime / 1000) % 60);

      this.remainingTimeText.setText(`残り\n${remainingMinutes} : ${remainingSeconds}`);

      remainingTime -= 1000;
      this.scene.time.delayedCall(1000, updateTime);
    };
    updateTime();
  }

  handleBg(thisMonthSpriteExp) {
    if (this.isChapter2) {
      if (thisMonthSpriteExp >= 500000 && (this.fairyModel === "m" || this.fairyModel === "s")) {
        this.bg03.setAlpha(1);
        this.bg02.setAlpha(0);
        this.bg.setAlpha(0);
      } else if (thisMonthSpriteExp >= 500000 && (this.fairyModel === "h" || this.fairyModel === "w")) {
        this.bg02.setAlpha(1);
        this.bg.setAlpha(0);
        this.bg03.setAlpha(0);
      } else if (this.fairyModel === "h" || this.fairyModel === "w") {
        this.bg.setAlpha(1);
        this.bg02.setAlpha(0);
        this.bg03.setAlpha(0);
      } else {
        this.bg02.setAlpha(1);
        this.bg.setAlpha(0);
        this.bg03.setAlpha(0);
      }
    } else if (calcLevel(thisMonthSpriteExp) >= 3) {
      this.bg02.setAlpha(1);
      this.bg.setAlpha(0);
      this.bg03.setAlpha(0);
    } else {
      this.bg.setAlpha(1);
      this.bg02.setAlpha(0);
      this.bg03.setAlpha(0);
    }
  }

  dispose() {
    this.bg.destroy();
    this.bg02.destroy();
    this.container.destroy();
  }
}
