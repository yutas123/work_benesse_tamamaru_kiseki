import { DefaultScene } from "phaser-ez";
import Button from "./Button";
import { calcWeekGoalAccess } from "../libs/calcWeekGoalAccess";

export default class Panel {
  constructor(scene) {
    this.scene = scene;
  }

  create() {
    this.spriteExp = this.scene.registry.get("spriteExp") || 0;
    this.issue = this.scene.registry.get("thisIssue") || 0;
    this.issueTotalLogin = this.scene.registry.get("thisIssueTotalLogin") || 0;
    this.issueContinuousLogin = this.scene.registry.get("thisIssueContinuousLogin") || 0;
    this.issueWeekGoal = this.scene.registry.get("weekGoal") || 0;
    this.lastWeekLogin = this.scene.registry.get("lastWeekLogin");
    this.issueWeekLogin = this.scene.registry.get("weekLogin") || 0;

    this.goal = calcWeekGoalAccess(this.issueWeekGoal, this.lastWeekLogin);

    this.container = this.scene.add.container(24, 74).setSize(280, 683);
    this.panel_bg = this.scene.add
      .sprite(0, 0, "panel_bg")
      .setOrigin(0, 0)
      .setDepth(20);
    this.panel_ttl = this.scene.add.sprite(8, 29, "panel_ttl").setOrigin(0, 0);
    this.totalLogin = this.scene.add
      .image(31, 67, "label_text_this_month_access")
      .setOrigin(0, 0)
      .setDepth(20);
    this.totalLoginNumber = this.scene.add
      .bitmapText(0, 70, "VAGRoundedcustom-Regular-Blue", this.issueTotalLogin, 24)
      .setOrigin(1, 0);
    this.continuousLogin = this.scene.add
      .image(31, 103, "label_text_keep_access")
      .setOrigin(0, 0)
      .setDepth(20);
    this.continuousLoginNumber = this.scene.add
      .bitmapText(0, 105, "VAGRoundedcustom-Regular-Blue", this.issueContinuousLogin, 24)
      .setOrigin(1, 0);
    this.totalLoginNumber.x = this.container.width - 92;
    this.continuousLoginNumber.x = this.container.width - 92;

    this.panel_ttl_2 = this.scene.add
      .sprite(19, 154, "panel_ttl_2")
      .setOrigin(0, 0);
    this.weekLoginGoal = this.scene.add
      .image(32, 198, "label_text_target")
      .setOrigin(0, 0)
      .setDepth(20);
    this.weekLoginGoalNumber = this.scene.add
      .bitmapText(0, 198, "VAGRoundedcustom-Regular-Orange", this.goal, 24)
      .setOrigin(1, 0);
    this.weekLogin = this.scene.add
      .image(32, 234, "label_text_result")
      .setOrigin(0, 0)
      .setDepth(20);
    this.weekLoginNumber = this.scene.add
      .bitmapText(0, 234, "VAGRoundedcustom-Regular-Orange", this.issueWeekLogin, 24)
      .setOrigin(1, 0);
    this.weekLoginGoalNumber.x = this.container.width - 89;
    this.weekLoginNumber.x = this.container.width - 89;

    this.bar_ttl = this.scene.add.image(36, 278, "bar_ttl").setOrigin(0, 0);
    this.totalProgress = this.goal;
    this.barContainer = this.scene.add.container(33, 293);
    this.progress = this.issueWeekLogin;
    this.progressPercent =
      this.totalProgress > 0
        ? Math.min(Math.floor((this.progress / this.totalProgress) * 100), 100)
        : 0;
    this.bar_bg = this.scene.add
      .sprite(0, 0, "bar_bg")
      .setOrigin(0, 0)
      .setDepth(0);
    if (this.progress >= this.totalProgress) {
      this.bar_main = this.scene.add
        .sprite(3, 2, "bar_main_max")
        .setOrigin(0, 0)
        .setDepth(1);
    } else {
      this.bar_main = this.scene.add
        .sprite(3, 2, "bar_main")
        .setOrigin(0, 0)
        .setDepth(1);
    }
    this.bar_base = this.scene.add
      .sprite(0, 0, "bar_base")
      .setOrigin(0, 0)
      .setDepth(2);
    this.bar_text = this.scene.add
      .text(
        this.bar_bg.width / 2,
        this.bar_bg.height / 2 + 2,
        `${this.progressPercent}%/100%`,
        12
      )
      .setOrigin(0.5, 0.5)
      .setDepth(3);
    this.barContainer.add([
      this.bar_bg,
      this.bar_main,
      this.bar_base,
      this.bar_text,
    ]);

    this.button_trajectory = new Button(this.scene).create(
      "btn_trajectory",
      50,
      529
    );
    this.button_trajectory.onClick(() => {
      DefaultScene.start(this.scene, "ID013");
      this.scene.sound.play("paper");
    });

    this.container.add(this.panel_bg);
    this.container.add(this.panel_ttl);
    this.container.add(this.totalLogin);
    this.container.add(this.continuousLogin);
    this.container.add(this.totalLoginNumber);
    this.container.add(this.continuousLoginNumber);
    this.container.add(this.panel_ttl_2);
    this.container.add(this.weekLoginGoal);
    this.container.add(this.weekLogin);
    this.container.add(this.weekLoginGoalNumber);
    this.container.add(this.weekLoginNumber);
    this.container.add(this.bar_ttl);
    this.container.add(this.barContainer);

    if (this.issueContinuousLogin >= 2) {
      this.fire = this.scene.add.image(216, 108, "fire").setOrigin(0);
      this.container.add(this.fire);
    };

    this.updateProgressBar();
    this.createCalendar();

    return this;
  }

  updateProgressBar() {
    let progressRatio = Math.min(this.progress / this.totalProgress, 1);
    let maxWidth = this.bar_bg.width - 6;

    this.bar_main.displayWidth = maxWidth * progressRatio;
  }

  createCalendar() {
    this.issueWeekLoginArray = this.scene.registry.get("weekLoginArray") || [];
    this.issueLastWeekLoginArray = this.scene.registry.get("thisIssueLastWeekLoginArray") || [];

    this.calendar = this.scene.add.container(25, 349);

    this.calendar_bg = this.scene.add.sprite(0, 0, "calendar").setOrigin(0, 0);
    this.calendar.add(this.calendar_bg);
    this.container.add(this.calendar);

    const offsetX = 24;
    const offsetY = 12;
    const cellWidth = 24;
    const cellHeight = 24;

    if (Array.isArray(this.issueLastWeekLoginArray)) {
      this.issueLastWeekLoginArray.forEach((logged, index) => {
        if (logged !== 0) {
          const x = offsetX + index * cellWidth + cellWidth / 2;
          const y = offsetY + cellHeight / 2;
          // チェックアイコンを中央に配置
          this.calendar_check = this.scene.add
            .sprite(x, y, "calendar_check")
            .setOrigin(0.5, 0.5);
          this.calendar.add(this.calendar_check);
        }
      });
    }
    if (Array.isArray(this.issueWeekLoginArray)) {
      this.issueWeekLoginArray.forEach((logged, index) => {
        if (logged !== 0) {
          const x = offsetX + index * cellWidth + cellWidth / 2;
          const y = offsetY + cellHeight / 2;
          // チェックアイコンを中央に配置
          this.calendar_check = this.scene.add
            .sprite(x, y + 24, "calendar_check")
            .setOrigin(0.5, 0.5);
          this.calendar.add(this.calendar_check);
        }
      });
    }
  }

  dispose() {
    this.container.destroy();
  }
}
