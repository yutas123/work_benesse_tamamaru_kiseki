import { DefaultScene } from "phaser-ez";
import Button from "@/game/components/Button";
import Dropdown from "@/game/components/Dropdown";
import { createShowAnimation } from "@/libs/phaser/tweens/createShowAnimation";
import { EventBus } from "phaser-ez";
import { calcWeekGoalAccess } from "../libs/calcWeekGoalAccess";

export default class ID008 extends DefaultScene {
  constructor() {
    super("ID008");
  }

  start() {
    this.issue = this.registry.get("thisIssue");
    DefaultScene.preload(this, "ID005_" + this.issue);

    this.lastWeekLogin = this.registry.get("lastWeekLogin");
    this.weekGoal = this.registry.get("weekGoal") || 0;
    this.todayLogin = this.registry.get("thisTodayLogin");
    this.wandLevel = this.registry.get("wandLevel");
    this.stage = this.registry.get("stage");
    this.isChapter2 = this.stage === 5 || this.stage === 6;
    
    this.goal = calcWeekGoalAccess(this.weekGoal, this.lastWeekLogin);
    EventBus.emit("set-weekGoal", this.goal);

    this.add.image(0, 0, "bg_common").setOrigin(0, 0);
    this.title = this.add.image(1280 / 2 - 125, 38, "title_008").setOrigin(0.5, 0);
    this.panel = this.add.image(184, 180, "panel_008").setOrigin(0, 0);
    this.panel_title = this.add
      .image(334, 210, "panel_title_008")
      .setOrigin(0, 0);
    this.panel_number = this.add
      .bitmapText(
        573,
        217,
        "SlumpStd-DB-Brown",
        this.lastWeekLogin,
        24
      )
      .setOrigin(0.5, 0.5);
    this.result_bg = this.add.image(454, 340, "label_result_bg").setOrigin(0, 0);
    this.target_bg = this.add.image(454, 414, "label_target_bg").setOrigin(0, 0);
    this.target_number = this.add
      .bitmapText(
        641 + 12,
        351 + 15,
        "VAGRoundedcustom-Regular-Orange",
        this.lastWeekLogin,
        42
      )
      .setOrigin(0.5, 0.5);
    this.button_back = new Button(this).create("btn_back_def", 16, 16);
    this.button_confirm = new Button(this).create("btn_confirm_def", 546, 559);
    this.dropdown = new Dropdown(this).create(
      calcWeekGoalAccess(this.weekGoal, this.lastWeekLogin)
    );
    this.dropdown.btn.on("pointerdown", () => {
      if (this.popup.alpha !== 1) return;
      createShowAnimation(this, this.popup, null, {
        reverse: true,
      });
    });
    this.popup = this.add
      .image(701, 440, "popup_008")
      .setOrigin(0, 0)
      .setAlpha(0)
      .setInteractive();
    this.popup.on("pointerdown", () => {
      createShowAnimation(this, this.popup, null, {
        reverse: true,
      });
    });

    this.button_back.onceClick(() => {
      if (this.todayLogin < 3) {
        EventBus.emit("set-todayLoginLog", 2);
        if ((!this.isChapter2 && this.wandLevel === 4) || (this.isChapter2 && this.wandLevel === 5)) {
          EventBus.emit("set-todayLoginLog", 3);
          DefaultScene.start(this, "ID005_" + this.issue);
        } else {
          DefaultScene.start(this, "ID004");
        }
      } else {
        DefaultScene.start(this, "ID005_" + this.issue);
      }
      this.sound.play("paper");
    });

    this.button_confirm.onClick(() => {
      EventBus.emit("set-weekGoal", this.dropdown.number);
      if (this.todayLogin < 2) {
        EventBus.emit("set-todayLoginLog", 2);
      }
      createShowAnimation(this, this.popup);
      // DefaultScene.start(this, "ID005_" + this.issue);
    });

    this.begin();
  }

  begin() {
  }
}
