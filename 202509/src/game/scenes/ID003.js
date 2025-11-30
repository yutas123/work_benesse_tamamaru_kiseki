import { DefaultScene } from "phaser-ez";
import Button from "../components/Button";
import { EventBus } from "phaser-ez";
export default class ID003 extends DefaultScene {
  constructor() {
    super("ID003");
  }

  start() {
    this.issue = this.registry.get("thisIssue");
    DefaultScene.preload(this, "ID008", "ID004", "ID005_" + this.issue);
    this.currentWeek = this.registry.get("thisIssueWeekIndex");
    this.weekGoal = this.registry.get("weekGoalsArray");
    this.lastWeekLogin = this.registry.get("lastWeekLogin");
    this.dayOfWeek = this.registry.get("dayOfWeek");
    this.todayLogin = this.registry.get("thisTodayLogin");

    let prevIssue = this.issue - 1;
    if (prevIssue < 1) {
      prevIssue = 12;
    }

    const prevMonthWeeks = (this.weekGoal[prevIssue] && this.weekGoal[prevIssue].length) || 0;

    if (this.currentWeek === 0) {
      this.lastWeekGoal = prevMonthWeeks > 0 ? this.weekGoal[prevIssue][prevMonthWeeks - 1] : 0;
    } else {
      this.lastWeekGoal = this.weekGoal[this.issue] && this.weekGoal[this.issue][this.currentWeek - 1] || 0;
    }

    const suffix = this.lastWeekGoal > 0 && this.lastWeekLogin >= this.lastWeekGoal ? "comp" : "def";

    this.add.image(0, 0, "bg_common").setOrigin(0, 0);
    this.bg_glow = this.add.image(0, 0, "bg_glow").setOrigin(0, 0).setVisible(suffix === "comp");
    this.add.image(1280 / 2, 37, "title_bg").setOrigin(0.5, 0);
    this.title = this.add.image(280, 66, `title_${suffix}`).setOrigin(0, 0);

    this.container = this.add.container(190, 180);
    this.panel = this.add.image(0, 0, "panel_003").setOrigin(0, 0);
    this.target_bg = this.add.image(171, 120, "target_bg").setOrigin(0, 0);
    this.result_bg = this.add.image(171, 200, "result_bg").setOrigin(0, 0);
    this.target_number = this.add.bitmapText(
      354 + 15,
      135 + 11,
      "VAGRoundedcustom-Regular-Orange",
      this.lastWeekGoal,
      42
    ).setOrigin(0.5, 0.5);
    this.result_number = this.add.bitmapText(
      354 + 15,
      215 + 11,
      "VAGRoundedcustom-Regular-Orange",
      this.lastWeekLogin,
      42
    ).setOrigin(0.5, 0.5);

    this.badge = this.add.image(518, 92, `badge_${suffix}`).setOrigin(0, 0);

    this.container.add(this.panel);
    this.container.add(this.target_bg);
    this.container.add(this.result_bg);
    this.container.add(this.target_number);
    this.container.add(this.result_number);
    this.container.add(this.badge);

    if (suffix === "comp" && this.lastWeekGoal !== 0) {
      this.sound.play("achieve");
      this.result_number.setVisible(false);
    
      this.result_number_img = this.add.image(
        354 + 15,
        215 + 16,
        `number_${this.lastWeekLogin}`
      ).setOrigin(0.5, 0.5);
      this.result_number_star = this.add.image(
        368,
        226,
        "star"
      ).setOrigin(0.5);

      this.container.add(this.result_number_img);
      this.container.add(this.result_number_star);
    }

    this.popup = this.add.image(71, 336, `popup_${suffix}`).setOrigin(0, 0);
    this.chara = this.add.image(105, 427, `chara_${suffix}`).setOrigin(0, 0);

    this.btn = new Button(this).create("btn_next2_def", 546, 568);
    this.btn.onClick(() => {
      if (this.dayOfWeek >= 1 && this.dayOfWeek <= 5) {
        DefaultScene.start(this, "ID008");
      } else if (this.todayLogin > 2) {
        DefaultScene.start(this, `ID005_${this.issue}`);
      } else {
        EventBus.emit("set-todayLoginLog", 2);
        DefaultScene.start(this, "ID004");
      }
      this.sound.play("paper");
    });
  }

  dispose() {}
}
